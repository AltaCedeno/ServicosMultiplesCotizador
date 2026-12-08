const inputTelefono = document.getElementById("telefono");

// Bloquea letras y caracteres especiales en el teléfono
inputTelefono.addEventListener("input", function () {
  this.value = this.value.replace(/\D/g, "");
});

document.getElementById("cotizacionForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const telefonoDestino = "18293287692";
  const nombre = document.getElementById("nombre").value.trim();
  const telefonoCliente = inputTelefono.value.trim();
  const detalles = document.getElementById("detalles").value.trim();
  const boton = document.getElementById("btnEnviar");

  const mensaje =
    `Hola, quiero pedir una cotización:\n` +
    `*Nombre:* ${nombre}\n` +
    `*Teléfono:* ${telefonoCliente}\n` +
    `*Detalles:* ${detalles}`;

  const url = `https://wa.me/${18293287692}?text=${encodeURIComponent(mensaje)}`;
  window.location.href = url;
  // window.open(url, "_blank", "noopener,noreferrer");

  // Limpia todos los campos del formulario automáticamente
  this.reset();

  // Cambia el estado del botón con dataset
  const textoOriginal = boton.textContent;
  boton.dataset.estado = "enviado";
  boton.textContent = boton.dataset.textoEnviado;
  boton.disabled = true;

  setTimeout(() => {
    boton.dataset.estado = "pendiente";
    boton.textContent = textoOriginal;
    boton.disabled = false;
  }, 5000);
});