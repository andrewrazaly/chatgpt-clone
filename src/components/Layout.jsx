import React from 'react';
import Sidebar from './Sidebar';
import ChatArea from './ChatArea';
import ProfilePage from './ProfilePage';
import { useChatStore } from '../store/chatStore';

const Layout = () => {
    const currentView = useChatStore((state) => state.currentView);

    return (
        <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans antialiased">
            <Sidebar />
            <main className="flex-1 flex flex-col relative">
                {currentView === 'chat' ? <ChatArea /> : <ProfilePage />}
            </main>
        </div>
    );
};

export default Layout;
