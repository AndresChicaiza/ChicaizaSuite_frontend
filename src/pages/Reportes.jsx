import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];

const Reportes = () => {
  const ventasPorCategoria = [
    { categoria: 'Ropa', total: 45200 },
    { categoria: 'Calzado', total: 32100 },
    { categoria: 'Accesorios', total: 18700 },
    { categoria: 'Deportivo', total: 12500 },
    { categoria: 'Infantil', total: 9800 },
  ];

  const ventasPorLocal = [
    { name: 'Local Centro', value: 35 },
    { name: 'Local Norte', value: 25 },
    { name: 'Local Sur', value: 20 },
    { name: 'Online', value: 20 },
  ];

  return (
    <div>
      <h1 style={{marginBottom: '4px'}}>Reportes</h1>
      <p style={{color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '1.5rem'}}>Analítica avanzada de ventas, inventario y rendimiento por local.</p>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
        <div className="glass-card" style={{minHeight: '380px'}}>
          <h2 style={{marginBottom: '1.5rem'}}>Ventas por categoría</h2>
          <div style={{width: '100%', height: '300px'}}>
            <ResponsiveContainer>
              <BarChart data={ventasPorCategoria}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="categoria" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'var(--text-tertiary)'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'var(--text-tertiary)'}} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="total" radius={[8, 8, 0, 0]}>
                  {ventasPorCategoria.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card" style={{minHeight: '380px'}}>
          <h2 style={{marginBottom: '1.5rem'}}>Distribución por local</h2>
          <div style={{width: '100%', height: '250px'}}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={ventasPorLocal} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value">
                  {ventasPorLocal.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center'}}>
            {ventasPorLocal.map((entry, index) => (
              <div key={entry.name} style={{display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px'}}>
                <span style={{width: '10px', height: '10px', borderRadius: '50%', background: COLORS[index]}}></span>
                {entry.name} ({entry.value}%)
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reportes;
