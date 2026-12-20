import "./style.css";
import { renderAbout } from "./about.js";
import { renderContact } from "./contact.js";
import { renderHome } from "./home.js";
import { renderMenu } from "./menu.js";

const nav = document.querySelector("nav");
const content = document.querySelector("#content");

nav.addEventListener("click", (event) => {
    const button = event.target;

    if (button.tagName !== "BUTTON") return;

    content.replaceChildren();

    switch (button.className) {
        case "home":
            renderHome(content);
            break;
        case "menu":
            renderMenu(content);
            break;
        case "about":
            renderAbout(content);
            break;
        case "contact":
            renderContact(content);
            break;
    }
});

renderHome(content);