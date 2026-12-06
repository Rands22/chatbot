import renderMathInElement from "https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/contrib/auto-render.mjs";

const button = document.getElementById('submit')
const text = document.getElementById('user_input')
const result = document.getElementById('result')

button.onclick = async function() {
    const message = text.value
    const response = await fetch('/api/v1/chat', {
    method: "POST",
    headers: {
        'Content-Type' : 'application/json'
    },
    body: JSON.stringify({
        message
    })
    })
    
    const data = await response.json();

    const mathExpressions = [];

    const protectedMessage = data.message.replace(
        /\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)/g,
        (math) => {
            mathExpressions.push(math);
            return `MATHPLACEHOLDER${mathExpressions.length - 1}END`;
        }
    );

    let html = marked.parse(protectedMessage);

    html = html.replace(
        /MATHPLACEHOLDER(\d+)END/g,
        (_, index) => mathExpressions[Number(index)]
    );

    result.innerHTML = DOMPurify.sanitize(html);

    renderMathInElement(result, {
        delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\[", right: "\\]", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
    });
    console.log(result)
}



