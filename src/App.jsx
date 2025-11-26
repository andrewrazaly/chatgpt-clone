import React from 'react';
import Layout from './components/Layout';
import ChatArea from './components/ChatArea';
import { useChatStore } from './store/chatStore';

function App() {
  return (
    <Layout>
      <ChatArea />
    </Layout>
  );
}

export default App;
