import { PredictionResponse } from '../services/api';

export function downloadCSVReport(report: PredictionResponse, timestamp?: string) {
  const headers = [
    'Report ID',
    'Timestamp',
    'Region',
    'Coordinates',
    'Patch ID',
    'Threshold',
    'Deforested Pixels',
    'Total Pixels',
    'Forest Loss (Hectares)',
    'Forest Loss (%)',
    'Severity',
    'Model Mode',
  ];

  const row = [
    report.report_id,
    timestamp || new Date().toISOString(),
    `"${report.region}"`,
    `"${report.coordinates}"`,
    report.patch_id,
    report.threshold,
    report.deforested_pixels,
    report.total_pixels,
    report.forest_loss_hectares,
    report.forest_loss_percent,
    report.severity,
    report.model_mode,
  ];

  const csvContent = [headers.join(','), row.join(',')].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `TERRA_AI_${report.report_id}_${report.patch_id}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadPDFReport(report: PredictionResponse, timestamp?: string) {
  const printWindow = window.open('', '_blank', 'width=900,height=700');
  if (!printWindow) return;

  const dateStr = timestamp ? new Date(timestamp).toLocaleString() : new Date().toLocaleString();

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>TERRA / AI Report - ${report.report_id}</title>
        <style>
          body { font-family: system-ui, -apple-system, sans-serif; color: #111827; padding: 32px; max-width: 850px; margin: 0 auto; }
          .header { border-bottom: 2px solid #183B28; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-end; }
          .brand { font-size: 22px; font-weight: 700; color: #183B28; letter-spacing: 0.05em; }
          .meta { font-size: 12px; color: #6B7280; text-align: right; }
          .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
          .card { border: 1px solid #E5E7EB; border-radius: 6px; padding: 12px; background: #F9FAFB; }
          .card-label { font-size: 11px; text-transform: uppercase; color: #6B7280; margin-bottom: 4px; }
          .card-value { font-size: 18px; font-weight: 700; color: #111827; }
          .images { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 20px; }
          .img-box { border: 1px solid #E5E7EB; border-radius: 6px; padding: 8px; text-align: center; }
          .img-box img { width: 100%; height: auto; border-radius: 4px; }
          .img-title { font-size: 12px; font-weight: 600; margin-top: 6px; color: #374151; }
          .details { margin-top: 24px; font-size: 13px; line-height: 1.6; border-top: 1px solid #E5E7EB; padding-top: 16px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="brand">TERRA / AI — DEFORESTATION REPORT</div>
            <div style="font-size: 13px; color: #4B5563; margin-top: 4px;">Bi-Temporal Sentinel-2 U-Net Analysis</div>
          </div>
          <div class="meta">
            <div><strong>Report ID:</strong> ${report.report_id}</div>
            <div><strong>Generated:</strong> ${dateStr}</div>
          </div>
        </div>

        <div class="grid">
          <div class="card">
            <div class="card-label">Forest Loss</div>
            <div class="card-value">${report.forest_loss_hectares.toFixed(2)} ha</div>
          </div>
          <div class="card">
            <div class="card-label">Loss Percentage</div>
            <div class="card-value">${report.forest_loss_percent.toFixed(2)}%</div>
          </div>
          <div class="card">
            <div class="card-label">Severity Level</div>
            <div class="card-value">${report.severity}</div>
          </div>
          <div class="card">
            <div class="card-label">Deforested Pixels</div>
            <div class="card-value">${report.deforested_pixels.toLocaleString()}</div>
          </div>
        </div>

        <div class="images">
          <div class="img-box">
            <img src="data:image/png;base64,${report.before_image_b64}" alt="Before" />
            <div class="img-title">Before (T1)</div>
          </div>
          <div class="img-box">
            <img src="data:image/png;base64,${report.after_image_b64}" alt="After" />
            <div class="img-title">After (T2)</div>
          </div>
          <div class="img-box">
            <img src="data:image/png;base64,${report.mask_overlay_b64}" alt="U-Net Mask Overlay" />
            <div class="img-title">U-Net Deforestation Overlay</div>
          </div>
        </div>

        <div class="details">
          <strong>Region:</strong> ${report.region} (${report.coordinates})<br />
          <strong>Patch ID:</strong> ${report.patch_id} | <strong>Threshold:</strong> ${report.threshold} | <strong>Model Mode:</strong> ${report.model_mode}<br />
          <strong>Total Pixels Analyzed:</strong> ${report.total_pixels.toLocaleString()}
        </div>

        <script>
          window.onload = () => { setTimeout(() => { window.print(); }, 300); };
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}
