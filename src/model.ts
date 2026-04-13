import { ChatGroq } from "@langchain/groq"

export const Model = new ChatGroq({
    model: "llama-3.3-70b-versatile",
    temperature: 0,
    // other params...
})