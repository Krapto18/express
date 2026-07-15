/* ==========================================================================
   ShopNow Express - Validación de formulario en JavaScript puro
   Sin frameworks ni librerías externas.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('form-registro');
    const successMsg = document.getElementById('form-success');

    // Referencias a los campos
    const campos = {
        nombre:   { input: document.getElementById('nombre'),    error: document.getElementById('err-nombre') },
        email:    { input: document.getElementById('email'),     error: document.getElementById('err-email') },
        password: { input: document.getElementById('password'),  error: document.getElementById('err-password') },
        password2:{ input: document.getElementById('password2'), error: document.getElementById('err-password2') }
    };

    // Expresiones regulares de validación
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Contraseña: mínimo 8 caracteres, al menos una mayúscula y un número
    const regexPassword = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

    /* ---------- Funciones auxiliares ---------- */
    function mostrarError(campo, mensaje) {
        campo.input.classList.add('invalid');
        campo.input.classList.remove('valid');
        campo.error.textContent = mensaje;
    }

    function marcarValido(campo) {
        campo.input.classList.add('valid');
        campo.input.classList.remove('invalid');
        campo.error.textContent = '';
    }

    /* ---------- Validaciones individuales ---------- */
    function validarNombre() {
        const valor = campos.nombre.input.value.trim();
        if (valor === '') {
            mostrarError(campos.nombre, 'El nombre es obligatorio.');
            return false;
        }
        if (valor.length < 3) {
            mostrarError(campos.nombre, 'Ingresa al menos 3 caracteres.');
            return false;
        }
        marcarValido(campos.nombre);
        return true;
    }

    function validarEmail() {
        const valor = campos.email.input.value.trim();
        if (valor === '') {
            mostrarError(campos.email, 'El correo es obligatorio.');
            return false;
        }
        if (!regexEmail.test(valor)) {
            mostrarError(campos.email, 'Ingresa un correo electrónico válido.');
            return false;
        }
        marcarValido(campos.email);
        return true;
    }

    function validarPassword() {
        const valor = campos.password.input.value;
        if (valor === '') {
            mostrarError(campos.password, 'La contraseña es obligatoria.');
            return false;
        }
        if (!regexPassword.test(valor)) {
            mostrarError(campos.password, 'Debe tener 8+ caracteres, una mayúscula y un número.');
            return false;
        }
        marcarValido(campos.password);
        return true;
    }

    function validarPassword2() {
        const valor = campos.password2.input.value;
        if (valor === '') {
            mostrarError(campos.password2, 'Repite tu contraseña.');
            return false;
        }
        if (valor !== campos.password.input.value) {
            mostrarError(campos.password2, 'Las contraseñas no coinciden.');
            return false;
        }
        marcarValido(campos.password2);
        return true;
    }

    /* ---------- Validación en tiempo real (al salir del campo) ---------- */
    campos.nombre.input.addEventListener('blur', validarNombre);
    campos.email.input.addEventListener('blur', validarEmail);
    campos.password.input.addEventListener('blur', validarPassword);
    campos.password2.input.addEventListener('blur', validarPassword2);

    // Re-validar confirmación cuando cambia la contraseña principal
    campos.password.input.addEventListener('input', function () {
        if (campos.password2.input.value !== '') {
            validarPassword2();
        }
    });

    /* ---------- Envío del formulario ---------- */
    form.addEventListener('submit', function (evento) {
        evento.preventDefault();

        const okNombre = validarNombre();
        const okEmail = validarEmail();
        const okPassword = validarPassword();
        const okPassword2 = validarPassword2();

        if (okNombre && okEmail && okPassword && okPassword2) {
            successMsg.hidden = false;
            form.reset();
            // Limpiar clases de validación tras el registro exitoso
            Object.values(campos).forEach(function (campo) {
                campo.input.classList.remove('valid', 'invalid');
            });
            // Ocultar el mensaje después de unos segundos
            setTimeout(function () { successMsg.hidden = true; }, 5000);
        } else {
            successMsg.hidden = true;
        }
    });
});
