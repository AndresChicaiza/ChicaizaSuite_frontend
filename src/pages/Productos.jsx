import React, { useState } from 'react';
import { useProductos } from '../api/hooks/useProductos';
import { Loader2 } from 'lucide-react';

const Productos = () => {
  const [buscar, setBuscar] = useState('');
  const { data: productos, isLoading, isError } = useProductos();

  const filtered = (productos || []).filter(p =>
    p.nombre.toLowerCase().includes(buscar.toLowerCase()) || p.codigo.toLowerCase().includes(buscar.toLowerCase())
  );

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem'}}>
        <div>
          <h1 style={{marginBottom: '4px'}}>Productos</h1>
          <p style={{color: 'var(--text-secondary)', fontSize: '14px'}}>Gestión del catálogo de moda con variantes de talla y color.</p>
        </div>
        <button className="btn-primary">+ Nuevo Producto</button>
      </div>

      <div className="glass-card" style={{marginBottom: '1.5rem'}}>
        <input
          type="text"
          placeholder="Buscar por nombre o código..."
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
          style={{
            width: '100%', padding: '12px 16px', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)', fontSize: '14px', outline: 'none',
            transition: 'border-color 0.2s',
          }}
        />
      </div>

      <div className="glass-card" style={{padding: 0, overflow: 'hidden'}}>
        <table style={{width: '100%', borderCollapse: 'collapse'}}>
          <thead>
            <tr style={{background: 'var(--bg-main)', textAlign: 'left'}}>
              <th style={{padding: '14px 20px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Código</th>
              <th style={{padding: '14px 20px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Nombre</th>
              <th style={{padding: '14px 20px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Categoría</th>
              <th style={{padding: '14px 20px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Precio</th>
              <th style={{padding: '14px 20px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Stock</th>
              <th style={{padding: '14px 20px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan="6" style={{textAlign: 'center', padding: '40px'}}><Loader2 className="animate-spin" size={32} style={{margin: '0 auto', color: 'var(--primary)'}} /></td></tr>
            ) : isError ? (
              <tr><td colSpan="6" style={{textAlign: 'center', padding: '40px', color: 'var(--danger)'}}>Error al cargar los productos.</td></tr>
            ) : filtered.length === 0 ? (
               <tr><td colSpan="6" style={{textAlign: 'center', padding: '40px', color: 'var(--text-secondary)'}}>No se encontraron productos.</td></tr>
            ) : filtered.map((p) => (
              <tr key={p.id} style={{borderTop: '1px solid var(--border)', cursor: 'pointer', transition: 'background 0.15s'}}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-main)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                <td style={{padding: '14px 20px', fontSize: '14px', fontWeight: 500}}>{p.codigo}</td>
                <td style={{padding: '14px 20px', fontSize: '14px'}}>{p.nombre}</td>
                <td style={{padding: '14px 20px', fontSize: '14px', color: 'var(--text-secondary)'}}>{p.categoria}</td>
                <td style={{padding: '14px 20px', fontSize: '14px', fontWeight: 600}}>$ {p.precioVenta?.toFixed(2) || (0).toFixed(2)}</td>
                <td style={{padding: '14px 20px'}}>
                  <span style={{
                    padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600,
                    background: p.stockGeneral <= 5 ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)',
                    color: p.stockGeneral <= 5 ? 'var(--danger)' : 'var(--success)',
                  }}>{p.stockGeneral} uds</span>
                </td>
                <td style={{padding: '14px 20px'}}>
                  <span style={{
                    padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 500,
                    background: 'rgba(124,58,237,0.1)', color: 'var(--primary)',
                  }}>{p.estado}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Productos;
