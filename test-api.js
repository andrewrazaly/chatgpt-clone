import OpenAI from 'openai';
import { API_KEY } from './src/config/apiKey.js';

async function testAPI() {
    console.log('Testing OpenAI API with model: gpt-4o');

    if (!API_KEY) {
        console.error('Error: API_KEY is missing in src/config/apiKey.js');
        process.exit(1);
    }

    const client = new OpenAI({
        apiKey: API_KEY,
    });

    try {
        const response = await client.chat.completions.create({
            model: 'gpt-4o',
            messages: [{ role: 'user', content: 'Hello, are you working?' }],
        });

        console.log('Success! Response:', response.choices[0].message.content);
    } catch (error) {
        console.error('API Error:', error.message);
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        }
    }
}

testAPI();
