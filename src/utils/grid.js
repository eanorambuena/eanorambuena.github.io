// En una grilla de dos columnas, centra la última ficha cuando el total es impar.
// 0.75rem es la mitad del espacio entre columnas (gap-6).
export const centrarUltimaImpar = (indice, total) =>
  total % 2 === 1 && indice === total - 1
    ? 'md:col-span-2 md:justify-self-center md:w-[calc(50%-0.75rem)]'
    : ''
