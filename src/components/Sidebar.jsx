import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import useUiStore from '../store/uiStore';

const Sidebar = () => {
  const location = useLocation();
  const { activeModule } = useUiStore();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  const renderMenus = () => {
    switch (activeModule) {
      case 'Mensajería':
        return (
          <>
            <div className="menu-category">Mensajería</div>
            <Link to="/mensajeria" className={`nav-item ${isActive('/mensajeria')}`}>Bandeja de entrada</Link>
            <Link to="/mensajeria/parami" className={`nav-item ${isActive('/mensajeria/parami')}`}>Para: mí</Link>
            <Link to="/mensajeria/por-realizar" className={`nav-item ${isActive('/mensajeria/por-realizar')}`}>Por realizar</Link>
            <Link to="/mensajeria/archivados" className={`nav-item ${isActive('/mensajeria/archivados')}`}>Archivados</Link>

            <div className="menu-category">Organizador</div>
            <Link to="/mensajeria/calendario" className={`nav-item ${isActive('/mensajeria/calendario')}`}>Calendario</Link>
            
            <div className="menu-category">Mis grupos</div>
            <Link to="/mensajeria/grupos" className={`nav-item ${isActive('/mensajeria/grupos')}`}>Unirse a un grupo</Link>
          </>
        );
      case 'Informes':
        return (
          <>
            <div className="menu-category">Tableros</div>
            <Link to="/informes/tablero" className={`nav-item ${isActive('/informes/tablero')}`}>Mi Tablero</Link>

            <div className="menu-category">Reportes Dinámicos</div>
            <Link to="/informes/inteligencia" className={`nav-item ${isActive('/informes/inteligencia')}`}>Inteligencia de Negocio</Link>

            <div className="menu-category">Ventas</div>
            <Link to="/informes/ventas-tienda" className={`nav-item ${isActive('/informes/ventas-tienda')}`}>Ventas por Tienda</Link>
          </>
        );
      case 'Terminal Punto de Venta':
        return (
          <>
            <div className="menu-category">Operaciones diarias</div>
            <Link to="/tpv/sesion" className={`nav-item ${isActive('/tpv/sesion')}`}>Su sesión</Link>
            <Link to="/pos" className={`nav-item ${isActive('/pos')}`}>Pedidos (TPV)</Link>
          </>
        );
      case 'Contabilidad':
        return (
          <>
            <div className="menu-category">Clientes</div>
            <Link to="/contabilidad/facturas-cliente" className={`nav-item ${isActive('/contabilidad/facturas-cliente')}`}>Facturas de cliente</Link>
            <Link to="/facturas" className={`nav-item ${isActive('/facturas')}`}>Documentos SRI</Link>
          </>
        );
      case 'Almacén':
        return (
          <>
            <div className="menu-category">Operaciones</div>
            <Link to="/almacen/operaciones" className={`nav-item ${isActive('/almacen/operaciones')}`}>Todas las operaciones</Link>

            <div className="menu-category">Productos</div>
            <Link to="/productos" className={`nav-item ${isActive('/productos')}`}>Productos Catálogo</Link>
          </>
        );
      default:
        return (
          <div style={{padding: '1rem', color: '#888', fontSize: '13px'}}>
            Módulo {activeModule} en desarrollo...
          </div>
        );
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span style={{color: '#fff', fontSize: '20px', fontStyle: 'italic'}}>Your Company Logo</span>
      </div>
      <nav>
        {renderMenus()}
      </nav>
    </aside>
  );
};

export default Sidebar;