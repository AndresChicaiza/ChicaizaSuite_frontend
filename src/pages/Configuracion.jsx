import React from 'react';

const Configuracion = () => {
  const inputStyle = {
    width: '100%', padding: '10px 14px', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)', fontSize: '14px', outline: 'none',
  };
  const labelStyle = { fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px', display: 'block' };

  return (
    <div>
      <h1 style={{marginBottom: '4px'}}>Configuración</h1>
      <p style={{color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '1.5rem'}}>Administra los datos del emisor SRI, impresoras y conexiones.</p>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
        <div className="glass-card">
          <h2 style={{marginBottom: '1.5rem'}}>Datos del Emisor (SRI Ecuador)</h2>
          <div style={{display: 'grid', gap: '1rem'}}>
            <div><label style={labelStyle}>RUC</label><input style={inputStyle} placeholder="0000000000001" /></div>
            <div><label style={labelStyle}>Razón Social</label><input style={inputStyle} placeholder="ChicaizaSuite Moda S.A." /></div>
            <div><label style={labelStyle}>Dirección Matriz</label><input style={inputStyle} placeholder="Av. Principal, Quito" /></div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
              <div><label style={labelStyle}>Ambiente SRI</label>
                <select style={inputStyle}>
                  <option value="1">1 - Pruebas</option>
                  <option value="2">2 - Producción</option>
                </select>
              </div>
              <div><label style={labelStyle}>Tipo de Emisión</label>
                <select style={inputStyle}>
                  <option value="1">1 - Normal</option>
                </select>
              </div>
            </div>
            <div><label style={labelStyle}>Archivo de Firma (.p12)</label><input type="file" accept=".p12" style={inputStyle} /></div>
            <button className="btn-primary" style={{marginTop: '8px'}}>Guardar configuración SRI</button>
          </div>
        </div>

        <div className="glass-card">
          <h2 style={{marginBottom: '1.5rem'}}>Impresoras Zebra (Red IP)</h2>
          <div style={{display: 'grid', gap: '1rem'}}>
            <div className="glass-card" style={{padding: '14px', background: 'var(--bg-main)'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div>
                  <strong style={{fontSize: '14px'}}>Zebra ZD421</strong>
                  <p style={{fontSize: '12px', color: 'var(--text-secondary)'}}>192.168.1.100 : 9100</p>
                </div>
                <span style={{padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: 'rgba(16,185,129,0.1)', color: 'var(--success)'}}>Conectada</span>
              </div>
            </div>
            <div className="glass-card" style={{padding: '14px', background: 'var(--bg-main)'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div>
                  <strong style={{fontSize: '14px'}}>Zebra GK420t</strong>
                  <p style={{fontSize: '12px', color: 'var(--text-secondary)'}}>192.168.1.101 : 9100</p>
                </div>
                <span style={{padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: 'rgba(239,68,68,0.1)', color: 'var(--danger)'}}>Desconectada</span>
              </div>
            </div>
            <button className="btn-primary" style={{background: 'linear-gradient(135deg, #10b981, #059669)'}}>+ Agregar impresora</button>
          </div>

          <h2 style={{marginTop: '2rem', marginBottom: '1rem'}}>API de IA (Groq)</h2>
          <div style={{display: 'grid', gap: '1rem'}}>
            <div><label style={labelStyle}>Groq API Key</label><input type="password" style={inputStyle} placeholder="gsk_..." /></div>
            <button className="btn-primary">Guardar API Key</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Configuracion;
