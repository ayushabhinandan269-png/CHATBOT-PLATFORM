const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const getChatResponse = async (systemPrompt, userMessage) => {
  // 🔹 Fallback if key missing
  if (!process.env.GROQ_API_KEY) {
    return `⚠️ AI not connected.\nYou said: "${userMessage}"`;
  }

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",

      messages: [
        { role: "system", content: systemPrompt || "You are a helpful assistant." },
        { role: "user", content: userMessage },
      ],
    });

    return completion.choices[0].message.content;
  } catch (err) {
    console.error("Groq error:", err.message);

    return "⚠️ AI service temporarily unavailable.";
  }
};

module.exports = { getChatResponse };




