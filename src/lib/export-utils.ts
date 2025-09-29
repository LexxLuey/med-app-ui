import { ValidationClaim } from '@/types/api';

export function exportToCSV(data: ValidationClaim[], filename: string) {
  if (!data || data.length === 0) {
    throw new Error('No data to export');
  }

  // Define the columns to export
  const columns = [
    { key: 'claim_id', header: 'Claim ID' },
    { key: 'status', header: 'Status' },
    { key: 'error_type', header: 'Error Type' },
    { key: 'error_explanation', header: 'Error Explanation' },
    { key: 'recommended_action', header: 'Recommended Action' },
    { key: 'paid_amount_aed', header: 'Amount (AED)' },
    { key: 'service_date', header: 'Service Date' },
    { key: 'encounter_type', header: 'Encounter Type' },
  ];

  // Create CSV header
  const header = columns.map(col => `"${col.header}"`).join(',');

  // Create CSV rows
  const rows = data.map(row =>
    columns.map(col => {
      const value = row[col.key as keyof ValidationClaim];
      // Handle null/undefined values and escape quotes
      const safeValue = value === null || value === undefined ? '' : String(value);
      return `"${safeValue.replace(/"/g, '""')}"`;
    }).join(',')
  );

  // Combine header and rows
  const csvContent = [header, ...rows].join('\n');

  // Create and download file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportToJSON(data: ValidationClaim[], filename: string) {
  if (!data || data.length === 0) {
    throw new Error('No data to export');
  }

  const jsonContent = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.json`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
