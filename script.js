const quotes = [
    {
        text: "A vida é curta, use Python.",
        author: "Anônimo"
    },
    {
        text: "Talk is cheap. Show me the code.",
        author: "Linus Torvalds"
    },
    {
        text: "Uma linguagem de programação não te torna um bom programador, mas uma boa linguagem te permite ser um grande programador.",
        author: "Guido van Rossum"
    },
    {
        text: "Qualquer bobo consegue escrever código que um computador entenda. Bons programadores escrevem código que humanos entendem.",
        author: "Martin Fowler"
    },
    {
        text: "Onde há vontade, há um caminho. Onde há um bug, há uma exceção.",
        author: "Anônimo"
    }
];

const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteBtn = document.getElementById('new-quote-btn');

function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];
    quoteText.textContent = quote.text;
    quoteAuthor.textContent = `- ${quote.author}`;
}

// Gera uma citação ao carregar a página
document.addEventListener('DOMContentLoaded', getRandomQuote);

// Gera uma nova citação ao clicar no botão
newQuoteBtn.addEventListener('click', getRandomQuote);