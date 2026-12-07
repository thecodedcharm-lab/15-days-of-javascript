const preview = document.getElementById("preview");
const color1 = document.getElementById("color1");
const color2 = document.getElementById("color2");
const angle = document.getElementById("angle");
const angleValue = document.getElementById("angleValue");
const cssCode = document.getElementById("cssCode");
const hex1 = document.getElementById("hex1");
const hex2 = document.getElementById("hex2");
const angleGroup = document.getElementById("angleGroup");

let type = "linear";

function updateGradient() {
    let a = color1.value;
    let b = color2.value;
    let degree = angle.value;

    let gradient;

    if (type === "linear") {
        gradient = `linear-gradient(${degree}deg, ${a}, ${b})`;
    }

    if (type === "radial") {
        gradient = `radial-gradient(circle, ${a}, ${b})`;
    }

    if (type === "conic") {
        gradient = `conic-gradient(from ${degree}deg, ${a}, ${b})`;
    }

    preview.style.background = gradient;

    hex1.textContent = a.toUpperCase();
    hex2.textContent = b.toUpperCase();

    angleValue.textContent = degree + "°";

    cssCode.textContent = `background: ${gradient};`;
}

color1.addEventListener("input", updateGradient);
color2.addEventListener("input", updateGradient);
angle.addEventListener("input", updateGradient);

document.querySelectorAll(".type").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".type.active").classList.remove("active");

        button.classList.add("active");

        type = button.dataset.type;

        angleGroup.style.display = type === "radial" ? "none" : "block";

        updateGradient();
    });
});

document.querySelectorAll(".presets button").forEach(button => {
    button.addEventListener("click", () => {
        color1.value = button.dataset.a;
        color2.value = button.dataset.b;

        updateGradient();
    });
});

function randomColor() {
    return "#" + Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0");
}

function randomize() {
    color1.value = randomColor();
    color2.value = randomColor();
    angle.value = Math.floor(Math.random() * 361);

    updateGradient();
}

document.getElementById("randomBtn").addEventListener("click", randomize);
document.getElementById("generateBtn").addEventListener("click", randomize);

document.getElementById("copyBtn").addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(cssCode.textContent);

        const toast = document.getElementById("toast");

        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 2000);
    } catch {
        alert("Unable to copy CSS. Please copy it manually.");
    }
});

updateGradient();
