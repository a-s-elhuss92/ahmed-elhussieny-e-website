import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
async function run() {
  try {
    const history = [
      { role: "user", parts: [{ text: "hello" }] },
      { role: "model", parts: [{ text: "hi there" }] }
    ];
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      history: history
    });
    console.log("Chat created");
    const res = await chat.sendMessageStream({ message: "What did I just say?" });
    for await (const chunk of res) {
      console.log(chunk.text);
    }
  } catch(e) {
    console.error(e);
  }
}
run();
