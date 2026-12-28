
console.log("Kryptos Technologies website loaded!");

function showMessage() {
    alert("Thank you for visiting Kryptos Technologies!");
}

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    alert(
        "Thank you, " + name +
        "! Your enquiry has been received.\n" +
        "Email: " + email
    );

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);

    contactForm.reset();
});
