document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let errorMsg = document.getElementById("errorMsg");

    if (name === "" || email === "" || message === "") {
        errorMsg.textContent = "All fields are required!";
    } else {
        errorMsg.textContent = "";
        alert("Message sent successfully!");
        this.reset();
    }
});
