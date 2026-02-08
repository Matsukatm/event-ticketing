import React, { useState } from 'react';
import { AdminLayout } from '../layouts/AdminLayout';

export const AdminCheckInPage: React.FC = () => {
  const [qrCode, setQrCode] = useState('');
  const [isScanning, setIsScanning] = useState(true);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  const handleQRCodeDetected = (qr: string) => {
    setQrCode(qr);
    // In production, this would call the ticket validation API
    if (qr.length > 10) {
      setMessageType('success');
      setMessage(`Ticket ${qr.substring(0, 8)}... checked in successfully`);
      setTimeout(() => {
        setQrCode('');
        setMessage('');
        setIsScanning(true);
      }, 2000);
    }
  };

  React.useEffect(() => {
    if (canvasRef.current && qrCode) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#f3f4f6';
        ctx.fillRect(0, 0, 200, 200);
        ctx.fillStyle = '#1f2937';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('QR Code', 100, 90);
        ctx.font = '12px Arial';
        ctx.fillText(qrCode.substring(0, 16), 100, 120);
      }
    }
  }, [qrCode]);

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Check-In</h1>

        {message && (
          <div
            className={`p-4 rounded mb-6 ${
              messageType === 'success'
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {message}
          </div>
        )}

        <div className="bg-white rounded-lg shadow p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-4">Scan QR Code</h2>
            <div className="bg-gray-100 p-8 rounded text-center">
              {isScanning && qrCode && (
                <div>
                  <canvas
                    ref={canvasRef}
                    width={200}
                    height={200}
                    className="mx-auto border border-gray-300"
                  />
                  <p className="mt-4 text-sm text-gray-600">
                    Last scanned: {qrCode.substring(0, 16)}...
                  </p>
                </div>
              )}
              {!qrCode && (
                <p className="text-gray-600 py-12">
                  Point your camera at the QR code to scan a ticket
                </p>
              )}
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="font-semibold mb-3">Manual Entry</h3>
            <input
              type="text"
              placeholder="Paste QR code value here"
              value={qrCode}
              onChange={(e) => {
                setQrCode(e.target.value);
                if (e.target.value.length > 10) {
                  handleQRCodeDetected(e.target.value);
                }
              }}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded">
            <h3 className="font-semibold text-blue-900 mb-2">Checked-In Count</h3>
            <p className="text-2xl font-bold text-blue-600">0</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
