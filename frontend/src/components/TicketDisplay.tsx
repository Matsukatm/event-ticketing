import React from 'react';
import type { OrderTicket } from '../types';
import { formatDate } from '../utils/formatters';

interface TicketDisplayProps {
  ticket: OrderTicket;
  eventName: string;
  eventDate: string;
  customerName: string;
}

export const TicketDisplay: React.FC<TicketDisplayProps> = ({
  ticket,
  eventName,
  eventDate,
  customerName,
}) => {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    if (canvasRef.current && ticket.qrCode) {
      // In production, use a QR code library like 'qrcode' to generate
      // import QRCode from 'qrcode';
      // QRCode.toCanvas(canvasRef.current, ticket.qrCode, { width: 200 });
      // For now, display placeholder
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, 200, 200);
        ctx.fillStyle = '#000';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('QR Code', 100, 90);
        ctx.fillText(ticket.qrCode.substring(0, 16), 100, 110);
      }
    }
  }, [ticket.qrCode]);

  const handleDownload = () => {
    if (canvasRef.current) {
      const link = document.createElement('a');
      link.href = canvasRef.current.toDataURL('image/png');
      link.download = `ticket-${ticket.id}.png`;
      link.click();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id={`ticket-${ticket.id}`}
      className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg shadow-lg p-8 max-w-md mx-auto mb-4 printable"
    >
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold">{eventName}</h2>
        <p className="text-blue-100 mt-2">{eventDate}</p>
      </div>

      <div className="bg-white text-gray-900 rounded-lg p-6 mb-6">
        <div className="flex justify-center mb-4">
          <canvas
            ref={canvasRef}
            width={200}
            height={200}
            className="border border-gray-300"
          />
        </div>
        <p className="text-center text-sm font-mono break-all">
          {ticket.qrCode}
        </p>
      </div>

      <div className="space-y-3 mb-6 text-sm">
        <div className="flex justify-between">
          <span>Ticket Type:</span>
          <span className="font-semibold">{ticket.ticketTypeName}</span>
        </div>
        <div className="flex justify-between">
          <span>Holder:</span>
          <span className="font-semibold">{customerName}</span>
        </div>
        <div className="flex justify-between">
          <span>Status:</span>
          <span
            className={`font-semibold ${
              ticket.status === 'VALID' ? 'text-green-400' : 'text-gray-300'
            }`}
          >
            {ticket.status}
          </span>
        </div>
        {ticket.usedAt && (
          <div className="flex justify-between">
            <span>Used at:</span>
            <span>{formatDate(ticket.usedAt)}</span>
          </div>
        )}
      </div>

      <div className="border-t border-blue-400 pt-4 text-xs text-blue-100">
        <p>Keep this ticket safe. Present the QR code at the event entrance.</p>
      </div>

      <div className="flex gap-2 mt-6 no-print">
        <button
          onClick={handleDownload}
          className="flex-1 bg-white text-blue-600 py-2 rounded font-semibold hover:bg-blue-50 transition"
        >
          Download
        </button>
        <button
          onClick={handlePrint}
          className="flex-1 bg-blue-700 text-white py-2 rounded font-semibold hover:bg-blue-900 transition"
        >
          Print
        </button>
      </div>
    </div>
  );
};
