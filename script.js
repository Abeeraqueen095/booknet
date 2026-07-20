const btn = document.getElementById("btn");
const message = document.getElementById("message");
const themeBtn = document.getElementById("themeBtn");

btn.addEventListener("click", function () {
    message.innerHTML = "🎉 Welcome! JavaScript is Working Successfully.";
});

themeBtn.addEventListener("click", function () {

    const colors = [
        "#0f172a",
        "#1e1b4b",
        "#052e16",
        "#3f0d12",
        "#172554"
    ];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    document.body.style.background = randomColor;

});