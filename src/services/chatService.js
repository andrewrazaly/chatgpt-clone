import OpenAI from 'openai';
import { GoogleGenerativeAI } from "@google/generative-ai";
import Anthropic from '@anthropic-ai/sdk';
import { API_KEY, GOOGLE_API_KEY, ANTHROPIC_API_KEY } from '../config/apiKey';

export const sendMessageToOpenAI = async (messages, modelId) => {
    try {
        // Handle Google Gemini Models
        if (modelId.startsWith('gemini')) {
            if (!GOOGLE_API_KEY || GOOGLE_API_KEY === "YOUR_GEMINI_API_KEY_HERE") {
                throw new Error("Please set your Google API Key in src/config/apiKey.js");
            }

            const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);
            const model = genAI.getGenerativeModel({ model: modelId });

            // Convert messages to Gemini format
            // Gemini expects history + last message. 
            // Simple conversion: User = user, Assistant = model
            let history = messages.slice(0, -1).map(m => ({
                role: m.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: m.content }]
            }));

            // Gemini requires the first message to be from the user.
            // If the first message is from the model (e.g. the default greeting), remove it.
            if (history.length > 0 && history[0].role === 'model') {
                history = history.slice(1);
            }

            const lastMessage = messages[messages.length - 1].content;

            const chat = model.startChat({
                history: history,
            });

            const result = await chat.sendMessage(lastMessage);
            const response = await result.response;
            return response.text();
        }

        // Handle Anthropic Models
        if (modelId.startsWith('claude')) {
            if (!ANTHROPIC_API_KEY || ANTHROPIC_API_KEY === "YOUR_ANTHROPIC_API_KEY_HERE") {
                throw new Error("Please set your Anthropic API Key in src/config/apiKey.js");
            }

            const anthropic = new Anthropic({
                apiKey: ANTHROPIC_API_KEY,
                dangerouslyAllowBrowser: true // Required for client-side usage
            });

            const systemMessage = messages.find(m => m.role === 'system')?.content || '';
            const userMessages = messages.filter(m => m.role !== 'system').map(m => ({
                role: m.role,
                content: m.content
            }));

            const msg = await anthropic.messages.create({
                model: modelId,
                max_tokens: 1024,
                system: systemMessage,
                messages: userMessages,
            });

            return msg.content[0].text;
        }

        // Handle OpenAI Models
        const client = new OpenAI({
            apiKey: API_KEY,
            dangerouslyAllowBrowser: true
        });

        const response = await client.chat.completions.create({
            model: modelId,
            messages: messages.map(m => ({
                role: m.role,
                content: m.content
            })),
        });

        return response.choices[0].message.content;

    } catch (error) {
        console.error('Error calling API:', error);
        throw error;
    }
};
