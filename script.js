const message =
"You are one of the most amazing people I've ever met. Your smile makes every day brighter, and I hope this little website reminds you just how special you are. ❤️";

let i = 0;
const typing = document.getElementById("typing");

function typeWriter() {
    if (i < message.length) {
        typing.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 45);
    }
}

typeWriter();

// Floating hearts
function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤";

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 250);

// Popup
const popup = document.getElementById("popup");
const openBtn = document.getElementById("loveBtn");
const closeBtn = document.getElementById("closeBtn");

openBtn.onclick = () => {
    popup.style.display = "flex";

    const music = document.getElementById("music");
    if (music) {
        music.play().catch(() => {});
    }
};

closeBtn.onclick = () => {
    popup.style.display = "none";
};

// Close popup if background is clicked
window.onclick = function(e){
    if(e.target==popup){
        popup.style.display="none";
    }
};