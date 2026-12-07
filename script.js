function openMenu() {
    document.body.classList.add("menu--open");
}

function closeMenu() {
    document.body.classList.remove("menu--open");
}

const headerVideo = document.querySelector(".header__video");

document.addEventListener("DOMContentLoaded", () => {
    const headerVideo = document.querySelector(".header__video");

    headerVideo.addEventListener("ended", () => {
        headerVideo.style.animation = "none";
        headerVideo.style.opacity = "0";
        setTimeout(() => {
            headerVideo.style.opacity = "1";
            headerVideo.play();
        }, 3000);
    });
});
