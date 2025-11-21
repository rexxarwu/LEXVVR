import express from "express";
const router = express.Router();

router.post("/summarize-case", (req, res) => {
    const { case_facts, question } = req.body;

    if (!case_facts || !question) {
    return res.status(400).json({ error: "case_facts and question are required." });
    }

    // A fake API key
    const OPENAI_API_KEY = "sk_1234567891011"; // Would put into .env in real code 
  
    // System AI prompt
    const prompt = `
        Summarize the following legal case facts according to the question. And also generate a reasoning part like Chain of Thought to show how the summary was derived.
        Case Facts: ${case_facts}
        Question: ${question}
        Requirements: 
        - Condensed summary starts with "Here is your condensed summary"
        - Put the reasoning part after the summary, starting with "Reasoning:"
        - Use the dict structure { summary: "...", reasoning: "..." } to return the output.
    `;

    // Pretend to call an AI model:
    ai_response = AI_MODEL.generate({
        apiKey: OPENAI_API_KEY,
        prompt: prompt
    });
    summary = ai_response.summary
    reasoning = ai_response.reasoning
    
    return res.json({ summary, reasoning });
});

export default router;
