import React from 'react';

const Inventario = () => {
  return (
    <div>
      <h1 style={{marginBottom: '4px'}}>Inventario y Kardex</h1>
      <p style={{color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '1.5rem'}}>Trazabilidad de movimientos y bodegas.</p>

      <div className="glass-card">
        <h2 style={{marginBottom: '1rem'}}>Movimientos Recientes</h2>
        <p style={{fontSize: '13px', color: 'var(--text-tertiary)'}}>Base de datos inicializada en cero. Registra compras o ventas para ver el Kardex.</p>
      </div>
    </div>
  );
};

export default Inventario;
