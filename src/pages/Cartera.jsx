import React, { useState, useEffect } from 'react';
import apiClient from '../api/apiClient';

const Cartera = () => {
  const [cxc, setCxc] = useState([]);
  const [cxp, setCxp] = useState([]);

  useEffect(() => {
    apiClient.get('/cartera/cxc').then(res => setCxc(res.data)).catch(console.error);
    apiClient.get('/cartera/cxp').then(res => setCxp(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <h1 style={{marginBottom: '4px'}}>Cartera (CXC / CXP)</h1>
      <p style={{color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '1.5rem'}}>Monitoreo de deudas por cobrar y obligaciones por pagar.</p>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
        <div className="glass-card">
          <h2 style={{color: 'var(--success)', marginBottom: '1rem'}}>Cuentas por Cobrar</h2>
          {cxc.length === 0 ? <p style={{fontSize: '13px', color: 'var(--text-tertiary)'}}>No hay cuentas por cobrar pendientes.</p> : (
            cxc.map(item => (
              <div key={item.id} style={{padding: '10px', borderBottom: '1px solid var(--border)'}}>
                <strong>{item.cliente?.razonSocial}</strong>
                <p style={{fontSize: '12px', margin: '4px 0'}}>{item.concepto}</p>
                <div style={{display: 'flex', justifyContent: 'space-between'}}>
                  <span style={{color: 'var(--text-secondary)'}}>Vence: {new Date(item.fechaVencimiento).toLocaleDateString()}</span>
                  <strong style={{color: 'var(--success)'}}>${item.saldoPendiente}</strong>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="glass-card">
          <h2 style={{color: 'var(--danger)', marginBottom: '1rem'}}>Cuentas por Pagar</h2>
          {cxp.length === 0 ? <p style={{fontSize: '13px', color: 'var(--text-tertiary)'}}>No hay cuentas por pagar pendientes.</p> : (
            cxp.map(item => (
              <div key={item.id} style={{padding: '10px', borderBottom: '1px solid var(--border)'}}>
                <strong>{item.proveedor?.razonSocial}</strong>
                <p style={{fontSize: '12px', margin: '4px 0'}}>{item.concepto}</p>
                <div style={{display: 'flex', justifyContent: 'space-between'}}>
                  <span style={{color: 'var(--text-secondary)'}}>Vence: {new Date(item.fechaVencimiento).toLocaleDateString()}</span>
                  <strong style={{color: 'var(--danger)'}}>${item.saldoPendiente}</strong>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Cartera;
