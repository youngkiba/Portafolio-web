// Cambiaremos esta URL por la de Render en la Etapa 2
const API_URL = 'http://localhost:3000/api';

document.getElementById('form-contacto').addEventListener('submit', async (e) => {
    e.preventDefault();

    const estadoMsg = document.getElementById('estado-envio');
    estadoMsg.textContent = "⏳ Enviando mensaje (si el servidor estaba en reposo puede tardar ~30s)...";

    const payload = {
        nombreCliente: document.getElementById('nombreCliente').value,
        correoCliente: document.getElementById('correoCliente').value,
        mensaje: document.getElementById('mensaje').value
    };

    try {
        const respuesta = await fetch(`${API_URL}/contacto`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const resultado = await respuesta.json();
        if (resultado.exito) {
            estadoMsg.textContent = "✅ ¡Mensaje enviado! Me pondré en contacto contigo pronto.";
            e.target.reset();
        } else {
            estadoMsg.textContent = "❌ Hubo un problema al enviar el mensaje.";
        }
    } catch (error) {
        estadoMsg.textContent = "❌ No se pudo conectar con el servidor.";
    }
});