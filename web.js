function clicked() {
    alert("welcome ako diay si jolina");
}
let currentSlide = 0;

const slides = document.querySelectorAll(".image-slide");
const boxes = document.querySelectorAll(".box");
let isSwipingBackground = false;
let lastBubblePoint = null;

function showSlide(index) {
    slides.forEach(img => img.classList.remove("active"));
    slides[index].classList.add("active");
}

function goToSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
}

boxes.forEach((box) => {
    box.addEventListener("touchstart", () => {
        box.classList.add("touching");
    });

    box.addEventListener("touchend", () => {
        box.classList.remove("touching");
    });

    box.addEventListener("touchcancel", () => {
        box.classList.remove("touching");
    });

    box.addEventListener("mouseup", () => {
        box.classList.remove("touching");
    });

    box.addEventListener("mouseleave", () => {
        box.classList.remove("touching");
    });
});

function createTouchBubble(x, y) {
    const bubble = document.createElement("span");
    bubble.className = "touch-bubble";
    bubble.style.left = `${x}px`;
    bubble.style.top = `${y}px`;

    document.body.appendChild(bubble);

    bubble.addEventListener("animationend", () => {
        bubble.remove();
    });
}

function isInteractiveArea(target) {
    return target.closest(".box, .image-container, .slides");
}

function shouldCreateBubble(x, y) {
    if (!lastBubblePoint) {
        return true;
    }

    const dx = x - lastBubblePoint.x;
    const dy = y - lastBubblePoint.y;

    return Math.hypot(dx, dy) > 28;
}

document.addEventListener("pointerdown", (event) => {
    if (isInteractiveArea(event.target)) {
        isSwipingBackground = false;
        lastBubblePoint = null;
        return;
    }

    isSwipingBackground = true;
    lastBubblePoint = { x: event.clientX, y: event.clientY };
    createTouchBubble(event.clientX, event.clientY);
});

document.addEventListener("pointermove", (event) => {
    if (!isSwipingBackground || isInteractiveArea(event.target)) {
        return;
    }

    if (!shouldCreateBubble(event.clientX, event.clientY)) {
        return;
    }

    lastBubblePoint = { x: event.clientX, y: event.clientY };
    createTouchBubble(event.clientX, event.clientY);
});

document.addEventListener("pointerup", () => {
    isSwipingBackground = false;
    lastBubblePoint = null;
});

document.addEventListener("pointercancel", () => {
    isSwipingBackground = false;
    lastBubblePoint = null;
});
