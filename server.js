const express = require('express');
const cors = require('cors');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
app.use(cors()); 
app.use(express.json()); 

// 🔒 SECURE AI API KEY (can be configured via environment variable for security)
const API_KEY = process.env.AI_API_KEY || "apf_bxkcw6vhk7ef8860xypct93h"; // set AI_API_KEY in production
if (!API_KEY) console.warn("⚠️  No AI API key provided. AI extraction requests will fail.");
const API_URL = "https://api.apifreellm.com/v1/chat/completions";

// --- 🤖 AI ENGINE ENDPOINT ---
app.post('/api/ai-extract', async (req, res) => {
    const { userInput } = req.body;
    const systemPrompt = `Analyze the input. You are an elite project manager. Extract all action items. Return an ARRAY of JSON task objects. No markdown. Format EXACTLY like this:
    [
      {
        "title": "Clear Action Title",
        "description": "Brief context",
        "assignee": "Unassigned",
        "priority": "Normal",
        "effort_pts": 3
      }
    ]`;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${API_KEY}` },
            body: JSON.stringify({ model: "default-model", messages: [{ role: "system", content: systemPrompt }, { role: "user", content: userInput }] })
        });

        if (!response.ok) throw new Error("API Provider rejected the request.");
        const data = await response.json();
        let rawString = data.response || (data.choices && data.choices[0].message.content);
        
        const jsonMatch = rawString.match(/\[[\s\S]*\]/);
        if(!jsonMatch) throw new Error("AI did not return a JSON array.");
        
        const generatedTasks = JSON.parse(jsonMatch[0]);
        res.json({ success: true, tasks: generatedTasks });
    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({ success: false, error: error.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 TaskFlow AI Bridge running on port ${PORT}`));