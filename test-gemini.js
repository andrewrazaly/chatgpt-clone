import { GoogleGenerativeAI } from "@google/generative-ai";
import { GOOGLE_API_KEY } from './src/config/apiKey.js';

async function testGemini() {
    console.log('Testing Google Gemini API...');

    if (!GOOGLE_API_KEY || GOOGLE_API_KEY === "YOUR_GEMINI_API_KEY_HERE") {
        console.error('Error: GOOGLE_API_KEY is missing or invalid in src/config/apiKey.js');
        process.exit(1);
    }

    const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);
    try {
        // List available models
        /*
        const models = await genAI.getGenerativeModel({ model: "gemini-1.5-pro" }); // This failed
        */

        // We need to use the API to list models, but the SDK might not expose it easily in this version.
        // Let's try 'gemini-2.5-pro'
        console.log("Trying 'gemini-2.5-pro'...");
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });
        const result = await model.generateContent("Hello");
        console.log('Success with gemini-2.5-pro! Response:', result.response.text());

    } catch (error) {
        console.error('API Error:', error.message);
    }
}

testGemini();
