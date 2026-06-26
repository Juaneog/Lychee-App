import React, { useState } from 'react';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import QRCode from 'qrcode';
import { Translation } from '../localization/en';

interface CertificateGeneratorProps {
  open: boolean;
  onClose: () => void;
  t: Translation;
  primaryFile?: File | null;
  token?: string | null;
  defaultValues?: Partial<Record<'artistName'|'artworkTitle'|'year'|'medium'|'dimensions'|'provenance', string>>;
}

export const CertificateGenerator: React.FC<CertificateGeneratorProps> = ({ open, onClose, t, primaryFile, token, defaultValues = {} }) => {
  // Note: primaryFile will be provided by App when available
  const [artistName, setArtistName] = useState(defaultValues.artistName ?? '');
  const [artworkTitle, setArtworkTitle] = useState(defaultValues.artworkTitle ?? '');
  const [year, setYear] = useState(defaultValues.year ?? '');
  const [medium, setMedium] = useState(defaultValues.medium ?? '');
  const [dimensions, setDimensions] = useState(defaultValues.dimensions ?? '');
  const [provenance, setProvenance] = useState(defaultValues.provenance ?? '');
  const [generating, setGenerating] = useState(false);
  const [serial, setSerial] = useState<string>('');

  const createSerial = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `COA-${y}${m}${d}-${rand}`;
  };

  if (!open) return null;

  const generatePdf = async () => {
    setGenerating(true);
    try {
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([595, 842]); // A4 portrait in points

      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const titleFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

      const { width, height } = page.getSize();

      // issue date and serial
      const issueDate = new Date().toLocaleDateString();
      const certSerial = serial || createSerial();
      setSerial(certSerial);

      // Try to embed app logo from /logo.png (if present)
      try {
        const resp = await fetch('/logo.png');
        if (resp.ok) {
          const logoBytes = await resp.arrayBuffer();
          try {
            const logoImage = await pdfDoc.embedPng(logoBytes);
            const logoW = 60;
            const logoH = (logoImage.height / logoImage.width) * logoW;
            page.drawImage(logoImage, { x: 50, y: height - 70, width: logoW, height: logoH });
          } catch (e) {
            // if not png, try jpg
            try {
              const logoImage = await pdfDoc.embedJpg(logoBytes);
              const logoW = 60;
              const logoH = (logoImage.height / logoImage.width) * logoW;
              page.drawImage(logoImage, { x: 50, y: height - 70, width: logoW, height: logoH });
            } catch (_) {
              // ignore
            }
          }
        }
      } catch (err) {
        // ignore if logo not available
      }

      page.drawText(t.certificate.title, {
        x: 50,
        y: height - 80,
        size: 20,
        font: titleFont,
        color: rgb(0.07,0.33,0.7)
      });

      page.drawText(`Fecha: ${issueDate}`, { x: width - 220, y: height - 70, size: 10, font: font, color: rgb(0.75,0.75,0.75) });
      page.drawText(`Serial: ${certSerial}`, { x: width - 220, y: height - 86, size: 10, font: font, color: rgb(0.75,0.75,0.75) });

  const left = 50;
  let cursor = height - 120;
      const lineHeight = 16;

      const writeLine = (label: string, value: string) => {
        page.drawText(label + ':', { x: left, y: cursor, size: 11, font: font, color: rgb(0.8,0.8,0.8) });
        page.drawText(value || '-', { x: left + 140, y: cursor, size: 11, font: font, color: rgb(0.95,0.95,0.95) });
        cursor -= lineHeight;
      };

      // If there's a primary image, embed it and reserve space on the right
      if (primaryFile && primaryFile.type.startsWith('image/')) {
        try {
          const imgBytes = await primaryFile.arrayBuffer();
          let embedded: any;
          if (primaryFile.type.includes('png')) {
            embedded = await pdfDoc.embedPng(imgBytes);
          } else {
            embedded = await pdfDoc.embedJpg(imgBytes);
          }
          const imgWidth = embedded.width;
          const imgHeight = embedded.height;
          const maxW = 220;
          const maxH = 220;
          const scale = Math.min(maxW / imgWidth, maxH / imgHeight, 1);
          const drawW = imgWidth * scale;
          const drawH = imgHeight * scale;
          const imgX = width - drawW - 50;
          const imgY = height - drawH - 120 + 40;
          page.drawImage(embedded, { x: imgX, y: imgY, width: drawW, height: drawH });
        } catch (err) {
          console.warn('Failed to embed primary image into PDF', err);
        }
      }

      writeLine(t.certificate.fields.artistName, artistName);
      writeLine(t.certificate.fields.artworkTitle, artworkTitle);
      writeLine(t.certificate.fields.year, year);
      writeLine(t.certificate.fields.medium, medium);
      writeLine(t.certificate.fields.dimensions, dimensions);

      cursor -= lineHeight / 2;
      page.drawText('Notes:', { x: left, y: cursor, size: 11, font: font, color: rgb(0.8,0.8,0.8) });
      cursor -= lineHeight;

      const note = provenance || t.certificate.defaultNote;
      const wrapped = wrapText(note, 70);
      wrapped.forEach(line => {
        page.drawText(line, { x: left, y: cursor, size: 11, font: font, color: rgb(0.95,0.95,0.95) });
        cursor -= lineHeight;
      });

      // Signature placeholder
      page.drawText('______________________________', { x: left, y: 120, size: 12, font: font, color: rgb(0.95,0.95,0.95) });
      page.drawText('Signature / Fecha', { x: left, y: 100, size: 10, font: font, color: rgb(0.75,0.75,0.75) });

      // Generate a verification URL and embed QR code near signature
      try {
        const origin = typeof window !== 'undefined' ? window.location.origin : 'https://example.com';
        const verifyUrl = `${origin}/verify?serial=${encodeURIComponent(certSerial)}`;
        const qrDataUrl = await QRCode.toDataURL(verifyUrl, { margin: 0, width: 150 });
        // convert dataURL to bytes
        const base64 = qrDataUrl.split(',')[1];
        const binary = atob(base64);
        const arr = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i);
        const qrImage = await pdfDoc.embedPng(arr);
        const qrSize = 84;
        page.drawImage(qrImage, { x: width - qrSize - 50, y: 80, width: qrSize, height: qrSize });
        page.drawText('Verificar COA', { x: width - qrSize - 50, y: 70, size: 8, font: font, color: rgb(0.8,0.8,0.8) });
      } catch (err) {
        // ignore QR errors
        console.warn('QR generation failed', err);
      }


      const pdfBytes = await pdfDoc.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      const safeTitle = (artworkTitle || 'certificate').replace(/[^a-z0-9\-\_ ]/gi, '_');
      a.download = `COA_${safeTitle}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      // Send metadata to backend to register this COA
      try {
        const payload = {
          serial: certSerial,
          artistName,
          artworkTitle,
          year,
          medium,
          dimensions,
          provenance,
          issueDate
        };
        // assuming backend runs on same origin or proxy /api
        const headers: any = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;
        await fetch('/api/coa', {
          method: 'POST',
          headers,
          body: JSON.stringify(payload)
        });
      } catch (err) {
        console.warn('Failed to register COA on server', err);
      }

    } catch (err) {
      console.error('PDF generation failed', err);
    } finally {
      setGenerating(false);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-gray-900 rounded-lg p-6 w-full max-w-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white">{t.certificate.title}</h3>
          <button onClick={onClose} className="text-gray-400">×</button>
        </div>

        <div className="space-y-3 text-sm text-gray-200">
          <div>
            <label className="block text-gray-300">{t.certificate.fields.artistName}</label>
            <input value={artistName} onChange={e => setArtistName(e.target.value)} className="w-full mt-1 p-2 bg-gray-800 rounded text-gray-100" />
          </div>
          <div>
            <label className="block text-gray-300">{t.certificate.fields.artworkTitle}</label>
            <input value={artworkTitle} onChange={e => setArtworkTitle(e.target.value)} className="w-full mt-1 p-2 bg-gray-800 rounded text-gray-100" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-gray-300">{t.certificate.fields.year}</label>
              <input value={year} onChange={e => setYear(e.target.value)} className="w-full mt-1 p-2 bg-gray-800 rounded text-gray-100" />
            </div>
            <div>
              <label className="block text-gray-300">{t.certificate.fields.medium}</label>
              <input value={medium} onChange={e => setMedium(e.target.value)} className="w-full mt-1 p-2 bg-gray-800 rounded text-gray-100" />
            </div>
            <div>
              <label className="block text-gray-300">{t.certificate.fields.dimensions}</label>
              <input value={dimensions} onChange={e => setDimensions(e.target.value)} className="w-full mt-1 p-2 bg-gray-800 rounded text-gray-100" />
            </div>
          </div>

          <div>
            <label className="block text-gray-300">{t.certificate.fields.provenance}</label>
            <textarea value={provenance} onChange={e => setProvenance(e.target.value)} className="w-full mt-1 p-2 bg-gray-800 rounded text-gray-100" rows={3} />
          </div>
        </div>

        <div className="mt-4 flex justify-end space-x-3">
          <button onClick={onClose} className="px-4 py-2 bg-gray-700 text-gray-200 rounded">Cancelar</button>
          <button onClick={generatePdf} disabled={generating} className="px-4 py-2 bg-blue-600 text-white rounded">{generating ? 'Generando...' : 'Descargar PDF'}</button>
        </div>
      </div>
    </div>
  );
};

function wrapText(text: string, maxChars: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > maxChars) {
      if (cur) lines.push(cur.trim());
      cur = w;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  }
  if (cur) lines.push(cur.trim());
  return lines;
}
