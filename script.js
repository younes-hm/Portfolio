window.addEventListener("scroll",()=>{

const navbar=document.querySelector(".navbar");

if(window.scrollY>40){

navbar.style.background="rgba(10,10,10,.75)";
navbar.style.boxShadow="0 10px 30px rgba(180,0,0,.25)";

}else{

navbar.style.background="rgba(20,20,20,.45)";
navbar.style.boxShadow="0 8px 30px rgba(0,0,0,.35)";

}

});
window.addEventListener("scroll", () => {

const header = document.querySelector("header");

header.classList.toggle("scrolled", window.scrollY > 40);

});
const hiddenElements = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

hiddenElements.forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});
const text="Front-End Developer ";

let i=0;

function typing(){

if(i<text.length){

document.querySelector(".hero-text h2").textContent+=text.charAt(i);

i++;

setTimeout(typing,100);

}

}

document.querySelector(".hero-text h2").textContent="";

typing();

// === CANVAS INTERACTIVE BACKGROUND ===
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");

let particlesArray = [];
const colors = ["rgba(128, 0, 32, 0.4)", "rgba(178, 34, 34, 0.3)", "rgba(220, 20, 60, 0.2)"];

// Sizing the canvas dynamically (Responsiveness)
function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
setCanvasSize();

// Particle Constructor
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1; // 7ajm l-niqat sghir bch yban professional
        this.speedX = (Math.random() * 0.5) - 0.25; // sor3a khfifa bch mat3yich l-3ayn
        this.speedY = (Math.random() * 0.5) - 0.25;
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bch ki yokhrjo men l-écran y3awdo ydokhlo men l-jiha l-khra
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Initializing particles array depending on screen size
function init() {
    particlesArray = [];
    // N9asna 3adad l-particles f l-moubil bch mayetqalch ttelephone
    let numberOfParticles = (canvas.width * canvas.height) / 9000;
    if (window.innerWidth < 768) numberOfParticles = numberOfParticles * 0.5;

    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}
init();

// Drawing lines between close particles (Constellation Effect)
function connect() {
    let opacityValue = 1;
    let maxDistance = 100; // l-bo3d l-aqsa bch yetla9o l-khoutout
    
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let dx = particlesArray[a].x - particlesArray[b].x;
            let dy = particlesArray[a].y - particlesArray[b].y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < maxDistance) {
                opacityValue = 1 - (distance / maxDistance);
                ctx.strokeStyle = `rgba(128, 0, 32, ${opacityValue * 0.15})`; // khoutout khfifa bzff
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}

// Animation Loop
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    connect();
    requestAnimationFrame(animate);
}
animate();

// --- Animation Intersection Observer ---
document.addEventListener("DOMContentLoaded", () => {
  const observerOptions = {
    root: null, // target hiya l-viewport (l-screen)
    threshold: 0.15 // Kat-trigger mli t-ban 15% mn l-section
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Ila bghiti l-animation t-t-3awd f-ga3 l-mrat mli t-طلع, 7yed had comment:
        // observer.unobserve(entry.target); // had l-line kat-khliha t-tra ghir mra we7da f-l-lowel
      }
    });
  }, observerOptions);

  // Kanes-selectiw l-sections b-l-IDs dyalhom li 3ndek f-l-menu
  const sectionsToAnimate = document.querySelectorAll("#about, #skills, #projects, #contact");
  
  sectionsToAnimate.forEach((section) => {
    observer.observe(section);
  });
});
