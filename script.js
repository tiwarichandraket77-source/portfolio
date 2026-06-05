// Portfolio Loaded

window.addEventListener("load", function () {
    console.log("Portfolio Loaded Successfully");
});

// Card Animation

const cards = document.querySelectorAll(".card");

function showCards() {

    cards.forEach((card) => {

        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < window.innerHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
}

cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s ease";
});

window.addEventListener("scroll", showCards);

showCards();