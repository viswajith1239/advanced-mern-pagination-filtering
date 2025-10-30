import Papa from 'papaparse';

export function exportToCsv(arr: Record<string, any>[], filename = 'export.csv') {
  if (!arr || !arr.length) {
    alert('No data to export');
    return;
  }
  const csv = Papa.unparse(arr);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
