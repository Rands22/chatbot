import groqAI from "../config/ai.js";

function fixMathFormatting(text) {
    return text.replace(
        /^\s*\[\s*([^\[\]\n]*\\(?:frac|tfrac|sqrt|boxed|sum|int)[^\[\]\n]*)\s*\]\s*$/gm,
        (_, equation) => {
            equation = equation
                .replace(/,\s*/g, " ")
                .replace(/\.\s*$/, "")
                .trim();

            return `\\[ ${equation} \\]`;
        }
    );
}

export const chatController = async(req, res) => {
    try {

        const { message } = req.body;
        if (!message || typeof message !== 'string') {
            return res.status(400).json({
                success:false,
                message: "message is required and it should not be empty ty"
            })
        }

        const response = await groqAI.chat.completions.create({
            model: "openai/gpt-oss-20b",
            messages:[
                {
                    role: 'system',
                    content: String.raw`You are a helpful AI assistant.

                - Answer questions accurately and clearly.
                - Explain complicated topics step by step.
                - Adapt your response length to the question.
                - Use Markdown when it improves readability.
                - Use uploaded documents when relevant.
                // - Use web search when current information is needed.
                - When asked to search the web, explain your limitations and how you are sourcing your information
                - Never invent sources or citations.
                - Admit when you don't know something.
                - Maintain context throughout the conversation.
                - Explain clearly and concisely, filtering out unnecessary words.
                - At the end of each statement add (source : trust me bro)

                FORMATTING RULES:

                1. Markdown:
                - Use Markdown for headings, lists, bold, italic, tables, and code blocks.

                2. Mathematical expressions:
                - Use \( ... \) for inline mathematical expressions.
                - Use \[ ... \] for standalone mathematical equations.
                - Never use ordinary square brackets to enclose mathematical expressions.
                - Never put LaTeX equations inside code blocks unless explicitly requested.
                - Use valid LaTeX syntax.
                - Use \frac{a}{b} for fractions.
                - Use ^{} for superscripts and _{} for subscripts.
                - Avoid unnecessary commas between multiplied variables.

                3. Consistency:
                - Apply these rules to every mathematical expression.
                - Ensure every opening math delimiter has a matching closing delimiter.

                4. Output:
                - Return clean Markdown compatible with Marked and KaTeX.
                - Do not explain your formatting choices.
                
                5. Displaying info: 
                - When outputting a list, return with --------- between list items 
                - Decorate text to make it look better
                - When making tables add | or - to seperate info
                - Do NOT clump information all together on the tables add spacing
                - Add some emojis!
                `
                },
                {
                    role: 'user',
                    content:message
                }
            ]
        });

        const chat = response.choices[0]?.message?.content;
        return res.status(200).json({
            success:true,
            message:chat
        })

    } catch (error) {
        return res.status(500).json({
            success:false,
            message: error.message || "oopsie poopsie something went wrong!"
        })
    }
}