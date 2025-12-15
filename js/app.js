document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    let emailError = document.getElementById("emailError");
    let phoneError = document.getElementById("phoneError");

    emailError.textContent = "";
    phoneError.textContent = "";

    let isValid = true;

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        emailError.textContent = "Невірний формат email";
        isValid = false;
    }

    let phonePattern = /^\+?\d{10,13}$/;
    if (!phonePattern.test(phone)) {
        phoneError.textContent = "Невірний формат телефону";
        isValid = false;
    }

    if (isValid) {
        alert("Форма заповнена правильно!");
    }
});

document.getElementById("apiBtn").addEventListener("click", function () {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(response => response.json())
        .then(data => {
            document.getElementById("apiResult").textContent =
                "Отримано з API: " + data.title;
        })
        .catch(error => {
            document.getElementById("apiResult").textContent =
                "Помилка запиту до API";
        });
});
