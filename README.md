# Baroleando · Sitio de Fernando Carral

## Archivos

| Archivo | Qué hace |
|---|---|
| `index.html` | Página principal |
| `style.css` | Todo el diseño visual |
| `main.js` | Carga posts y comentarios desde Firebase |
| `firebase.js` | Configuración de Firebase (completar con tus datos) |
| `admin.html` | Panel de Fernando para publicar contenido |

---

## Pasos para poner en marcha

### 1. Crear proyecto en Firebase
1. Ir a https://console.firebase.google.com
2. Crear proyecto nuevo → llamarlo "baroleando" (o como quieras)
3. Activar **Firestore Database** (modo producción)
4. Activar **Storage**
5. En Configuración del proyecto → copiar los datos de `firebaseConfig`

### 2. Completar firebase.js
Reemplazar los valores en `firebase.js`:
```
apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId
```

### 3. Cambiar la contraseña del panel
En `admin.html`, línea con `const PASS = "barolo1923"` → cambiar por la contraseña real.

### 4. Subir a GitHub y conectar con Netlify
1. Crear repo en GitHub → subir todos los archivos
2. Ir a https://netlify.com → "Add new site" → conectar el repo
3. Netlify despliega automáticamente con cada cambio

### 5. Panel de Fernando
Fernando entra a: `https://tudominio.com/admin.html`
Escribe la contraseña y puede publicar desde ahí.

---

## Colecciones en Firebase (se crean solas)

| Colección | Qué guarda |
|---|---|
| `posts` | Entradas de la bitácora |
| `galeria` | Fotos subidas por Fernando |
| `planoteca` | Dibujos técnicos |
| `curiosidades` | Notas cortas |
| `comentarios` | Comentarios del público |

---

## Fotos de archivo usadas (dominio público · Wikimedia Commons)
- Av. de Mayo en 1929
- Av. de Mayo · Carnaval 1922
- Palacio Barolo fachada
