import React from 'react';

const Compras = () => {
  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem'}}>
        <div>
          <h1 style={{marginBottom: '4px'}}>Gestión de Compras</h1>
          <p style={{color: 'var(--text-secondary)', fontSize: '14px'}}>Ingreso de mercadería desde proveedores.</p>
        </div>
        <button className="btn-primary">+ Registrar Compra</button>
      </div>

      <div className="glass-card">
        <h2 style={{marginBottom: '1rem'}}>Historial de Compras</h2>
        <p style={{fontSize: '13px', color: 'var(--text-tertiary)'}}>No hay compras registradas. Registra una compra para alimentar el inventario.</p>
      </div>
    </div>
  );
};

export default Compras;
