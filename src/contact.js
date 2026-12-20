export function renderContact(content) {
    const contactContent = document.createElement("div");
    const para = document.createElement("p");

    para.textContent = "Kindly contact us via email @: there-is-no-email@no-email.co.uk";

    contactContent.appendChild(para);
    content.appendChild(contactContent);
}