const femaleUsers = [
  {
    id: 1,
    name: "Aanya Sharma",
    bio: "coffee, calm talks & late night vibes.",
    status: "online",
    imgSrc: "1.jpg",
  },
  {
    id: 2,
    name: "Riya Verma",
    bio: "soft heart, strong mind ✨",
    status: "offline",
    imgSrc: "2.jpg",
  },
  {
    id: 3,
    name: "Mehak Kapoor",
    bio: "music heals, silence teaches.",
    status: "online",
    imgSrc: "3.jpg",
  },
  {
    id: 4,
    name: "Pooja Mehta",
    bio: "simple soul, deep conversations.",
    status: "offline",
    imgSrc: "4.jpg",
  },
  {
    id: 5,
    name: "Kritika Joshi",
    bio: "chaos but make it aesthetic.",
    status: "online",
    imgSrc: "5.jpg",
  },
  {
    id: 6,
    name: "Neha Singh",
    bio: "lost in thoughts, found in dreams.",
    status: "offline",
    imgSrc: "6.jpg",
  },
  {
    id: 7,
    name: "Ishita Malhotra",
    bio: "introvert with extrovert energy.",
    status: "online",
    imgSrc: "7.jpg",
  },
  {
    id: 8,
    name: "Simran Kaur",
    bio: "good vibes only 🌙",
    status: "offline",
    imgSrc: "8.jpg",
  },
  {
    id: 9,
    name: "Tanya Arora",
    bio: "romanticising life one day at a time.",
    status: "online",
    imgSrc: "9.jpg",
  },
  {
    id: 10,
    name: "Anushka Rawat",
    bio: "slow mornings & deep talks.",
    status: "offline",
    imgSrc: "10.jpg",
  },
];

let activeCard = null;
let isDragging = false;
let startX = 0;
let currentX = 0;
const swipeThreshold = 200;
document.addEventListener("DOMContentLoaded", () => {
  generateCards();
  const cards = document.querySelectorAll(".swipe-card");
  activeCard = cards[cards.length - 1];
  activeCard.classList.add("active");
});

function generateCards() {
  const wipeContainer = document.querySelector(".wipe-content");
  femaleUsers.forEach((user, idx) => {
    const card = document.createElement("div");
    card.classList.add("swipe-card");
    card.style.zIndex = idx + 10;
    card.innerHTML = ` <div class="swipe-card-container">
                <div class="card-badge">
                    <div class="badge">
                        <div class="${user.status}"></div>
                        <span>${user.status}</span>
                    </div>
                </div>
                
                <div class="card-img">
                    <img src="./images/users/${user.imgSrc}" alt="" srcset="">
                </div>
                <div class="card-info">
                    <h5>${user.name}</h5>
                    <p>${user.bio}</p>
                </div>
            </div>`;

    wipeContainer.appendChild(card);

    addDrag(card);
  });
}

function addDrag(card) {
  card.addEventListener("mousedown", (e) => {
    if (card !== activeCard) return;

    isDragging = true;
    startX = e.clientX;

    card.style.transition = "none";
    console.log(isDragging);
  });
}

document.addEventListener("mousemove", (e) => {
  if (!isDragging || !activeCard) return;
  currentX = e.clientX - startX;
  activeCard.style.transform = `
    translateX(${currentX}px)
    rotate(${currentX * 0.05}deg)
  `;
  const fade = Math.min(Math.abs(currentX) / 300, 0.25);
  activeCard.style.opacity = 1 - fade;
});

document.addEventListener("mouseup", (e) => {
  if (!isDragging || !activeCard) return;
  isDragging = false;
  activeCard.style.opacity = 1;

  if (currentX > swipeThreshold) {
    swipeOut(1);
  } else if (currentX < -swipeThreshold) {
    swipeOut(-1);
  } else {
    snapBack();
  }
});

function swipeOut(direction) {
  gsap.to(activeCard, {
    x: direction * 1000,
    rotate: direction * 30,
    opacity: 0,
    duration: 0.35,
    ease: "power2.out",
    onComplete: () => {
      activeCard.remove();
      setNextCard();
    }
  });
}

function snapBack() {
  gsap.to(activeCard, {
    x: 0,
    rotate: 0,
    opacity: 1,
    duration: 0.35,
    ease: "power3.out"
  });
}

function setNextCard() {
  const cards = document.querySelectorAll(".swipe-card");
  activeCard = cards[cards.length - 1];
  if (activeCard) activeCard.classList.add("active");
}
