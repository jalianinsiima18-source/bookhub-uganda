
// FEATURE 1: SEARCH FOR BOOKS
let currentCategory = "all";

// FEATURE 1: SEARCH AND FILTER BOOKS

function applyBookFilters() {

    let searchInput = document.getElementById("bookSearch").value.toLowerCase();

    let books = document.querySelectorAll(".book-card");

    let foundBooks = 0;

    books.forEach(function (book) {

        let bookName = book.querySelector("h3").textContent.toLowerCase();

        let matchesSearch = bookName.includes(searchInput);

        let matchesCategory =
            currentCategory === "all" ||
            book.dataset.category === currentCategory;

        if (matchesSearch && matchesCategory) {

            book.style.display = "block";
            foundBooks++;

        } else {

            book.style.display = "none";

        }

    });

    let message = document.getElementById("noResults");

    if (foundBooks === 0) {
        message.hidden = false;
    } else {
        message.hidden = true;
    }

}

// Search button function
function searchBooks() {
    applyBookFilters();
}

// Automatically select category from URL
document.addEventListener("DOMContentLoaded", function () {

    let bookSearch = document.getElementById("bookSearch");

    if (bookSearch) {

        let parameters = new URLSearchParams(window.location.search);

        currentCategory = parameters.get("category") || "all";

        applyBookFilters();

    }

});


// FEATURE 2: BOOK ORDERING

// FEATURE 2: BOOK ORDERING THROUGH EMAIL
// AI assistance: ChatGPT (OpenAI).

function orderBook(bookName) {

    let customerName = prompt("Enter your full name:");

    if (!customerName || customerName.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    let customerEmail = prompt("Enter your email address:");

    if (!customerEmail || !customerEmail.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }

    let customerPhone = prompt("Enter your phone number:");

    if (!confirm("Would you like to order " + bookName + "?")) {
        alert("Your order was cancelled.");
        return;
    }

    let orderData = new URLSearchParams();

    orderData.append("type", "order");
    orderData.append("name", customerName);
    orderData.append("email", customerEmail);
    orderData.append("phone", customerPhone || "");
    orderData.append("bookName", bookName);

    fetch("https://script.google.com/macros/s/AKfycby5d1YPRBcUAbtvEF5WrF3eGNi2aYj5tl9DAO1t6xRTOobkzG5uG2lNA0uBO5IczQOY/exec", {
        method: "POST",
        mode: "no-cors",
        body: orderData
    })
        .then(function () {

            alert("Your order request has been submitted successfully!");

        })
        .catch(function (error) {

            alert("Unable to submit your order. Please try again.");

            console.error(error);

        });

}
// FEATURE 3: SEND CONTACT FORM MESSAGE THROUGH EMAIL

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        let formData = new URLSearchParams(
            new FormData(contactForm)
        );

        fetch(contactForm.action, {
            method: "POST",
            mode: "no-cors",
            body: formData
        })
            .then(function () {

                alert("Your message has been submitted. Thank you!");

                contactForm.reset();

                submitButton.disabled = false;
                submitButton.textContent = "Send Message";

            })
            .catch(function (error) {

                alert("Unable to submit your message. Please try again.");

                console.error(error);

                submitButton.disabled = false;
                submitButton.textContent = "Send Message";

            });

    });

}