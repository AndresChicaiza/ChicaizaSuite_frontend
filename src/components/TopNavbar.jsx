import React from 'react';
import useUiStore from '../store/uiStore';

const TopNavbar = () => {
  const { activeModule, setActiveModule } = useUiStore();

  const modules = [
    'Mensajería',
    'Ventas',
    'Terminal Punto de Venta',
    'Contabilidad',
    'Almacén',
    'Recursos humanos',
    'Flota',
    'Informes'
  ];

  return (
    <div className="top-navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <img src="/logo.png" alt="ChicaizaSuite Logo" style={{ height: '40px', objectFit: 'contain' }} />
        <div className="nav-modules">
          {modules.map((mod) => (
            <button
              key={mod}
              className={`nav-module-btn ${activeModule === mod ? 'active' : ''}`}
              onClick={() => setActiveModule(mod)}
            >
              {mod}
            </button>
          ))}
        </div>
      </div>
      <div className="nav-user">
        <span className="user-icon">👤</span>
        <span className="user-name">Usuario...</span>
      </div>
    </div>
  );
};

export default TopNavbar;
