const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");

const container = document.querySelector(".container");
const list = container.querySelector(".list");

const items = container.querySelectorAll(".list .item");
const indicator = container.querySelector(".indicators");
const dots = indicator.querySelectorAll("ul li");
const number = indicator.querySelector(".number");

let active = 0;
const firstPosition = 0;
const lastPosition = items.length - 1;

function setSlider() {
    const oldItem = container.querySelector(".item.active");
    const oldDot = indicator.querySelector("ul li.active");

    oldItem.classList.remove("active");
    oldDot.classList.remove("active");

    items[active].classList.add("active");
    dots[active].classList.add("active");

    number.textContent = String(active + 1).padStart(2, "0");
}

previousButton.addEventListener("click", function () {
    list.style.setProperty("--calculation", "-1");

    if (active === firstPosition) {
        active = lastPosition;
    } else {
        active--;
    }

    setSlider();
});

nextButton.addEventListener("click", function () {
    list.style.setProperty("--calculation", "1");

    if (active === lastPosition) {
        active = firstPosition;
    } else {
        active++;
    }

    setSlider();
});