import React, { useState } from 'react';

const Etiquetas = () => {
  const [form, setForm] = useState({
    nombreProducto: '', talla: '', color: '', codigoBarras: '', precio: '',
    ipImpresora: '192.168.1.100', puerto: 9100,
  });
  const [zplPreview, setZplPreview] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePreview = () => {
    const zpl = [
      '^XA',
      `^FO20,20^A0N,25,25^FD${form.nombreProducto}^FS`,
      `^FO20,50^A0N,20,20^FDTalla: ${form.talla} | Color: ${form.color}^FS`,
      `^FO250,20^A0N,30,30^FD$${parseFloat(form.precio || 0).toFixed(2)}^FS`,
      `^FO20,80^BCN,60,Y,N,N^FD${form.codigoBarras}^FS`,
      '^XZ',
    ].join('\n');
    setZplPreview(zpl);
  };

  const inputStyle = {
    width: '100%', padding: '10px 14px', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)', fontSize: '14px', outline: 'none',
    transition: 'border-color 0.2s',
  };

  const labelStyle = { fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px', display: 'block' };

  return (
    <div>
      <h1 style={{marginBottom: '4px'}}>Etiquetas Zebra</h1>
      <p style={{color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '1.5rem'}}>Genera e imprime etiquetas ZPL directamente a tu impresora Zebra conectada por red IP.</p>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
        <div className="glass-card">
          <h2 style={{marginBottom: '1.5rem'}}>Datos del producto</h2>
          <div style={{display: 'grid', gap: '1rem'}}>
            <div><label style={labelStyle}>Nombre del Producto</label><input name="nombreProducto" value={form.nombreProducto} onChange={handleChange} style={inputStyle} placeholder="Ej: Camiseta Oversize" /></div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
              <div><label style={labelStyle}>Talla</label><input name="talla" value={form.talla} onChange={handleChange} style={inputStyle} placeholder="S, M, L, XL" /></div>
              <div><label style={labelStyle}>Color</label><input name="color" value={form.color} onChange={handleChange} style={inputStyle} placeholder="Negro, Blanco" /></div>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
              <div><label style={labelStyle}>Código de barras</label><input name="codigoBarras" value={form.codigoBarras} onChange={handleChange} style={inputStyle} placeholder="7891234567890" /></div>
              <div><label style={labelStyle}>Precio</label><input name="precio" value={form.precio} onChange={handleChange} style={inputStyle} placeholder="24.99" type="number" step="0.01" /></div>
            </div>

            <hr style={{border: 'none', borderTop: '1px solid var(--border)', margin: '8px 0'}} />
            <h3 style={{fontSize: '14px'}}>Configuración de Impresora</h3>
            <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem'}}>
              <div><label style={labelStyle}>IP de la impresora</label><input name="ipImpresora" value={form.ipImpresora} onChange={handleChange} style={inputStyle} /></div>
              <div><label style={labelStyle}>Puerto</label><input name="puerto" value={form.puerto} onChange={handleChange} style={inputStyle} type="number" /></div>
            </div>

            <div style={{display: 'flex', gap: '1rem', marginTop: '8px'}}>
              <button className="btn-primary" onClick={handlePreview} style={{flex: 1}}>Previsualizar ZPL</button>
              <button className="btn-primary" style={{flex: 1, background: 'linear-gradient(135deg, #10b981, #059669)'}}>Imprimir Etiqueta</button>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <h2 style={{marginBottom: '1rem'}}>Vista previa ZPL</h2>
          <pre style={{
            background: '#1e1b4b', color: '#a5b4fc', padding: '1.5rem',
            borderRadius: 'var(--radius-sm)', fontSize: '13px', lineHeight: '1.8',
            overflow: 'auto', minHeight: '300px', fontFamily: 'monospace',
          }}>
            {zplPreview || '// Completa los campos y presiona "Previsualizar ZPL" para ver el código de la etiqueta.'}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default Etiquetas;
