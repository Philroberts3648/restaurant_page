export function renderAbout(content) {
    const aboutContent = document.createElement("div");
    const para = document.createElement("p");

    para.textContent = "At Ristorante Bella Tavola, we bring the heart of Italy to your table. Inspired by traditional Italian cooking, we prepare our dishes with fresh ingredients, passion, and care. From handmade pasta to delicious stone-baked pizzas, every meal celebrates authentic Italian flavors. Whether you're dining with family, friends, or someone special, our warm and welcoming atmosphere makes every visit memorable.";

    aboutContent.appendChild(para);
    content.appendChild(aboutContent);
}