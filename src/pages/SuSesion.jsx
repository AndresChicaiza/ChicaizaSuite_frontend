import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function SuSesion() {
  return (
    <div className="flex flex-col h-full bg-white text-gray-800 p-4">
      <div className="mb-6 flex items-center">
        <h2 className="text-xl font-normal mr-4">Seleccione su TPV</h2>
      </div>

      <div className="flex items-center gap-2 mb-6 text-sm">
        <span className="font-medium text-gray-600">Terminal Punto de Venta</span>
        <select className="bg-purple-100 text-purple-800 border-none rounded outline-none py-1 px-2 text-sm cursor-pointer font-medium">
          <option>EDCA SAN LUIS S C1</option>
        </select>
        <ExternalLink size={16} className="text-gray-500 cursor-pointer hover:text-gray-700" />
      </div>

      <div className="flex gap-2 mb-8 relative">
        <button className="bg-red-700 hover:bg-red-800 text-white px-4 py-1.5 rounded shadow-sm transition-colors text-sm font-medium relative">
          Reanudar sesión
        </button>
        <button className="bg-[#f0f0f0] border border-gray-300 hover:bg-gray-200 text-gray-700 px-4 py-1.5 rounded transition-colors text-sm">
          Cerrar sesión
        </button>
        
        {/* Flecha decorativa estilo Odoo apuntando a Reanudar */}
        <div className="absolute top-10 left-8 text-purple-400 opacity-60">
          <svg width="40" height="50" viewBox="0 0 40 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 45 C 5 30, 10 10, 20 2" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none"/>
            <path d="M10 8 L 20 2 L 25 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
        </div>
      </div>

      <div className="ml-16 mt-4 max-w-2xl text-gray-600 text-[15px] space-y-3 leading-relaxed">
        <p>Pulse para continuar la sesión</p>
        
        <p>
          La sesión <span className="font-medium">POS/2026/06/01/10579 (CONCHA PERUGACHI BRANDON OMAR)</span> es "<span className="font-bold">In Progress</span>".
        </p>
        
        <p>
          Puede continuar vendiendo desde el interfaz de pantalla táctil presionando "Comenzar la venta" o cerrar la sesión de caja.
        </p>
      </div>
    </div>
  );
}
