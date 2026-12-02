const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");
const eyeIcon = document.getElementById("eyeIcon");

toggleBtn.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        eyeIcon.innerHTML = `
            <path d="M3 3L21 21"
                stroke="currentColor" stroke-width="1.7"/>
            <path d="M10.6 5.2A10.5 10.5 0 0 1 12 5c6.4 0 10 7 10 7s-3 5.8-8 6.8"
                stroke="currentColor" stroke-width="1.7"/>
            <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.4 0 2.7-.3 3.8-.8"
                stroke="currentColor" stroke-width="1.7"/>
        `;

    } else {

        passwordInput.type = "password";

        eyeIcon.innerHTML = `
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
                stroke="currentColor" stroke-width="1.7"/>
            <circle cx="12" cy="12" r="3"
                stroke="currentColor" stroke-width="1.7"/>
        `;

    }

});
