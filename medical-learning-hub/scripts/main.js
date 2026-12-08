// ---------- Navigation Menu ----------

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", function () {

    navigation.classList.toggle("open");

    if (navigation.classList.contains("open")) {
        menuButton.setAttribute("aria-expanded", "true");
    } else {
        menuButton.setAttribute("aria-expanded", "false");
    }

});