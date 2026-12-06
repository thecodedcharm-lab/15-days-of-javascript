const foods = [

    {
        name: "Diet Coke",
        image: "images/dietCoke.png"
    },

    {
        name: "Chicken Shawarma",
        image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600"
    },

    {
        name: "Chicken Biryani",
        image:"images/biryani.png"
    },

    {
        name: "Butter Chicken",
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"
    },

    {
        name: "Ramen",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600"
    },

    {
        name: "Garlic Bread",
        image: "images/garlicBread.png"
    },

    {
        name: "Pizza",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },

    {
        name: "Momos",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600"
    }

];



const slider = document.querySelector("#slider");

foods.forEach(food => {

    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
        <img src="${food.image}" alt="${food.name}">
        <h3>${food.name}</h3>
    `;

    slider.appendChild(card);

});

const cards = document.querySelectorAll(".card");

let currentIndex = 0;



function updateSlider() {

    const screenWidth = window.innerWidth;

    let cardWidth;

    if (screenWidth <= 380) {
        cardWidth = 145;
    }

    else if (screenWidth <= 600) {
        cardWidth = 165;
    }

    else if (screenWidth <= 900) {
        cardWidth = 190;
    }

    else {
        cardWidth = Math.min(230, screenWidth * 0.19);
    }

    const cardHeight = cardWidth * 1.3;

    const gap = cardWidth * 1.12;

    const visibleDistance = screenWidth <= 480 ? 1 : 3;


    slider.style.setProperty(
        "--card-width",
        `${cardWidth}px`
    );

    slider.style.setProperty(
        "--card-height",
        `${cardHeight}px`
    );


    cards.forEach((card, index) => {

        let offset = index - currentIndex;

        const total = cards.length;

        if (offset > total / 2) {
            offset -= total;
        }

        if (offset < -total / 2) {
            offset += total;
        }

        const distance = Math.abs(offset);

        const x = offset * gap;

        const y = distance * cardWidth * 0.055;

        const rotate = offset * -12;

        const scale = 1 - distance * 0.09;


        card.style.transform = `
            translate(-50%, -50%)
            translateX(${x}px)
            translateY(${y}px)
            rotateY(${rotate}deg)
            scale(${scale})
        `;

        card.style.zIndex = total - distance;

        card.style.opacity =
            distance > visibleDistance ? 0 : 1;

        card.style.pointerEvents =
            distance > visibleDistance ? "none" : "auto";

    });

}



updateSlider();


const sliderInterval = setInterval(() => {

    currentIndex = (currentIndex + 1) % cards.length;

    updateSlider();

}, 2500);



let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        updateSlider();

    }, 150);

});



const intro = document.querySelector("#intro");

const glass = document.querySelector("#glass");


function createGlass() {

    const width = window.innerWidth;

    const height = window.innerHeight;

    glass.innerHTML = "";

    glass.setAttribute("viewBox", `0 0 ${width} ${height}`);

    const centerX = width / 2;

    const centerY = height / 2;

    const points = [];

    const segments = 20;

    for (let i = 0; i < segments; i++) {

        const angle = (i / segments) * Math.PI * 2;

        const radius = Math.max(width, height) * 0.85;

        const x = centerX + Math.cos(angle) * radius;

        const y = centerY + Math.sin(angle) * radius;

        points.push([x, y]);

    }


    for (let i = 0; i < points.length; i++) {

        const next = (i + 1) % points.length;

        const polygon = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "polygon"
        );

        polygon.setAttribute(
            "points",
            `${centerX},${centerY} ${points[i][0]},${points[i][1]} ${points[next][0]},${points[next][1]}`
        );

        polygon.classList.add("shard");

        glass.appendChild(polygon);

    }

}

createGlass();



intro.addEventListener("click", () => {

    if (intro.classList.contains("shattered")) return;

    intro.classList.add("shattered");

    const shards = document.querySelectorAll(".shard");

    shards.forEach((shard, index) => {

        const angle =
            (index / shards.length) * Math.PI * 2;

        const distance =
            Math.max(window.innerWidth, window.innerHeight);

        const x = Math.cos(angle) * distance;

        const y = Math.sin(angle) * distance;

        const rotate = Math.random() * 240 - 120;

        shard.style.transform = `
            translate(${x}px, ${y}px)
            rotate(${rotate}deg)
        `;

    });


    setTimeout(() => {

        intro.remove();

    }, 1300);

});
