// when the "submit-button" is clicked, the contents of the contact-page are replaced with a single <p> element that reads "Thank you for your message" in size 24 font.

// hint: you can change the style of an element by modifying the value of that element's .style.fontSize, or by updating its .classList.

const submitButton = document.getElementById("submit-button");
const contactPage = document.getElementById("contact-page");

submitButton.addEventListener("click", function (event) {
    // stop the form from submitting and reloading the page
    event.preventDefault();

    contactPage.innerHTML = "";

    const thanks = document.createElement("p");
    thanks.innerHTML = "Thank you for your message!";
    thanks.style.fontSize = "24px";

    contactPage.appendChild(thanks);
});
