import React, { useState } from 'react';
import { useProductos } from '../api/hooks/useProductos';
import { Loader2, ShoppingCart, Trash2, CreditCard, Banknote, Building, X } from 'lucide-react';

const POS = () => {
  const { data: productos, isLoading } = useProductos();
  const [carrito, setCarrito] = useState([]);
  const [showModalPago, setShowModalPago] = useState(false);

  const agregarAlCarrito = (producto) => {
    setCarrito(prev => {
      const existe = prev.find(item => item.id === producto.id);
      if (existe) {
        return prev.map(item => item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item);
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const eliminarDelCarrito = (id) => {
    setCarrito(prev => prev.filter(item => item.id !== id));
  };

  const total = carrito.reduce((sum, item) => sum + (item.precioVenta * item.cantidad), 0);
  const totalImpuestos = carrito.reduce((sum, item) => sum + (item.precioVenta * item.cantidad * 0.15), 0); // Asumiendo 15% IVA desglosado
  const granTotal = total + totalImpuestos;

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 120px)', gap: '20px', marginTop: '-10px' }}>
      
      {/* Catálogo de Productos (Lado Izquierdo) */}
      <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <h2 style={{ marginBottom: '15px' }}>Catálogo</h2>
        <div style={{ flex: 1, overflowY: 'auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '15px', paddingRight: '10px' }}>
          {isLoading ? (
            <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
               <Loader2 className="animate-spin text-primary" size={40} />
            </div>
          ) : (
            (productos || []).map(p => (
              <div key={p.id} onClick={() => agregarAlCarrito(p)} style={{
                background: 'var(--bg-main)', borderRadius: 'var(--radius-md)', padding: '15px',
                cursor: 'pointer', transition: 'transform 0.1s, box-shadow 0.2s', border: '1px solid var(--border)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'
              }} onMouseDown={e => e.currentTarget.style.transform = 'scale(0.95)'} onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}>
                <div style={{ width: '80px', height: '80px', background: 'rgba(124, 58, 237, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px', fontSize: '24px' }}>
                  👕
                </div>
                <h4 style={{ fontSize: '14px', marginBottom: '5px' }}>{p.nombre}</h4>
                <p style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '16px' }}>$ {p.precioVenta.toFixed(2)}</p>
                <p style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '5px' }}>Stock: {p.stockGeneral}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Ticket / Carrito (Lado Derecho) */}
      <div className="glass-card" style={{ width: '380px', display: 'flex', flexDirection: 'column', padding: 0 }}>
        <div style={{ padding: '20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(0,0,0,0.02)' }}>
          <ShoppingCart size={20} className="text-primary" />
          <h2 style={{ margin: 0, fontSize: '18px' }}>Ticket de Venta</h2>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '10px' }}>
          {carrito.length === 0 ? (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: 'var(--text-tertiary)' }}>
              <ShoppingCart size={48} style={{ opacity: 0.2, marginBottom: '10px' }} />
              <p>El carrito está vacío</p>
            </div>
          ) : (
            carrito.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <h4 style={{ fontSize: '14px', margin: '0 0 4px 0' }}>{item.nombre}</h4>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0 }}>{item.cantidad} x ${item.precioVenta.toFixed(2)}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span style={{ fontWeight: '600' }}>${(item.cantidad * item.precioVenta).toFixed(2)}</span>
                  <button onClick={() => eliminarDelCarrito(item.id)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', padding: '5px' }}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Resumen y Pagos */}
        <div style={{ padding: '20px', background: 'var(--bg-main)', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: 'var(--text-secondary)' }}>
            <span>Subtotal</span>
            <span>$ {total.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', color: 'var(--text-secondary)' }}>
            <span>IVA (15%)</span>
            <span>$ {totalImpuestos.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '24px', fontWeight: 'bold', color: 'var(--primary)' }}>
            <span>Total</span>
            <span>$ {granTotal.toFixed(2)}</span>
          </div>
          
          <button 
            className="btn-primary" 
            style={{ width: '100%', padding: '15px', fontSize: '16px', fontWeight: 'bold' }}
            disabled={carrito.length === 0}
            onClick={() => setShowModalPago(true)}
          >
            Cobrar $ {granTotal.toFixed(2)}
          </button>
        </div>
      </div>

      {/* Modal de Pago */}
      {showModalPago && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div className="glass-card" style={{ width: '500px', padding: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2>Método de Pago</h2>
              <button onClick={() => setShowModalPago(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={24} /></button>
            </div>
            
            <h1 style={{ textAlign: 'center', fontSize: '48px', color: 'var(--primary)', marginBottom: '30px' }}>$ {granTotal.toFixed(2)}</h1>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginBottom: '30px' }}>
              <button style={{ padding: '20px', borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--bg-main)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', cursor: 'pointer', transition: '0.2s' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                <Banknote size={32} className="text-success" />
                <span style={{ fontWeight: '600' }}>Efectivo</span>
              </button>
              <button style={{ padding: '20px', borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--bg-main)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', cursor: 'pointer', transition: '0.2s' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                <CreditCard size={32} className="text-primary" />
                <span style={{ fontWeight: '600' }}>Tarjeta</span>
              </button>
              <button style={{ padding: '20px', borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--bg-main)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', cursor: 'pointer', transition: '0.2s' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                <Building size={32} className="text-secondary" />
                <span style={{ fontWeight: '600' }}>Transferencia</span>
              </button>
            </div>

            <button className="btn-primary" style={{ width: '100%', padding: '15px' }} onClick={() => {
              alert('Venta procesada con éxito!');
              setCarrito([]);
              setShowModalPago(false);
            }}>
              Confirmar Pago
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default POS;
