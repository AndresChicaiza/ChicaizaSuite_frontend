import React from 'react';
import { User, Loader2 } from 'lucide-react';
import { useClientes } from '../api/hooks/useClientes';

export default function Clientes() {
  const { data: clientes, isLoading, isError } = useClientes();

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-xl font-normal text-gray-800">Clientes</h2>
        <div className="flex bg-gray-100 rounded-full border border-gray-300 overflow-hidden">
           <div className="px-3 py-1 bg-white text-xs border-r border-gray-300 flex items-center">
             <span className="text-purple-700 bg-purple-100 px-1 rounded mr-1">Clientes x</span>
           </div>
           <input type="text" className="bg-transparent text-sm px-2 py-1 outline-none w-48" />
        </div>
      </div>
      
      <div className="px-4 py-2 flex justify-between bg-white border-b border-gray-200">
        <button className="bg-red-700 hover:bg-red-800 text-white px-3 py-1 rounded text-sm shadow-sm transition-colors">
          Crear
        </button>
        <div className="flex gap-1">
          <button className="p-1 border border-gray-300 bg-gray-200 text-gray-600 rounded">⬛</button>
          <button className="p-1 border border-gray-300 bg-white text-gray-600 rounded">📄</button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 bg-[#f9f9f9]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {isLoading ? (
            <div className="col-span-full flex flex-col items-center justify-center py-12">
              <Loader2 className="animate-spin text-purple-600 mb-2" size={32} />
              <span className="text-gray-500 text-sm">Cargando clientes...</span>
            </div>
          ) : isError ? (
            <div className="col-span-full text-center text-red-500 py-10">Error al conectar con la base de datos.</div>
          ) : clientes?.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 py-10">No hay clientes registrados en la base de datos.</div>
          ) : clientes?.map((cliente) => (
            <div key={cliente.id} className="bg-white border border-gray-200 shadow-sm flex p-3 rounded-sm hover:shadow-md cursor-pointer transition-shadow">
              <div className="w-16 h-16 mr-3 flex-shrink-0 flex items-center justify-center bg-gray-100 border border-gray-200">
                {cliente.hasAvatar ? (
                  <User size={40} className="text-gray-400" />
                ) : (
                  <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                     <span className="text-gray-500 text-xs text-center leading-tight">🏢</span>
                  </div>
                )}
              </div>
              <div className="flex flex-col justify-center overflow-hidden">
                <span className="text-[13px] text-gray-800 font-medium truncate leading-tight mb-1">
                  [{cliente.identificacion || cliente.id}] {cliente.razonSocial || cliente.nombre}
                </span>
                <span className="text-[11px] text-gray-500 truncate leading-tight">
                  {cliente.direccion || cliente.ciudad || 'Ecuador'}
                </span>
                <span className="text-[11px] text-gray-500 truncate leading-tight">
                  {cliente.correo || cliente.email || 'N/A'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
