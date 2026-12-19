export function renderMenu(content) {
    const menuContent = document.createElement("div");
    const para = document.createElement("p");

    para.textContent = "Explore our delicious Italian menu.";

    menuContent.appendChild(para);
    content.appendChild(menuContent);
}