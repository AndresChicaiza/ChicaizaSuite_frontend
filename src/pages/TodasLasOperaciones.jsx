import React from 'react';
import { Search } from 'lucide-react';

// Componente para los medidores SVG estilo Odoo
const Gauge = ({ label, value }) => {
  const radius = 40;
  const circumference = radius * Math.PI; // Solo un semicírculo
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center flex-1">
      <div className="text-[11px] font-bold text-gray-700 mb-1">{label}</div>
      <div className="relative w-[100px] h-[55px] overflow-hidden">
        {/* Fondo del medidor */}
        <svg viewBox="0 0 100 50" className="w-full absolute top-0 left-0">
          <path
            d="M 10 45 A 40 40 0 0 1 90 45"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </svg>
        {/* Valor del medidor */}
        <svg viewBox="0 0 100 50" className="w-full absolute top-0 left-0">
          <path
            d="M 10 45 A 40 40 0 0 1 90 45"
            fill="none"
            stroke="#3b82f6" // Azul (puede cambiar a verde/rojo según Odoo)
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <div className="absolute bottom-1 w-full text-center font-bold text-sm text-gray-800">
          {value}
        </div>
      </div>
      <div className="flex justify-between w-full px-2 text-[9px] text-gray-500 mt-1">
        <span>0</span>
        <span>100</span>
      </div>
    </div>
  );
};

export default function TodasLasOperaciones() {
  const operations = [
    {
      id: 1,
      title: 'EDCA: Recepciones',
      prepared: 0,
      linkText: 'Todas las operaciones',
      barcode: true,
      gauges: [
        { label: 'Retraso (%)', value: 0 },
        { label: 'Entregas parciales (%)', value: 0 }
      ],
      footerText: ['0 Retrasado', '0 Entregas parciales']
    },
    {
      id: 2,
      title: 'EDCA: Transferencias internas',
      prepared: 0,
      linkText: 'Todas las operaciones',
      barcode: true,
      hasRedBlocks: true,
      gauges: [
        { label: 'Retraso (%)', value: 0 },
        { label: 'Entregas parciales (%)', value: 0 }
      ],
      footerText: ['0 Retrasado', '0 Entregas parciales']
    },
    {
      id: 3,
      title: 'EDCA: Órdenes de entrega',
      prepared: 0,
      linkText: 'Todas las operaciones',
      barcode: true,
      gauges: [
        { label: 'Retraso (%)', value: 0 },
        { label: 'Entregas parciales (%)', value: 0 }
      ],
      footerText: ['0 Retrasado', '0 Entregas parciales']
    },
    {
      id: 4,
      title: 'EDCA: TPV EDCA SAN LUIS S',
      prepared: 0,
      linkText: 'Todas las operaciones',
      barcode: true,
      gauges: [
        { label: 'Retraso (%)', value: 0 },
        { label: 'Entregas parciales (%)', value: 0 }
      ],
      footerText: ['0 Retrasado', '0 Entregas parciales']
    }
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
        <h2 className="text-xl font-bold text-gray-800">Todas las operaciones</h2>
        <div className="flex items-center bg-white rounded-full border border-gray-300 px-3 py-1 shadow-sm">
          <Search size={14} className="text-gray-400 mr-2" />
          <input type="text" className="bg-transparent text-sm outline-none w-48" />
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 bg-[#f9f9f9]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {operations.map((op) => (
            <div key={op.id} className="bg-[#e6ffe6] border border-[#a3e4a3] rounded-sm p-3 shadow-sm hover:shadow-md transition-shadow relative">
              
              <div className="text-center font-semibold text-sm text-[#2d662d] mb-3">
                {op.title}
              </div>
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-gray-600 text-sm mb-1">{op.prepared} Preparado</div>
                  <div className="text-[#3b82f6] text-xs hover:underline cursor-pointer">{op.linkText}</div>
                </div>
                <div className="flex flex-col items-end">
                  {/* Decorative Barcode */}
                  <div className="h-6 w-20 flex space-x-1 mb-1 opacity-40">
                    <div className="w-1 bg-black h-full"></div>
                    <div className="w-2 bg-black h-full"></div>
                    <div className="w-1 bg-black h-full"></div>
                    <div className="w-0.5 bg-black h-full"></div>
                    <div className="w-1 bg-black h-full"></div>
                    <div className="w-2 bg-black h-full"></div>
                    <div className="w-1 bg-black h-full"></div>
                  </div>
                  {/* Blocks indicator */}
                  <div className="flex space-x-0.5">
                    {[...Array(10)].map((_, i) => (
                       <div key={i} className={`w-1.5 h-2 ${op.hasRedBlocks && i > 3 ? 'bg-red-500' : 'bg-green-600'}`}></div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between gap-2 border-t border-[#a3e4a3]/50 pt-3">
                {op.gauges.map((g, i) => (
                  <Gauge key={i} label={g.label} value={g.value} />
                ))}
              </div>
              
              <div className="flex justify-between text-[11px] text-gray-500 mt-2 px-6">
                {op.footerText.map((txt, i) => (
                  <span key={i}>{txt}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
