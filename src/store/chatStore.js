import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { API_KEY } from '../config/apiKey';

const createNewConversation = () => ({
    id: Date.now().toString(),
    title: 'New Chat',
    messages: [{ id: 1, role: 'assistant', content: 'Hello! How can I help you today?' }],
    createdAt: Date.now(),
    updatedAt: Date.now(),
});

export const useChatStore = create(
    persist(
        (set, get) => ({
            // Data Structure
            conversations: {
                'default': createNewConversation()
            },
            activeId: 'default',
            currentView: 'chat', // 'chat' | 'profile'
            currentModel: 'gpt-4o',
            isLoading: false,
            models: [
                { id: 'gpt-4o', name: 'GPT-4o' },
                { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro' },
                { id: 'claude-3-haiku-20240307', name: 'Claude 3 Haiku' },
            ],
            apiKey: API_KEY,

            // Actions
            setView: (view) => set({ currentView: view }),

            addMessage: (message) => set((state) => {
                const activeChat = state.conversations[state.activeId];
                if (!activeChat) return state;

                const updatedChat = {
                    ...activeChat,
                    messages: [...activeChat.messages, { ...message, id: Date.now() }],
                    updatedAt: Date.now(),
                    // Auto-generate title from first user message if it's "New Chat"
                    title: (activeChat.messages.length === 1 && message.role === 'user')
                        ? message.content.slice(0, 30) + (message.content.length > 30 ? '...' : '')
                        : activeChat.title
                };

                return {
                    conversations: {
                        ...state.conversations,
                        [state.activeId]: updatedChat
                    }
                };
            }),

            createNewChat: () => set((state) => {
                const newChat = createNewConversation();
                return {
                    conversations: { ...state.conversations, [newChat.id]: newChat },
                    activeId: newChat.id
                };
            }),

            setActiveChat: (id) => set({ activeId: id }),

            deleteChat: (id) => set((state) => {
                const { [id]: deleted, ...rest } = state.conversations;
                // If deleting active chat, switch to another one or create new
                let newActiveId = state.activeId;
                if (state.activeId === id) {
                    const remainingIds = Object.keys(rest);
                    newActiveId = remainingIds.length > 0 ? remainingIds[0] : null;
                }

                // If no chats left, create a default one
                if (!newActiveId) {
                    const newChat = createNewConversation();
                    return {
                        conversations: { [newChat.id]: newChat },
                        activeId: newChat.id
                    };
                }

                return {
                    conversations: rest,
                    activeId: newActiveId
                };
            }),

            setModel: (modelId) => set({ currentModel: modelId }),

            setLoading: (loading) => set({ isLoading: loading }),

            setApiKey: (key) => set({ apiKey: key }),

            // Clear current chat messages only
            clearChat: () => set((state) => {
                const activeChat = state.conversations[state.activeId];
                if (!activeChat) return state;

                return {
                    conversations: {
                        ...state.conversations,
                        [state.activeId]: {
                            ...activeChat,
                            messages: [{ id: 1, role: 'assistant', content: 'Hello! How can I help you today?' }]
                        }
                    }
                };
            }),
        }),
        {
            name: 'chat-storage',
            partialize: (state) => ({
                conversations: state.conversations,
                activeId: state.activeId,
                currentModel: state.currentModel,
                apiKey: state.apiKey
            }),
        }
    )
);
