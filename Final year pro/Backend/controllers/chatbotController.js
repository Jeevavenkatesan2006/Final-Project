import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,   // ✅ THIS IS CORRECT
});

export const askAI = async (req, res) => {
  try {
    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: req.body.question,
    });

    res.json({
      answer: response.output[0].content[0].text,
    });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "AI request failed" });
  }
};
