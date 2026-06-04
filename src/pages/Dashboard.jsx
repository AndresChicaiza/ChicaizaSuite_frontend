import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboardKpis } from '../api/hooks/useDashboardKpis';
import { Loader2 } from 'lucide-react';

const Dashboard = () => {
  const { data: kpis, isLoading, isError } = useDashboardKpis();

  const data = [
    { name: '01', ventas: 12000 }, { name: '05', ventas: 19000 },
    { name: '10', ventas: 15000 }, { name: '15', ventas: 24560 },
    { name: '20', ventas: 18000 }, { name: '25', ventas: 22000 },
    { name: '30', ventas: 17000 }
  ];

  return (
    <div>
      <h1 style={{marginBottom: '5px'}}>¡Bienvenida, Administradora! 👋</h1>
      <p style={{color: 'var(--text-secondary)', marginBottom: '20px'}}>Aquí tienes un resumen general de tu centro comercial de moda.</p>
      
      <div className="dashboard-grid">
        <div className="glass-card">
          <h3 style={{color: 'var(--text-secondary)'}}>Ingresos Totales</h3>
          <div className="dashboard-bignumber">
            {isLoading ? <Loader2 className="animate-spin text-purple-600" size={24} /> : isError ? 'Error' : `$ ${kpis?.ingresosTotales?.toLocaleString('en-US', {minimumFractionDigits: 2}) || '0.00'}`}
          </div>
          <div className="dashboard-trend trend-up">↑ 18.6% vs mes anterior</div>
        </div>
        <div className="glass-card">
          <h3 style={{color: 'var(--text-secondary)'}}>Facturas Emitidas</h3>
          <div className="dashboard-bignumber">
            {isLoading ? <Loader2 className="animate-spin text-purple-600" size={24} /> : isError ? 'Error' : kpis?.totalFacturas || 0}
          </div>
          <div className="dashboard-trend trend-up">↑ 12.4% vs mes anterior</div>
        </div>
        <div className="glass-card">
          <h3 style={{color: 'var(--text-secondary)'}}>Productos</h3>
          <div className="dashboard-bignumber">
            {isLoading ? <Loader2 className="animate-spin text-purple-600" size={24} /> : isError ? 'Error' : kpis?.totalProductos || 0}
          </div>
          <div className="dashboard-trend trend-up">↑ 8.7% vs mes anterior</div>
        </div>
        <div className="glass-card">
          <h3 style={{color: 'var(--text-secondary)'}}>Clientes</h3>
          <div className="dashboard-bignumber">
             {isLoading ? <Loader2 className="animate-spin text-purple-600" size={24} /> : isError ? 'Error' : kpis?.totalClientes || 0}
          </div>
          <div className="dashboard-trend trend-up">↑ 15.3% vs mes anterior</div>
        </div>
      </div>
      
      <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginTop: '1.5rem'}}>
        <div className="glass-card" style={{minHeight: '350px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem'}}>
            <h2>Ventas por período</h2>
            <select style={{padding: '5px 10px', borderRadius: '4px', border: '1px solid var(--border)'}}><option>Este mes</option></select>
          </div>
          <div style={{width: '100%', height: '250px'}}>
            <ResponsiveContainer>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'var(--text-tertiary)'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'var(--text-tertiary)'}} tickFormatter={(value) => `${value/1000}k`} />
                <Tooltip cursor={{stroke: 'var(--primary)', strokeWidth: 1, strokeDasharray: '3 3'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)'}} />
                <Area type="monotone" dataKey="ventas" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorVentas)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass-card" style={{minHeight: '350px', display: 'flex', flexDirection: 'column'}}>
          <h2>Colección destacada</h2>
          <div style={{background: 'linear-gradient(135deg, var(--primary), var(--secondary))', height: '150px', borderRadius: 'var(--radius-sm)', margin: '15px 0'}}></div>
          <h3>Verano 2026</h3>
          <p style={{color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '15px'}}>Descubre nuestra nueva colección.</p>
          <button className="btn-primary" style={{width: '100%'}}>Explorar colección</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
