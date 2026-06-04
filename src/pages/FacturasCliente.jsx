import React from 'react';
import { useFacturas } from '../api/hooks/useFacturas';
import { Loader2 } from 'lucide-react';

export default function FacturasCliente() {
  const { data: facturas, isLoading, isError } = useFacturas();

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900 overflow-hidden">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex justify-between items-center">
        <h2 className="text-xl font-normal text-gray-800 dark:text-white">Facturas de cliente</h2>
        <div className="text-xs text-gray-500">
          <span className="text-blue-600 cursor-pointer">PDF</span> | <span className="text-blue-600 cursor-pointer">Excel</span> 1-80 de 50967
        </div>
      </div>
      
      <div className="px-4 py-2 flex gap-2 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <button className="bg-red-700 hover:bg-red-800 text-white px-3 py-1 rounded text-sm shadow-sm transition-colors">
          Crear
        </button>
        <button className="bg-transparent hover:bg-gray-50 text-gray-600 px-3 py-1 rounded text-sm transition-colors">
          o Importar
        </button>
      </div>

      <div className="flex-1 overflow-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-gray-100 dark:bg-gray-800 border-b-2 border-gray-300 dark:border-gray-600 text-gray-700">
            <tr>
              <th className="p-2 w-8 border-r border-gray-200 text-center"><input type="checkbox" /></th>
              <th className="p-2 font-bold border-r border-gray-200">Cliente</th>
              <th className="p-2 font-bold border-r border-gray-200">Fecha factura</th>
              <th className="p-2 font-bold border-r border-gray-200">Nº Interno</th>
              <th className="p-2 font-bold border-r border-gray-200">Responsable</th>
              <th className="p-2 font-bold border-r border-gray-200">Factura Modificada</th>
              <th className="p-2 font-bold border-r border-gray-200">Fecha de Factura Relacionada</th>
              <th className="p-2 font-bold border-r border-gray-200">No. Documento Origen Manual</th>
              <th className="p-2 font-bold border-r border-gray-200">Fecha Documento Origen Manual</th>
              <th className="p-2 font-bold border-r border-gray-200">Fecha vencimiento</th>
              <th className="p-2 font-bold border-r border-gray-200">Nº de factura del proveedor</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan="11" className="py-12 text-center">
                  <Loader2 className="animate-spin mx-auto text-purple-600 mb-2" size={32} />
                  <span className="text-gray-500 text-sm">Cargando facturas...</span>
                </td>
              </tr>
            ) : isError ? (
              <tr>
                <td colSpan="11" className="py-10 text-center text-red-500">Error al conectar con la base de datos.</td>
              </tr>
            ) : facturas?.length === 0 ? (
              <tr>
                <td colSpan="11" className="py-10 text-center text-gray-500">No hay facturas registradas en la base de datos.</td>
              </tr>
            ) : facturas?.map((fac, idx) => (
              <tr key={fac.id} className={`${idx % 2 === 0 ? 'bg-white' : 'bg-[#f9f9f9]'} border-b border-gray-200 hover:bg-gray-100 cursor-pointer text-gray-600`}>
                <td className="p-2 text-center border-r border-gray-200"><input type="checkbox" /></td>
                <td className="p-2 border-r border-gray-200">{fac.cliente?.razonSocial || 'Consumidor Final'}</td>
                <td className="p-2 border-r border-gray-200">{new Date(fac.fechaEmision).toLocaleDateString()}</td>
                <td className="p-2 border-r border-gray-200">{fac.numeroComprobante || 'N/A'}</td>
                <td className="p-2 border-r border-gray-200">ADMINISTRADOR</td>
                <td className="p-2 border-r border-gray-200"></td>
                <td className="p-2 border-r border-gray-200"></td>
                <td className="p-2 border-r border-gray-200"></td>
                <td className="p-2 border-r border-gray-200"></td>
                <td className="p-2 border-r border-gray-200">{new Date(fac.fechaEmision).toLocaleDateString()}</td>
                <td className="p-2 border-r border-gray-200"></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
