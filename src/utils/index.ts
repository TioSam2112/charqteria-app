export function formatNumber(value: string): string {
  // Elimina caracteres que no sean dígitos
  const digits = value.replace(/\D/g, '');
  if (digits === "") return "";
  // Inserta puntos cada tres dígitos
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}