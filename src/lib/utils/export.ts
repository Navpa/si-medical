export interface ExportColumn<T> {
  header: string;
  value: (row: T) => string | number;
}

function triggerDownload(content: string, filename: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

const escapeCsv = (value: string | number) => {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

const escapeXml = (value: string | number) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function exportToCsv<T>(rows: T[], columns: ExportColumn<T>[], filename: string): void {
  const header = columns.map((column) => escapeCsv(column.header)).join(",");
  const body = rows.map((row) => columns.map((c) => escapeCsv(c.value(row))).join(","));
  triggerDownload([header, ...body].join("\n"), `${filename}.csv`, "text/csv;charset=utf-8");
}

/** Excel-compatible SpreadsheetML workbook, generated without dependencies. */
export function exportToExcel<T>(rows: T[], columns: ExportColumn<T>[], filename: string): void {
  const cell = (value: string | number) =>
    `<Cell><Data ss:Type="${typeof value === "number" ? "Number" : "String"}">${escapeXml(value)}</Data></Cell>`;
  const headerRow = `<Row>${columns.map((c) => cell(c.header)).join("")}</Row>`;
  const dataRows = rows
    .map((row) => `<Row>${columns.map((c) => cell(c.value(row))).join("")}</Row>`)
    .join("");
  const xml = `<?xml version="1.0"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="Report"><Table>${headerRow}${dataRows}</Table></Worksheet></Workbook>`;
  triggerDownload(xml, `${filename}.xls`, "application/vnd.ms-excel");
}
