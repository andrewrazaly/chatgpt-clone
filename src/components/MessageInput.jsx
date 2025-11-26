import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { useChatStore } from '../store/chatStore';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { sendMessageToOpenAI } from '../services/chatService';

const MessageInput = () => {
    const [input, setInput] = useState('');
    const textareaRef = useRef(null);
    const addMessage = useChatStore((state) => state.addMessage);
    const setLoading = useChatStore((state) => state.setLoading);
    const isLoading = useChatStore((state) => state.isLoading);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput('');

        // Add user message
        addMessage({ role: 'user', content: userMessage });
        setLoading(true);

        try {
            // Get current messages including the new one for context
            const state = useChatStore.getState();
            const activeChat = state.conversations[state.activeId];
            const currentMessages = activeChat ? activeChat.messages : [];
            const currentModel = state.currentModel;

            // We need to pass the conversation history.
            // The store update above might be async in some versions, but Zustand is sync.
            // However, let's be safe and construct the history.
            const conversation = [...currentMessages, { role: 'user', content: userMessage }];

            const aiResponse = await sendMessageToOpenAI(conversation, currentModel);

            addMessage({
                role: 'assistant',
                content: aiResponse
            });
        } catch (error) {
            addMessage({
                role: 'assistant',
                content: `Error: ${error.message}`
            });
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <div className="w-full max-w-3xl mx-auto px-4">
            <div className="relative flex items-end gap-2 bg-background p-2 rounded-xl border focus-within:ring-1 focus-within:ring-ring transition-all">
                <Textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Message ChatGPT..."
                    className="min-h-[24px] max-h-[200px] border-0 focus-visible:ring-0 resize-none py-2 px-2 shadow-none"
                    rows={1}
                />
                <Button
                    size="icon"
                    onClick={handleSubmit}
                    disabled={!input.trim() || isLoading}
                    className="h-8 w-8 mb-1"
                >
                    <ArrowUp size={16} />
                </Button>
            </div>
            <div className="text-center text-xs text-muted-foreground mt-2">
                ChatGPT can make mistakes. Consider checking important information.
            </div>
        </div>
    );
};

export default MessageInput;
