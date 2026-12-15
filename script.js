document.addEventListener("DOMContentLoaded", function () {
    // Ensure the envelope is clickable
    const envelope = document.getElementById("envelope");
    const valentineCard = document.getElementById("valentineCard");
    const celebration = document.getElementById("celebration");
    
    envelope.addEventListener("click", function () {
        console.log("Envelope Clicked"); // Debugging
        envelope.style.display = "none"; // Hide envelope
        valentineCard.classList.remove("hidden"); // Show Valentine card
    });

    // Yes Button Click Action (Show celebration)
    document.getElementById("yesButton").addEventListener("click", function () {
        valentineCard.style.display = "none"; 
        celebration.classList.remove("hidden"); 
        document.getElementById("celebrationBox").classList.add("fade-in");
    });

    // Moving hearts effect
    document.addEventListener("mousemove", function (e) {
        let heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.style.position = "absolute";
        heart.style.left = `${e.pageX}px`;
        heart.style.top = `${e.pageY}px`;
        heart.style.fontSize = "20px";
        heart.style.opacity = 1;
        heart.style.transition = "opacity 1.5s ease-out, transform 1.5s ease-out";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.opacity = 0;
            heart.style.transform = "translateY(-30px)";
        }, 200);

        setTimeout(() => {
            document.body.removeChild(heart);
        }, 1500);
    });

    // No Button Run Away Effect
    const noButton = document.getElementById("noButton");
    noButton.style.transition = "left 0.3s ease, top 0.3s ease";

    noButton.addEventListener("mouseover", function () {
        const maxX = window.innerWidth - noButton.clientWidth - 20;
        const maxY = window.innerHeight - noButton.clientHeight - 20;

        let newX = Math.random() * maxX;
        let newY = Math.random() * maxY;

        noButton.style.position = "absolute";
        noButton.style.left = `${newX}px`;
        noButton.style.top = `${newY}px`;
    });
});
