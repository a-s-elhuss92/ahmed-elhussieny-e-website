import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
async function run() {
  try {
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      history: [{ role: "user", parts: [{ text: "Hi" }] }, { role: "model", parts: [{ text: "Hello" }] }]
    });
    console.log("Chat created");
    const res = await chat.sendMessageStream({ message: "Test" });
    for await (const chunk of res) {
      console.log(chunk.text);
    }
  } catch(e) {
    console.error(e);
  }
}
run();
