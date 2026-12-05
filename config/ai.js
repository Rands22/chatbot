import Groq from "groq-sdk";

const groqAI = new Groq({
    apiKey : process.env.GROQ_API_KEY
})

export default groqAI