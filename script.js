const password = document.getElementById("password");
const message = document.getElementById("message");
const strength = document.getElementById("strength");
const submit = document.getElementById("button");

password.addEventListener("input", function () {
    const passwordValue = password.value;
    const passwordLength = passwordValue.length;

    let strengthValue = '';

    if (passwordLength === 0) {
        strengthValue = '';
        message.style.display = "none";
    } else if (passwordLength < 6) {
        strengthValue = 'weak';
        message.style.display = "block";
    } else if (passwordLength < 10) {
        strengthValue = 'medium';
        message.style.display = "block";
    } else {
        strengthValue = 'strong';
        message.style.display = "block";
    }

    strength.textContent = strengthValue;
});

submit.addEventListener("click", function () {
    const passwordType = password.getAttribute('type');

    if (passwordType === 'password') {
        password.setAttribute('type', 'text');
    } else {
        password.setAttribute('type', 'password');
    }
});
