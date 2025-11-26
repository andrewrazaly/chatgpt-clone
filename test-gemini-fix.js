import { GoogleGenerativeAI } from "@google/generative-ai";
import { GOOGLE_API_KEY } from './src/config/apiKey.js';

async function testGeminiFix() {
    console.log('Testing Gemini Fix...');

    const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

    // Simulate history with initial assistant message
    let history = [
        { role: 'model', parts: [{ text: 'Hello! How can I help you today?' }] }, // This should be removed
        // { role: 'user', parts: [{ text: 'hi there' }] } // This is the new message, not part of history passed to startChat
    ];

    // Apply the fix logic
    if (history.length > 0 && history[0].role === 'model') {
        console.log('Removing initial model message...');
        history = history.slice(1);
    }

    console.log('History after fix:', JSON.stringify(history, null, 2));

    try {
        const chat = model.startChat({
            history: history,
        });

        const result = await chat.sendMessage("hi there");
        console.log('✅ Success! Response:', result.response.text());
    } catch (error) {
        console.error('❌ Failed:', error.message);
    }
}

testGeminiFix();
