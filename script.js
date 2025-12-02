
// INPUT EVENT
const nameInput = document.getElementById("name-input");
nameInput.addEventListener("input", function () {
});

// INPUT EVENT
const emailInput = document.getElementById("email-input");
emailInput.addEventListener("input", function () { 
});
// INPUT EVENT
const messageInput = document.getElementById("message-input");
messageInput.addEventListener("input", function () {
    });


//FORM SUBMISSION
const form = document.getElementById("ContactForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (nameInput.value  && emailInput.value && messageInput.value) {
        document.getElementById("display").innerText = "Thank you for your message! I will be in touch shortly";
        document.getElementById("display").style.color = "blue";
    } else {
        document.getElementById("display").innerText = "Please fill out  all the fields";
        document.getElementById("display").style.color = "red";
    }
});


// Toggle mobile menu
const navLinks = document.querySelector('.nav-links');

document.querySelector('#name').addEventListener('click', () => {
    navLinks.classList.toggle('open');
});



