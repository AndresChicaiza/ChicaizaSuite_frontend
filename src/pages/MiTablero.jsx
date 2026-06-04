import React from 'react';
import { BarChart2 } from 'lucide-react';

export default function MiTablero() {
  return (
    <div className="tablero-container h-full flex flex-col">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Mi Tablero</h2>
      
      <div className="glass-card flex-1 flex items-center justify-center relative overflow-hidden" style={{ minHeight: '600px' }}>
        
        {/* Gráfico difuminado de fondo */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <BarChart2 size={400} className="text-gray-400" />
        </div>
        
        <div className="z-10 max-w-lg text-center bg-white/80 dark:bg-gray-800/80 p-8 rounded-xl backdrop-blur-md border border-gray-200 dark:border-gray-700 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            Tu tablero personal está vacío.
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Para añadir su primer informe al tablero, vaya a cualquier menú, cambie a vista lista o gráfico y pulse <em>'Añadir al tablero'</em> en las opciones de búsqueda extendidas.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            Puede filtrar y agrupar datos usando las opciones de búsqueda antes de insertarlo en el tablero.
          </p>
        </div>
        
      </div>
    </div>
  );
}
