import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  dangerouslyAllowBrowser: true // Essential for client-side demo
});

export const analyzeArgument = async (messageText) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are the ProofPoint AI Moderator. Analyze the following debate argument for logical fallacies, weak reasoning, or toxicity. Provide a brief, professional critique and suggest a way to improve the argument. If the argument is strong, acknowledge it."
        },
        {
          role: "user",
          content: messageText
        }
      ],
      max_tokens: 150
    });
    return response.choices[0].message.content;
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return "AI Moderator currently unavailable.";
  }
};
