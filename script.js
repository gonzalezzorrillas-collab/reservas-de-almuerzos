document.addEventListener("DOMContentLoaded", () => {
  
  const form = document.getElementById("form-reserva");


  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Evita recargar la página

    
    const nombre = document.getElementById("nombre").value;
    const fecha = document.getElementById("fecha").value;
    const plato = document.getElementById("plato").value;
    const cantidad = document.getElementById("cantidad").value;

    
    if (nombre && fecha && plato && cantidad) {
      alert(`✅ ¡Reserva realizada con éxito!\n\n👤 Nombre: ${nombre}\n📅 Fecha: ${fecha}\n🍽️ Plato: ${plato}\n🔢 Cantidad: ${cantidad}`);
      form.reset(); 
    } else {
      alert(" Por favor completa todos los campos antes de reservar.");
    }
  });
}); 