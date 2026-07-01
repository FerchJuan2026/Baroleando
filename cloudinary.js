/* =============================================
   BAROLEANDO · cloudinary.js
   Cloud name: agnmxm4o
   Upload Preset: Baroleando (no firmado - PÚBLICO, es seguro)
   ⚠️  NO agregar API Secret acá ni en ningún archivo
   ============================================= */

const CLOUDINARY_CLOUD = "agnmxm4o";
const CLOUDINARY_PRESET = "Baroleando";
const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD}/image/upload`;

export async function subirImagen(inputId) {
  const file = document.getElementById(inputId).files[0];
  if (!file) return null;

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_PRESET);

  const res  = await fetch(CLOUDINARY_URL, { method: "POST", body: formData });
  const data = await res.json();
  return data.secure_url;
}
