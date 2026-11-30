const textInput = document.getElementById("textInput");

const characterCount = document.getElementById("characterCount");
const noSpaceCount = document.getElementById("noSpaceCount");
const wordCount = document.getElementById("wordCount");
const sentenceCount = document.getElementById("sentenceCount");
const readingTime = document.getElementById("readingTime");

const resetButton = document.getElementById("resetButton");
const copyButton = document.getElementById("copyButton");
const themeToggle = document.getElementById("themeToggle");

const toast = document.getElementById("toast");



function updateStatistics() {

    const text = textInput.value;


    characterCount.textContent = text.length;


    noSpaceCount.textContent = text.replace(/\s/g, "").length;


    const words = text.trim().match(/\S+/g) || [];
    wordCount.textContent = words.length;


    const sentences = text.trim()
        .split(/[.!?]+/)
        .filter(sentence => sentence.trim().length > 0);

    sentenceCount.textContent = sentences.length;

  
    const minutes = Math.ceil(words.length / 200);

    readingTime.textContent = `~ ${minutes} min`;

}



textInput.addEventListener("input", updateStatistics);




resetButton.addEventListener("click", function() {

    if (textInput.value.length === 0) {
        showToast("Nothing to reset!");
        return;
    }

    const confirmReset = confirm("Are you sure you want to clear your text?");

    if (confirmReset) {

        textInput.value = "";

        updateStatistics();

        showToast("Text cleared successfully!");

    }

});



copyButton.addEventListener("click", async function() {

    const text = textInput.value;

    if (text.trim().length === 0) {
        showToast("Nothing to copy!");
        return;
    }

    try {

        await navigator.clipboard.writeText(text);

        showToast("Text copied successfully!");

    } catch (error) {

        showToast("Unable to copy text!");

    }

});



themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");

});



let toastTimer;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function() {

        toast.classList.remove("show");

    }, 2000);

}



updateStatistics();
