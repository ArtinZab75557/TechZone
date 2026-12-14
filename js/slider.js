const slides = [
    {
        name: "Logitech G Pro X 2",
        description: "Wireless gaming headset",
        image: "images/headset.webp"
    },
    {
        name: "Razer DeathAdder V3",
        description: "Wired gaming mouse",
        image: "images/mouse.avif"
    },
    {
        name: "HyperX Alloy Origins",
        description: "Mechanical gaming keyboard",
        image: "images/keyboard.webp"
    }
];

let currentSlide = 0;

const bannerImage = document.querySelector(".hero img");

function changeSlide(step) {
    currentSlide = (currentSlide + step + slides.length) % slides.length;

    const product = slides[currentSlide];

    document.querySelector(".intro h1").textContent = product.name;
    document.querySelector(".intro p").textContent = product.description;

    bannerImage.src = product.image;
    bannerImage.alt = product.name;

    document.querySelector("#position").textContent =
        (currentSlide + 1) + " / " + slides.length;
}

document.querySelector("#prev").onclick = () => changeSlide(-1);
document.querySelector("#next").onclick = () => changeSlide(1);
