import React from "react";

export interface ReceiptItem {
  name: string;
  qty: number;
  price: number;
}

export interface ReceiptData {
  id: string;
  date: string;
  time: string;
  items: ReceiptItem[];
  subTotal: number;
  discount: number;
  grandTotal: number;
  paymentMethod: string;
}

export const ThermalReceipt: React.FC<{ data: ReceiptData | null, preview?: boolean }> = ({ data, preview = false }) => {
  if (!data) return null;

  return (
    <div id={preview ? "thermal-receipt-preview" : "thermal-receipt"} className={`font-mono text-black bg-white p-4 text-xs leading-tight mx-auto ${preview ? 'w-full max-w-[80mm] border shadow-lg' : 'w-[80mm]'}`}>
      <div className="text-center mb-4 border-b border-black pb-4 border-dashed">
        <h1 className="text-xl font-bold uppercase mb-1">Sindbad Daska</h1>
        <p>Amusement Park & Playland</p>
        <p>123 Main Street, Daska, PK</p>
        <p>Phone: +92 300 1234567</p>
      </div>

      <div className="mb-4">
        <div className="flex justify-between">
          <span>Receipt No:</span>
          <span className="font-bold">{data.id}</span>
        </div>
        <div className="flex justify-between">
          <span>Date:</span>
          <span>{data.date}</span>
        </div>
        <div className="flex justify-between">
          <span>Time:</span>
          <span>{data.time}</span>
        </div>
        <div className="flex justify-between">
          <span>Method:</span>
          <span className="uppercase">{data.paymentMethod}</span>
        </div>
      </div>

      <div className="border-t border-black border-dashed pt-2 mb-2">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-black border-dashed">
              <th className="py-1">Item</th>
              <th className="py-1 text-center">Qty</th>
              <th className="py-1 text-right">Amt</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((item, idx) => (
              <tr key={idx}>
                <td className="py-1 pr-2">{item.name}</td>
                <td className="py-1 text-center">{item.qty}</td>
                <td className="py-1 text-right">{item.price * item.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-black border-dashed pt-2 mb-4">
        <div className="flex justify-between mb-1">
          <span>Subtotal:</span>
          <span>Rs. {data.subTotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between mb-1">
          <span>Discount:</span>
          <span>Rs. {data.discount.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-base font-bold mt-2 pt-2 border-t border-black border-solid">
          <span>GRAND TOTAL:</span>
          <span>Rs. {data.grandTotal.toLocaleString()}</span>
        </div>
      </div>

      <div className="text-center mt-6 text-[10px]">
        <p className="font-bold uppercase mb-1">*** Thank you! ***</p>
        <p>Please keep this receipt</p>
        <p>for your records.</p>
        <p className="mt-4">Software by HamidTech Ventures</p>
      </div>
    </div>
  );
};
