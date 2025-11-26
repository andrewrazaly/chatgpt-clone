import OpenAI from 'openai';
import { GoogleGenerativeAI } from "@google/generative-ai";
import Anthropic from '@anthropic-ai/sdk';
import { API_KEY, GOOGLE_API_KEY, ANTHROPIC_API_KEY } from './src/config/apiKey.js';

async function testAllModels() {
    console.log('--- Starting Model Verification ---\n');

    // 1. Test GPT-4o
    try {
        console.log('Testing GPT-4o...');
        const openai = new OpenAI({ apiKey: API_KEY });
        const response = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [{ role: 'user', content: 'Say "GPT-4o is working"' }],
        });
        console.log('✅ GPT-4o Success:', response.choices[0].message.content);
    } catch (error) {
        console.error('❌ GPT-4o Failed:', error.message);
    }

    console.log('\n-----------------------------------\n');

    // 2. Test Gemini 2.5 Pro
    try {
        console.log('Testing Gemini 2.5 Pro...');
        const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });
        const result = await model.generateContent('Say "Gemini is working"');
        console.log('✅ Gemini Success:', result.response.text());
    } catch (error) {
        console.error('❌ Gemini Failed:', error.message);
    }

    console.log('\n-----------------------------------\n');

    // 3. Test Claude 3
    try {
        console.log('Testing Claude 3 Haiku...');
        const anthropic = new Anthropic({ apiKey: ANTHROPIC_API_KEY });

        const msg = await anthropic.messages.create({
            model: 'claude-3-haiku-20240307',
            max_tokens: 1024,
            messages: [{ role: 'user', content: 'Say "Claude Haiku is working"' }],
        });
        console.log('✅ Claude Haiku Success:', msg.content[0].text);
    } catch (error) {
        console.error('❌ Claude Haiku Failed:', error.message);
    }
}

console.log('\n--- Verification Complete ---');

testAllModels();
