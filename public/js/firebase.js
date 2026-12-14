// Cada servicio tiene una responsabilidad distinta.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAuth, connectAuthEmulator, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, signOut, deleteUser, setPersistence,
  browserSessionPersistence } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getFirestore, connectFirestoreEmulator, doc, collection, writeBatch,
  serverTimestamp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

const local = ['localhost', '127.0.0.1'].includes(location.hostname);
// Firebase Hosting proporciona la configuración del proyecto al publicar.
const config = local ? { projectId: 'demo-murciagram', apiKey: 'demo-test' }
  : await fetch('/__/firebase/init.json').then(res => res.json());
const app = initializeApp(config);
const auth = getAuth(app);
const db = getFirestore(app);
if (local) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099');
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}
await setPersistence(auth, browserSessionPersistence);
await auth.authStateReady();
export const usuario = () => auth.currentUser;
export const salir = () => signOut(auth);

export async function acceder(correo, clave, datos) {
  const operacion = datos ? createUserWithEmailAndPassword : signInWithEmailAndPassword;
  const { user } = await operacion(auth, correo, clave);
  const perfil = doc(db, 'usuarios', user.uid);
  const lote = writeBatch(db);
  // El alta también abre una sesión. El perfil y el primer acceso se crean juntos.
  if (datos) lote.set(perfil, { ...datos, alta: serverTimestamp() });
  lote.set(doc(collection(perfil, 'accesos')), { fecha: serverTimestamp() });
  try {
    await lote.commit();
  } catch {
    // Si falla Firestore, intentamos deshacer el alta recién creada.
    try {
      if (datos) await deleteUser(user);
    } finally {
      await salir();
    }
    throw new Error('No se pudo guardar el acceso. Revisa las reglas de Firestore.');
  }
}
