import React, { useState } from 'react';
import {
    Plus,
    MessageSquare,
    Hash,
    MoreHorizontal,
    Trash2,
    LogOut
} from 'lucide-react';
import { useChatStore } from '../store/chatStore';
import { Button } from './ui/button';
import { cn } from '../lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import LoginModal from './LoginModal';

const Sidebar = () => {
    const {
        conversations,
        activeId,
        createNewChat,
        setActiveChat,
        deleteChat
    } = useChatStore();

    const [isLoginOpen, setIsLoginOpen] = useState(false);

    // Convert conversations object to array and sort by updatedAt desc
    const chatList = Object.values(conversations).sort((a, b) => b.updatedAt - a.updatedAt);

    const handleDelete = (e, id) => {
        e.stopPropagation();
        deleteChat(id);
    };

    return (
        <>
            <div className="w-[260px] bg-[var(--sidebar)] flex flex-col h-full border-r border-[var(--sidebar-border)] text-[var(--sidebar-foreground)]">
                {/* Workspace Header */}
                <div className="p-4 border-b border-[var(--sidebar-border)] flex items-center justify-between hover:bg-[var(--sidebar-accent)] cursor-pointer transition-colors">
                    <h1 className="font-bold text-lg tracking-tight text-[var(--sidebar-primary-foreground)]">My Workspace</h1>
                    <div className="w-8 h-8 rounded-full bg-[var(--sidebar-primary-foreground)] flex items-center justify-center">
                        <span className="text-black font-bold text-xs">AI</span>
                    </div>
                </div>

                {/* Navigation / Channels */}
                <div className="flex-1 overflow-y-auto py-4">
                    <div className="px-4 mb-2">
                        <Button
                            onClick={createNewChat}
                            className="w-full justify-start gap-2 bg-[var(--sidebar-accent)] hover:bg-[var(--sidebar-accent)]/80 text-[var(--sidebar-foreground)] border-none"
                            variant="outline"
                        >
                            <Plus size={16} />
                            New Chat
                        </Button>
                    </div>

                    <div className="mt-6">
                        <div className="px-4 flex items-center justify-between group mb-1">
                            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground group-hover:text-[var(--sidebar-foreground)] transition-colors">
                                Channels
                            </h2>
                        </div>
                        <div className="space-y-[1px]">
                            {chatList.map((chat) => (
                                <div
                                    key={chat.id}
                                    onClick={() => setActiveChat(chat.id)}
                                    className={cn(
                                        "group flex items-center gap-2 px-4 py-1.5 cursor-pointer transition-colors text-sm",
                                        activeId === chat.id
                                            ? "bg-[var(--sidebar-primary)] text-[var(--sidebar-primary-foreground)]"
                                            : "hover:bg-[var(--sidebar-accent)] text-[var(--sidebar-foreground)]"
                                    )}
                                >
                                    <Hash size={14} className={cn("opacity-70", activeId === chat.id ? "text-[var(--sidebar-primary-foreground)]" : "")} />
                                    <span className="truncate flex-1">{chat.title}</span>

                                    {/* Delete Option (visible on hover or active) */}
                                    <div className={cn(
                                        "opacity-0 group-hover:opacity-100 transition-opacity",
                                        activeId === chat.id ? "opacity-100" : ""
                                    )}>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-5 w-5 p-0 hover:bg-[var(--sidebar-accent)] text-[var(--sidebar-foreground)]">
                                                    <MoreHorizontal size={12} />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="w-32 bg-[var(--sidebar)] border-[var(--sidebar-border)] text-[var(--sidebar-foreground)]">
                                                <DropdownMenuItem
                                                    onClick={(e) => handleDelete(e, chat.id)}
                                                    className="text-red-400 focus:text-red-400 focus:bg-red-900/20 cursor-pointer"
                                                >
                                                    <Trash2 size={14} className="mr-2" />
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* User Profile */}
                <div className="p-3 bg-[var(--sidebar)] border-t border-[var(--sidebar-border)]">
                    <div
                        className="flex items-center gap-3 p-2 rounded-md hover:bg-[var(--sidebar-accent)] cursor-pointer transition-colors group"
                        onClick={() => useChatStore.getState().setView('profile')}
                    >
                        <div className="relative">
                            <Avatar className="h-9 w-9 border-2 border-transparent group-hover:border-[var(--sidebar-accent)] transition-all">
                                <AvatarImage src="https://github.com/shadcn.png" />
                                <AvatarFallback>AT</AvatarFallback>
                            </Avatar>
                            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[var(--sidebar)]"></div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-sm font-bold text-[var(--sidebar-foreground)] truncate">Andrew Thorpe</div>
                            <div className="text-xs text-muted-foreground truncate">Active</div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-[var(--sidebar-foreground)]"
                            onClick={() => setIsLoginOpen(true)}
                        >
                            <LogOut size={16} />
                        </Button>
                    </div>
                </div>
            </div>

            <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
        </>
    );
};

export default Sidebar;
