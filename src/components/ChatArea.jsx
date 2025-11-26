import React, { useEffect, useRef } from 'react';
import { useChatStore } from '../store/chatStore';
import MessageInput from './MessageInput';
import ModelSelector from './ModelSelector';
import { User, Bot, Sparkles } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

const ChatArea = () => {
    const messages = useChatStore((state) => {
        const activeChat = state.conversations[state.activeId];
        return activeChat ? activeChat.messages : [];
    });
    const isLoading = useChatStore((state) => state.isLoading);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    return (
        <div className="flex flex-col h-full w-full bg-background">
            {/* Header */}
            <div className="sticky top-0 z-10 p-3 bg-background/80 backdrop-blur-sm flex justify-between items-center border-b">
                <ModelSelector />
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                {messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center p-8 space-y-4">
                        <div className="bg-primary/10 p-4 rounded-full">
                            <Sparkles className="w-12 h-12 text-primary" />
                        </div>
                        <h2 className="text-2xl font-bold tracking-tight">How can I help you today?</h2>
                        <p className="text-muted-foreground max-w-md">
                            I can help you write code, draft emails, answer questions, and much more.
                        </p>
                    </div>
                ) : (
                    <div className="flex flex-col items-center text-sm py-8 space-y-8">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className="w-full max-w-3xl mx-auto px-4 flex gap-4"
                            >
                                <Avatar className="h-8 w-8 border shrink-0">
                                    <AvatarFallback className={message.role === 'assistant' ? 'bg-primary text-primary-foreground' : 'bg-muted'}>
                                        {message.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
                                    </AvatarFallback>
                                </Avatar>

                                <div className="relative flex-1 overflow-hidden pt-1">
                                    <div className="prose prose-invert max-w-none leading-7 text-foreground">
                                        <span className="font-semibold block mb-1 text-foreground">
                                            {message.role === 'assistant' ? 'AI' : 'You'}
                                        </span>
                                        <div className="text-foreground/90">
                                            {message.role === 'assistant' ? (
                                                <ReactMarkdown
                                                    remarkPlugins={[remarkGfm]}
                                                    components={{
                                                        code({ node, inline, className, children, ...props }) {
                                                            const match = /language-(\w+)/.exec(className || '');
                                                            return !inline && match ? (
                                                                <SyntaxHighlighter
                                                                    style={oneDark}
                                                                    language={match[1]}
                                                                    PreTag="div"
                                                                    {...props}
                                                                >
                                                                    {String(children).replace(/\n$/, '')}
                                                                </SyntaxHighlighter>
                                                            ) : (
                                                                <code className={className} {...props}>
                                                                    {children}
                                                                </code>
                                                            );
                                                        }
                                                    }}
                                                >
                                                    {message.content}
                                                </ReactMarkdown>
                                            ) : (
                                                <div className="whitespace-pre-wrap">{message.content}</div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="w-full max-w-3xl mx-auto px-4 flex gap-4">
                                <Avatar className="h-8 w-8 border shrink-0">
                                    <AvatarFallback className="bg-primary text-primary-foreground">
                                        <Bot size={16} />
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex items-center gap-1 h-8">
                                    <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} className="h-4" />
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="w-full bg-background pb-6 pt-2">
                <MessageInput />
            </div>
        </div>
    );
};

export default ChatArea;
