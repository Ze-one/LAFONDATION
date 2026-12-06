export function getRegistrationDetails(adminNote: string | null | undefined) {
  const country = adminNote?.match(/(?:^|,\s*)Country:\s*([^,]+)/i)?.[1]?.trim() ?? null;
  const postalCode = adminNote?.match(/(?:^|,\s*)Postal code:\s*(.+)$/i)?.[1]?.trim() ?? null;

  return { country, postalCode };
}
