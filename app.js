let plan = document.getElementsByClassName("plans")[0];
let pshow = document.getElementsByClassName("ps")[0];
let mshow = document.getElementsByClassName("ms")[0];
let manag = document.getElementsByClassName("manage")[0];
let dshow = document.getElementsByClassName("ds")[0];
let destin = document.getElementsByClassName("desti")[0];
let arshow = document.getElementsByClassName("ar")[0];
let areward = document.getElementsByClassName("areward")[0];
let hpshow = document.getElementsByClassName("hp")[0];
let help = document.getElementsByClassName("helpp")[0];

pshow.addEventListener("mouseenter", () => {
    plan.style.display = "flex";
});

function checkLeave(e) {
    if (!pshow.contains(e.relatedTarget) && !plan.contains(e.relatedTarget)) {
        plan.style.display = "none";
    }
}
pshow.addEventListener("mouseleave", checkLeave);
plan.addEventListener("mouseleave", checkLeave);

mshow.addEventListener("mouseenter", () => {
    manag.style.display = "flex";
});
function mLeave(e) {
    if (!mshow.contains(e.relatedTarget) && !manag.contains(e.relatedTarget)) {
        manag.style.display = "none";
    }
}
mshow.addEventListener("mouseleave", mLeave);
manag.addEventListener("mouseleave", mLeave);

dshow.addEventListener("mouseenter", () => {
    destin.style.display = "flex";
});
function dLeave(e) {
    if (!dshow.contains(e.relatedTarget) && !destin.contains(e.relatedTarget)) {
        destin.style.display = "none";
    }
}
dshow.addEventListener("mouseleave", dLeave);
destin.addEventListener("mouseleave", dLeave);

arshow.addEventListener("mouseenter", () => {
    areward.style.display = "flex";
});
function aLeave(e) {
    if (!arshow.contains(e.relatedTarget) && !areward.contains(e.relatedTarget)) {
        areward.style.display = "none";
    }
}
arshow.addEventListener("mouseleave", aLeave);
areward.addEventListener("mouseleave", aLeave);

hpshow.addEventListener("mouseenter", () => {
    help.style.display = "flex";
});
function hLeave(e) {
    if (!hpshow.contains(e.relatedTarget) && !help.contains(e.relatedTarget)) {
        help.style.display = "none";
    }
}
hpshow.addEventListener("mouseleave", hLeave);
help.addEventListener("mouseleave", hLeave);

// Sec-1

let slides = [
    document.getElementById("s1"),
    document.getElementById("s2")
];

let index = 0;
let r1 = document.getElementById("r1");
let r2 = document.getElementById("r2");
let container = document.getElementById("sec1");

function showSlide(newIndex) {
    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === newIndex);
    });

    index = newIndex;

    r1.checked = (index === 0);
    r2.checked = (index === 1);
}
showSlide(0);
r1.addEventListener("click", () => { showSlide(0); resetInterval(); });
r2.addEventListener("click", () => { showSlide(1); resetInterval(); });

function nextSlide() {
    let newIndex = (index + 1) % slides.length;
    showSlide(newIndex);
}

function prevSlide() {
    let newIndex = (index - 1 + slides.length) % slides.length;
    showSlide(newIndex);
}

let startX = 0;
container.addEventListener("mousedown", e => startX = e.clientX);
container.addEventListener("mouseup", e => {
    let diff = startX - e.clientX;
    if (diff > 50) nextSlide();
    else if (diff < -50) prevSlide();
    resetInterval();
});

container.addEventListener("touchstart", e => startX = e.touches[0].clientX);
container.addEventListener("touchend", e => {
    let diff = startX - e.changedTouches[0].clientX;
    if (diff > 50) nextSlide();
    else if (diff < -50) prevSlide();
    resetInterval();
});

let slideInterval = setInterval(nextSlide, 10000);
function resetInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 10000);
}


