export function renderHome(content) {
    const homeContent = document.createElement("div");
    const h1 = document.createElement("h1");
    const h2 = document.createElement("h2");
    const para = document.createElement("p");

    para.textContent = "Experience the warmth of Italy at our cozy Italian restaurant. Enjoy handcrafted pasta, freshly baked pizza, and traditional Italian dishes made with quality ingredients, all served in a welcoming, family-friendly atmosphere.";
    h1.textContent = "Ristorante Bella Tavola.";
    h2.textContent = "Welcome";

    homeContent.append(h1, h2, para);
    content.appendChild(homeContent);
}