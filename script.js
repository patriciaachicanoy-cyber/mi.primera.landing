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


// INTERACTIVIDAD: AHORRA TIEMPO

const tarjetaTiempo = document.getElementById("ahorra-tiempo");

if (tarjetaTiempo) {
    tarjetaTiempo.addEventListener("click", function () {
        let informacion = tarjetaTiempo.querySelector(".detalle-beneficio");

        if (informacion) {
            informacion.remove();
        } else {
            informacion = document.createElement("p");
            informacion.className = "detalle-beneficio";
            informacion.textContent =
                "ShopBot te ayuda a encontrar productos rápidamente, comparar opciones y ahorrar tiempo en tus compras.";

            tarjetaTiempo.appendChild(informacion);
        }
    });
}


// INTERACTIVIDAD: MEJORES PRECIOS

const tarjetaPrecios = document.getElementById("mejores-precios");

if (tarjetaPrecios) {
    tarjetaPrecios.addEventListener("click", function () {
        let informacion = tarjetaPrecios.querySelector(".detalle-beneficio");

        if (informacion) {
            informacion.remove();
        } else {
            informacion = document.createElement("p");
            informacion.className = "detalle-beneficio";
            informacion.textContent =
                "ShopBot te permite comparar diferentes ofertas para encontrar opciones que se ajusten a tu presupuesto.";

            tarjetaPrecios.appendChild(informacion);
        }
    });
}


// INTERACTIVIDAD: DISPONIBLE 24/7

const tarjetaDisponible = document.getElementById("disponible-247");

if (tarjetaDisponible) {
    tarjetaDisponible.addEventListener("click", function () {
        let informacion = tarjetaDisponible.querySelector(".detalle-beneficio");

        if (informacion) {
            informacion.remove();
        } else {
            informacion = document.createElement("p");
            informacion.className = "detalle-beneficio";
            informacion.textContent =
                "Con ShopBot puedes consultar productos y comparar opciones a cualquier hora, todos los días.";

            tarjetaDisponible.appendChild(informacion);
        }
    });
}