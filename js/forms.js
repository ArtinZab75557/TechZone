const form = document.querySelector("main form");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");
const toggle = document.querySelector("#showPassword");

const message = document.createElement("p");
message.setAttribute("role", "status");
form.append(message);

toggle.onclick = function () {
    const show = password.type === "password";

    password.type = show ? "text" : "password";

    if (confirmPassword) {
        confirmPassword.type = password.type;
    }

    toggle.textContent = show ? "Hide password" : "Show password";
};

form.oninput = function () {
    message.textContent = "";

    if (confirmPassword) {
        const match = password.value === confirmPassword.value;

        confirmPassword.setCustomValidity(
            match ? "" : "Passwords do not match."
        );
    }
};

form.onsubmit = function (event) {
    event.preventDefault();
    message.textContent = "Form validated successfully. Demo only.";
};
