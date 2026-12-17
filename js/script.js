const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;

    alert(
        `Gracias ${nombre}. Hemos recibido tu información.`
    );

    formulario.reset();
});