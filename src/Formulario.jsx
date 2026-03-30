//rafc = Exporta los componetes mas rapido

import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

function Formulario({ setMensaje }) {
    // Orientado en objeto
    const [form, setForm] = useState({
        nombre: "",
        email: "",
        contrasena: "",
        confirmarContrasena: ""
    });

    //hook

    const handleOnChange = (e) => {
        const { value, name } = e.target;
        console.log(`value:${value} - name:${name}`);

        setForm({ ...form, [name]: value });
    };

    const validarEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.nombre || !form.email || !form.contrasena) {

            setMensaje("Todos los campos son obligatorios", "Error")
            return
        }

        if (!validarEmail(form.email)) {
            setMensaje("El email no es valido", "Error")
            return
        }

        if (form.contrasena !== form.confirmarContrasena) {
            setMensaje("Contraseña deben ser iguales", "Error")
            return
        }

        setMensaje("Registro exitoso", "Exito")
        
        setForm ({
            nombre: "",
            email: "",
            contrasena: "",
            confirmarContrasena: ""
        })
    };

    return (
        <Form onSubmit={handleSubmit}>
            {/*Nombre*/}
            <Form.Group className="mb-3" controlId="formBasicName">
                <Form.Label>Nombre</Form.Label>
                <Form.Control
                    onChange={handleOnChange}
                    name="nombre"
                    value={form.nombre}
                    type="text"
                    placeholder="Nombre"
                />
            </Form.Group>

            {/*Email*/}
            <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Correo</Form.Label>
                <Form.Control
                    onChange={handleOnChange}
                    name="email"
                    value={form.email}
                    type="text"
                    placeholder="Correo"
                    required={false}
                />
            </Form.Group>

            {/*Contraseña*/}
            <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Contraseña</Form.Label>
                <Form.Control
                    onChange={handleOnChange}
                    name="contrasena"
                    value={form.contrasena}
                    type="password"
                    placeholder="Contraseña"
                />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Confirmar Contraseña</Form.Label>
                <Form.Control
                    onChange={handleOnChange}
                    name="confirmarContrasena"
                    value={form.confirmarContrasena}
                    type="password"
                    placeholder="Confirmar Contraseña"
                />
            </Form.Group>

            <Button variant="primary" type="submit">
                Registro
            </Button>
        </Form>
    );
}

export default Formulario;
