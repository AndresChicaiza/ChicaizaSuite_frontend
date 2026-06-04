import React from 'react';
import { Download, RefreshCw, LayoutGrid, BarChart2, Star, Filter, Columns } from 'lucide-react';

export default function VentasPorTienda() {
  const data = [
    { level: 0, title: 'Total', qty: 32, subTotal: 2020.60, tax: 303.11, total: 2323.71, isBold: true },
    { level: 1, title: 'EDCA/EDCA SAN LUIS S', qty: 32, subTotal: 2020.60, tax: 303.11, total: 2323.71, isBold: true },
    { level: 2, title: 'BAZARAN PAREDES SANTIAGO OSWALDO', qty: 18, subTotal: 795.94, tax: 119.39, total: 915.33, isBold: true },
    { level: 3, title: 'ACCESORIOS', qty: 5, subTotal: 151.73, tax: 22.77, total: 174.50, isBold: true },
    { level: 4, title: '[70845377] 9FORTY AF - BOSREDCO (0)', qty: 1, subTotal: 45.13, tax: 6.77, total: 51.90, isBold: false },
    { level: 4, title: '[VN000C32BLK] SLIPPED WALLET (0)', qty: 1, subTotal: 21.65, tax: 3.25, total: 24.90, isBold: false },
    { level: 4, title: '[VN000H4XY28] OLD SKOOL CHECK BACKPACK (0)', qty: 1, subTotal: 46.87, tax: 7.03, total: 53.90, isBold: false },
    { level: 4, title: '[VN000T0EBLK] WELTON SUNGLASSES (0)', qty: 1, subTotal: 20.78, tax: 3.12, total: 23.90, isBold: false },
    { level: 4, title: '[VN000T0EBA5] SPICOLI SUNGLASSES (0)', qty: 1, subTotal: 17.30, tax: 2.60, total: 19.90, isBold: false },
    { level: 3, title: 'CALZADO', qty: 3, subTotal: 317.54, tax: 47.62, total: 365.16, isBold: true },
    { level: 4, title: '[3MF10071043] CDE - CLOUD 6 (7,5)', qty: 1, subTotal: 151.62, tax: 22.74, total: 174.36, isBold: false },
    { level: 4, title: '[A17787C] CTAS LIFT HI (6,5)', qty: 1, subTotal: 92.09, tax: 13.81, total: 105.90, isBold: false },
    { level: 4, title: '[M9160C] CTAS HI (8)', qty: 1, subTotal: 73.83, tax: 11.07, total: 84.90, isBold: false },
    { level: 3, title: 'ROPA', qty: 8, subTotal: 324.07, tax: 48.60, total: 372.67, isBold: true },
    { level: 4, title: '[145525-BLK] PIGEON MAG SS T-SHIRT (L)', qty: 1, subTotal: 24.28, tax: 3.64, total: 27.92, isBold: false },
    { level: 4, title: '[44155621-NAT] WAVE DOT LS T-SHIRT (M)', qty: 1, subTotal: 30.37, tax: 4.56, total: 34.93, isBold: false },
  ];

  return (
    <div className="flex flex-col h-full bg-white text-gray-800 text-sm overflow-hidden">
      
      {/* Header Breadcrumb y Buscador */}
      <div className="flex justify-between items-center px-4 py-3 border-b border-gray-200">
        <div className="text-[#6b21a8] text-lg font-normal">
          Nuevo <span className="text-gray-400">/</span> Ventas por ... <span className="text-gray-400">/</span> <span className="font-bold text-gray-800">Ventas por Tienda</span>
        </div>
        <div className="flex items-center bg-gray-100 rounded-full border border-gray-300 px-3 py-1 text-xs">
          <Star size={12} className="text-purple-600 mr-1" />
          <span className="text-purple-800 bg-purple-200 px-1 rounded mr-2">REPO ASESORES x</span>
        </div>
      </div>

      {/* Botonera y Filtros */}
      <div className="flex flex-col border-b border-gray-200">
        <div className="flex items-start px-4 py-3 gap-6 bg-gray-50">
           <div className="flex flex-col gap-2">
             <div className="flex items-center gap-2 cursor-pointer text-purple-700 font-medium">
               <Star size={14} /> Favoritos
             </div>
             <div className="flex items-center gap-2 cursor-pointer text-gray-600">
               <Filter size={14} /> Filtros
             </div>
             <div className="flex items-center gap-2 cursor-pointer text-gray-600">
               <Columns size={14} /> Agrupar por
             </div>
           </div>
           
           <div className="flex-1 flex flex-col gap-2 text-[13px] text-gray-600">
             <div className="flex gap-4">
               <span className="bg-purple-500 text-white px-2 py-0.5 rounded-full text-[11px]">REPO ASESORES</span>
               <span className="cursor-pointer hover:text-purple-600">REPO GENERAL</span>
             </div>
             <div className="flex gap-4">
               <span className="cursor-pointer hover:text-purple-600">Facturado</span>
               <span className="cursor-pointer hover:text-purple-600">No facturado</span>
               <span className="cursor-pointer hover:text-purple-600">Año</span>
               <span className="cursor-pointer hover:text-purple-600">Mis ventas</span>
             </div>
             <div className="flex gap-3 flex-wrap text-gray-500">
               <span>Tienda</span> <span>Session</span> <span>Caja</span> <span>Comercial</span> <span>Categoria de producto</span> <span>Producto</span> <span>Marca</span>
             </div>
           </div>
        </div>

        {/* Action Toolbar */}
        <div className="flex items-center px-4 py-2 gap-1 border-t border-gray-200 bg-white">
          <button className="p-1.5 border border-gray-300 bg-gray-100 text-gray-600 hover:bg-gray-200 rounded"><LayoutGrid size={16} /></button>
          <button className="p-1.5 border border-gray-300 bg-white text-gray-600 hover:bg-gray-100 rounded"><BarChart2 size={16} /></button>
          <div className="w-px h-6 bg-gray-300 mx-2"></div>
          <button className="p-1.5 border border-gray-300 bg-white text-gray-600 hover:bg-gray-100 rounded"><RefreshCw size={16} /></button>
          <button className="p-1.5 border border-gray-300 bg-white text-gray-600 hover:bg-gray-100 rounded"><Download size={16} /></button>
          <div className="w-px h-6 bg-gray-300 mx-2"></div>
          <button className="px-3 py-1 border border-gray-300 bg-white text-gray-600 hover:bg-gray-100 rounded text-xs flex items-center">Medidas ▾</button>
        </div>
      </div>

      {/* Tabla Agrupada */}
      <div className="flex-1 overflow-auto bg-white">
        <table className="w-full text-right border-collapse text-[13px]">
          <thead className="bg-[#f0f0f0] border-b-2 border-gray-300 text-gray-700">
            <tr>
              <th className="p-2 border-r border-gray-300 text-left w-1/2 font-normal">
                <div className="mb-2">Total</div>
                <div className="flex items-center gap-1 font-bold text-[11px]"><span className="bg-gray-800 text-white w-3 h-3 flex justify-center items-center rounded-sm text-[8px]">+</span> mayo 2026</div>
              </th>
              <th className="p-2 border-r border-gray-300 font-normal align-bottom">Cantidad del producto</th>
              <th className="p-2 border-r border-gray-300 font-normal align-bottom">SubTotal</th>
              <th className="p-2 border-r border-gray-300 font-normal align-bottom">Impuestos</th>
              <th className="p-2 border-gray-300 font-normal align-bottom">Precio total</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx} className={`border-b border-gray-200 hover:bg-gray-50 ${row.isBold ? 'font-bold' : 'text-gray-600'}`}>
                <td className="p-2 border-r border-gray-200 text-left" style={{ paddingLeft: `${row.level * 20 + 8}px` }}>
                  {row.title}
                </td>
                <td className="p-2 border-r border-gray-200">{row.qty}</td>
                <td className="p-2 border-r border-gray-200">{row.subTotal.toFixed(2)}</td>
                <td className="p-2 border-r border-gray-200">{row.tax.toFixed(2)}</td>
                <td className="p-2 border-gray-200">{row.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
