/** RFC 4180 text. Every cell is quoted so commas and line breaks survive. */
export function toCsv(rows: readonly (readonly unknown[])[]) {
  return rows.map(row => row.map(cell => '"' + String(cell ?? "").replaceAll('"', '""') + '"').join(",")).join("\r\n");
}
