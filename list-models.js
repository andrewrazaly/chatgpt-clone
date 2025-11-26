import { GOOGLE_API_KEY } from './src/config/apiKey.js';

async function listModels() {
    console.log('Listing available Gemini models...');

    if (!GOOGLE_API_KEY) {
        console.error('Error: GOOGLE_API_KEY is missing');
        process.exit(1);
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${GOOGLE_API_KEY}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            console.error('API Error:', data.error.message);
        } else if (data.models) {
            console.log('Available Models:');
            data.models.forEach(model => {
                if (model.supportedGenerationMethods && model.supportedGenerationMethods.includes('generateContent')) {
                    console.log(`- ${model.name} (${model.displayName})`);
                }
            });
        } else {
            console.log('No models found or unexpected response format:', data);
        }
    } catch (error) {
        console.error('Fetch Error:', error.message);
    }
}

listModels();
