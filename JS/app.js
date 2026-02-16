console.log("Creando mi porfolio");

const toggleButton = document.getElementById("toggle-theme");
const body = document.body;

//Cargar el tema guardado
if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    toggleButton.textContent = "☀️";
}

//Evento para cambiar el tema
toggleButton.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        toggleButton.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "dark");
        toggleButton.textContent = "🌙";
    }
})
