import React, { useState } from 'react';
import { User, MessageSquare } from 'lucide-react';

export default function Mensajeria() {
  const [messages] = useState([
    { id: 1, invoice: '007009000003517', time: 'hace un día' },
    { id: 2, invoice: '007009000003490', time: 'hace 5 días' },
    { id: 3, invoice: '007009000003427', time: 'sábado, 23 de mayo de 2026 15:39:29' },
    { id: 4, invoice: '007009000003421', time: 'sábado, 23 de mayo de 2026 13:37:26' },
    { id: 5, invoice: '007009000003417', time: 'sábado, 23 de mayo de 2026 11:57:15' },
    { id: 6, invoice: '007009000003415', time: 'sábado, 23 de mayo de 2026 09:21:00' },
  ]);

  return (
    <div className="mensajeria-container">
      <div className="mensajeria-header">
        <h2>Bandeja de entrada</h2>
        <div className="search-bar">
          <input type="text" placeholder="Buscar..." />
        </div>
      </div>
      
      <div className="mensajeria-layout">
        <div className="mensajeria-main glass-card">
          <div className="message-input-box">
            <input type="text" placeholder="Compartir con mis seguidores..." />
          </div>
          
          <div className="messages-list">
            {messages.map((msg) => (
              <div key={msg.id} className="message-item">
                <div className="message-avatar">
                  <User className="text-white" size={24} />
                </div>
                <div className="message-content">
                  <div className="message-title">Factura {msg.invoice}</div>
                  <div className="message-subtitle">Invoice creado</div>
                  <div className="message-meta">[EKED] EKED documento actualizado • {msg.time} • <span>Me gusta</span></div>
                </div>
                <div className="message-actions">
                  ⭐ ↩️ ✔️
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mensajeria-sidebar">
          <div className="glass-card mb-4" style={{ backgroundColor: '#f3f4f6', color: '#333' }}>
            <h3 className="text-sm font-bold mb-3 text-gray-700">Grupos sugeridos</h3>
            <div className="suggested-item">
              <div className="group-icon bg-red-500 rounded"><MessageSquare color="white" size={20} /></div>
              <div className="suggested-info">
                <span>Whole Company</span>
                <button className="btn-secondary-small">Unirse al grupo</button>
              </div>
            </div>
          </div>
          
          <div className="glass-card" style={{ backgroundColor: '#f3f4f6', color: '#333' }}>
            <h3 className="text-sm font-bold mb-3 text-gray-700">Empleados sugeridos</h3>
            <div className="suggested-item">
              <div className="employee-avatar">👨‍💼</div>
              <div className="suggested-info">
                <span>Administrator</span>
                <button className="btn-secondary-small">Seguir</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
