/* =============================================
   BAROLEANDO · main.js
   Carga posts y comentarios desde Firebase
   ============================================= */

import { db } from './firebase.js';
import {
  collection, getDocs, addDoc,
  orderBy, query, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

/* --- POSTS / BITÁCORA --- */

async function cargarPosts() {
  const container = document.getElementById('posts-container');
  const q = query(collection(db, 'posts'), orderBy('fecha', 'desc'));
  const snap = await getDocs(q);

  if (snap.empty) {
    container.innerHTML = '<p style="padding:0 1.5rem;color:var(--muted);font-size:0.9rem">Pronto: primeras entradas de la bitácora.</p>';
    return;
  }

  snap.forEach(doc => {
    const p = doc.data();
    container.innerHTML += `
      <div class="card-post">
        ${p.imagen ? `<img src="${p.imagen}" alt="${p.titulo}" loading="lazy">` : ''}
        <div class="card-post-body">
          <div class="tag">${p.categoria || ''}</div>
          <h3><a href="post.html?id=${doc.id}">${p.titulo}</a></h3>
          <p>${p.resumen || ''}</p>
          <div class="cmts">💬 Ver comentarios</div>
        </div>
      </div>`;
  });
}

/* --- COMENTARIOS --- */

async function cargarComentarios() {
  const lista = document.getElementById('comentarios-lista');
  if (!lista) return;

  const q = query(collection(db, 'comentarios'), orderBy('fecha', 'asc'));
  const snap = await getDocs(q);

  lista.innerHTML = '';
  snap.forEach(doc => {
    const c = doc.data();
    lista.innerHTML += `
      <div class="comentario">
        <div class="avatar">${c.nombre ? c.nombre[0].toUpperCase() : '?'}</div>
        <div>
          <div class="comentario-autor">${c.nombre || 'Anónimo'}</div>
          <div class="comentario-texto">${c.texto}</div>
        </div>
      </div>`;
  });
}

window.publicarComentario = async function () {
  const nombre = document.getElementById('nombre-comentario').value.trim();
  const texto  = document.getElementById('texto-comentario').value.trim();

  if (!texto) { alert('Escribí algo antes de publicar.'); return; }

  await addDoc(collection(db, 'comentarios'), {
    nombre,
    texto,
    fecha: serverTimestamp()
  });

  document.getElementById('nombre-comentario').value = '';
  document.getElementById('texto-comentario').value  = '';
  cargarComentarios();
};

/* --- INIT --- */
cargarPosts();
cargarComentarios();
