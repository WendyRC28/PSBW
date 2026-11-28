import { materialesIniciales } from "../data/materiales.js";

// Ejercicio 1: 1) function declarada
export function describirMaterial(material) {
  return `${material.nombre} (${material.ubicacion})`;
}

// Ejercicio 1: 2) flecha con retorno implícito
export const estaDisponible = (material) => !material.reservado;

// Ejercicio 1: 3) flecha con bloque y return
export const normalizarTexto = (texto) => {
  const resultado = texto.trim().toLowerCase();
  return resultado;
};

// Ejercicio 3: validación
export const validarMaterial = (datos, materiales) => {
  const { nombre, descripcion, categoria, ubicacion } = datos;
  if (nombre.trim() === "" || descripcion.trim() === "" || categoria.trim() === "" || ubicacion.trim() === "") {
    return "Todos los campos son obligatorios y no pueden contener solo espacios.";
  }
  const duplicado = materiales.some(
    (m) => normalizarTexto(m.nombre) === normalizarTexto(nombre) &&
           normalizarTexto(m.ubicacion) === normalizarTexto(ubicacion)
  );
  if (duplicado) {
    return `Ya existe "${nombre.trim()}" en "${ubicacion.trim()}".`;
  }
  return "";
};

export const crearId = () => `mat-${Date.now()}`;

// Ejercicio 8: persistencia
export const CLAVE_STORAGE = "segunda-vida-materiales";

export const obtenerMaterialesIniciales = () =>
  materialesIniciales.map((material) => ({ ...material, reservado: false }));

export const cargarMateriales = () => {
  const guardado = localStorage.getItem(CLAVE_STORAGE);
  if (guardado === null) return obtenerMaterialesIniciales();
  try {
    const datos = JSON.parse(guardado);
    return Array.isArray(datos) ? datos : obtenerMaterialesIniciales();
  } catch {
    return obtenerMaterialesIniciales();
  }
};