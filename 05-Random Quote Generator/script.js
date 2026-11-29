

const quotes = [
    {
        quote: "The secret of getting ahead is getting started.",
        author: "Mark Twain"
    },
    {
        quote: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        quote: "It always seems impossible until it's done.",
        author: "Nelson Mandela"
    },
    {
        quote: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        quote: "Your only limit is your mind.",
        author: "Unknown"
    },
    {
        quote: "Great things are done by a series of small things brought together.",
        author: "Vincent van Gogh"
    },
    {
        quote: "Do what you can, with what you have, where you are.",
        author: "Theodore Roosevelt"
    },
    {
        quote: "Success is the sum of small efforts repeated day in and day out.",
        author: "Robert Collier"
    },
    {
        quote: "Stay hungry, stay foolish.",
        author: "Steve Jobs"
    },
    {
        quote: "It does not matter how slowly you go as long as you do not stop.",
        author: "Confucius"
    }
];


const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");


function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];
    quoteElement.textContent = randomQuote.quote;
    authorElement.textContent = randomQuote.author;
}



async function copyQuote() {

    const quoteText = `${quoteElement.textContent} - ${authorElement.textContent}`;

    try {
        await navigator.clipboard.writeText(quoteText);

        copyBtn.textContent = "Copied! ✓";

        setTimeout(() => {
            copyBtn.textContent = "Copy ↗";
        }, 1500);

    } catch (error) {
        copyBtn.textContent = "Copy failed!";
    }

}



generateBtn.addEventListener("click", generateQuote);

copyBtn.addEventListener("click", copyQuote);
