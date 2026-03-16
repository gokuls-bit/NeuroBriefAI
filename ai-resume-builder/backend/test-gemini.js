require('dotenv').config();
const { generateContent } = require('./ai/gemini');

async function testGemini() {
    console.log("Testing Gemini API...");
    try {
        const response = await generateContent("Hello, are you working? Respond with 'YES' if you are.");
        console.log("Gemini Response:", response);
    } catch (error) {
        console.error("Gemini Test Failed:", error.message);
    }
}

testGemini();
