const cookieNotice = document.getElementById("cookie-notice");

document.querySelectorAll("[data-dismiss-cookie-notice]").forEach((button) => {
    button.addEventListener("click", () => {
        cookieNotice.hidden = true;
    });
});