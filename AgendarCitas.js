document.getElementById("formCita")
.addEventListener("submit", function(e){

    e.preventDefault();

    const cita = {
        nombre: document.getElementById("nombre").value,
        telefono: document.getElementById("telefono").value,
        correo: document.getElementById("correo").value,
        fecha: document.getElementById("fecha").value,
        hora: document.getElementById("hora").value,
        motivo: document.getElementById("motivo").value
    };

    let citas = JSON.parse(localStorage.getItem("citas")) || [];

    citas.push(cita);

    localStorage.setItem("citas", JSON.stringify(citas));

    document.getElementById("resultado").innerHTML =
    "✅ Cita registrada correctamente";

    document.getElementById("formCita").reset();

    console.log(citas);

});