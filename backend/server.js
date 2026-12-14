require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Configuración del transportador de correo (Gmail)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.CORREO_ADMIN,
        pass: process.env.CLAVE_APP
    }
});

// Tu perfil profesional
const perfilIngeniero = {
    nombre: "Sebastian Mercado Charris",
    titulo: "Ingeniero de Sistemas & Desarrollador de Software",
    universidad: "Corporacion Universitaria Latino Americana",
    whatsapp: "573213240641",
    correo: "sebasmch3@gmail.com",
    servicios: [
        {
            id: 1,
            titulo: "Desarrollo de Software",
            descripcion: "Creación de aplicaciones web, sistemas a medida y automatización de procesos."
        },
        {
            id: 2,
            titulo: "Mantenimiento de Equipos",
            descripcion: "Diagnóstico, reparación, optimización de hardware y mantenimiento preventivo/correctivo."
        }
    ]
};

// Ruta GET: Envía tus datos al Frontend
app.get('/api/perfil', (req, res) => {
    res.json(perfilIngeniero);
});

// Ruta POST: Recibe mensajes y los envía a tu Gmail
app.post('/api/contacto', async (req, res) => {
    const { nombreCliente, correoCliente, mensaje } = req.body;

    if (!nombreCliente || !correoCliente || !mensaje) {
        return res.status(400).json({ exito: false, mensaje: "Todos los campos son obligatorios." });
    }

    const mailOptions = {
        from: `"Portafolio Web" <${process.env.CORREO_ADMIN}>`,
        to: process.env.CORREO_ADMIN,
        replyTo: correoCliente, // Permite responderle directo al cliente desde Gmail
        subject: `🚀 Nuevo contacto desde tu Portafolio: ${nombreCliente}`,
        html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #0a192f; border-radius: 8px;">
                <h2 style="color: #0a192f;">Nuevo mensaje desde tu página web</h2>
                <p><strong>Nombre del cliente:</strong> ${nombreCliente}</p>
                <p><strong>Correo de contacto:</strong> ${correoCliente}</p>
                <hr style="border: 0; border-top: 1px solid #cbd5e1;" />
                <p><strong>Mensaje:</strong></p>
                <p style="background: #f4f7f6; padding: 15px; border-radius: 6px;">${mensaje}</p>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Correo enviado exitosamente de parte de ${nombreCliente}`);
        res.status(200).json({ exito: true, mensaje: "Mensaje enviado correctamente." });
    } catch (error) {
        console.error("Error al enviar el correo:", error);
        res.status(500).json({ exito: false, mensaje: "Error interno al enviar el correo." });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor Backend corriendo en http://localhost:${PORT}`);
});