const form = document.querySelector('form');
const campos = form.elements;
const alta = form.id === 'registro';
const mensaje = document.querySelector('#mensaje');
const enviar = form.querySelector('[type=submit]');
const salir = document.querySelector('#salir');
const anioActual = new Date().getFullYear();
if (alta) campos.anio.max = anioActual;

// El botón del ojo solo afecta a su propio campo.
for (const boton of document.querySelectorAll('.clave button')) {
  boton.onclick = () => {
    const campo = document.getElementById(boton.getAttribute('aria-controls'));
    const mostrar = campo.type === 'password';
    campo.type = mostrar ? 'text' : 'password';
    boton.setAttribute('aria-label', mostrar ? 'Ocultar contraseña' : 'Mostrar contraseña');
  };
}

function error(campo, texto) {
  mensaje.textContent = texto;
  campo.setAttribute('aria-invalid', 'true');
  campo.setAttribute('aria-describedby', 'mensaje');
  campo.focus();
  return false;
}
function validar() {
  for (const campo of form.querySelectorAll('input')) {
    campo.removeAttribute('aria-invalid');
    campo.removeAttribute('aria-describedby');
  }
  for (const campo of form.querySelectorAll('input')) {
    if (campo.type === 'checkbox' && !campo.checked) return error(campo, 'Lee y marca el aviso de privacidad.');
    if (!campo.value.trim()) return error(campo, 'Completa el campo indicado.');
    if (campo.name === 'correo' && (!campo.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campo.value)))
      return error(campo, 'Escribe un correo como nombre@ejemplo.com.');
    if (campo.name === 'anio' && !campo.validity.valid)
      return error(campo, 'El año debe estar entre 1900 y ' + anioActual + '.');
    if (campo.name === 'clave' && campo.value.length < 8)
      return error(campo, 'Usa al menos 8 caracteres.');
    if (campo.name === 'repetir' && campo.value !== campos.clave.value)
      return error(campo, 'Las contraseñas no coinciden.');
    if (!campo.validity.valid) return error(campo, 'Revisa este campo.');
  }
  return true;
}

function mostrarSesion(correo) {
  form.hidden = true;
  document.querySelector('#alternativa').hidden = true;
  document.querySelector('h1').textContent = 'Mi cuenta';
  mensaje.className = 'exito';
  mensaje.textContent = 'Sesión iniciada con ' + correo;
  salir.hidden = false;
}

// Registramos el manejador antes de habilitar el envío.
form.noValidate = true;
let servicio;
form.onsubmit = async evento => {
  evento.preventDefault();
  if (!validar() || enviar.disabled) return;
  enviar.disabled = true;
  mensaje.textContent = 'Conectando…';
  const perfil = alta ? {
    nombre: campos.nombre.value.trim(),
    apellidos: campos.apellidos.value.trim(),
    anio: Number(campos.anio.value),
    direccion: campos.direccion.value.trim()
  } : null;
  try {
    await servicio.acceder(campos.correo.value.trim(), campos.clave.value, perfil);
    form.reset();
    mostrarSesion(servicio.usuario().email);
  } catch (e) {
    const errores = {
      'auth/email-already-in-use': 'Este correo ya está registrado. Inicia sesión.',
      'auth/weak-password': 'Elige una contraseña más fuerte.',
      'auth/password-does-not-meet-requirements': 'La contraseña no cumple la política del proyecto.',
      'auth/too-many-requests': 'Espera un poco antes de intentarlo de nuevo.',
      'auth/network-request-failed': 'Comprueba tu conexión.'
    };
    mensaje.textContent = errores[e.code] || (e.message.startsWith('No se pudo guardar') ? e.message :
      alta ? 'No se pudo registrar la cuenta. Revisa tus datos.' : 'Correo o contraseña incorrectos.');
  } finally {
    enviar.disabled = false;
  }
};
try {
  servicio = await import('./firebase.js');
  if (servicio.usuario()) mostrarSesion(servicio.usuario().email);
  enviar.disabled = false;
  salir.onclick = async () => {
    await servicio.salir();
    location.replace('login.html');
  };
} catch {
  mensaje.textContent = 'Firebase no está disponible. Abre la aplicación desde Firebase Hosting o los emuladores.';
}
