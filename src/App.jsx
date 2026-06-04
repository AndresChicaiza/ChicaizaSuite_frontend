import React from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// Componentes Core
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import TopNavbar from './components/TopNavbar';

// Páginas
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Mensajeria from './pages/Mensajeria';
import MiTablero from './pages/MiTablero';
import POS from './pages/POS';
import Productos from './pages/Productos';
import Facturas from './pages/Facturas';
import Etiquetas from './pages/Etiquetas';
import Reportes from './pages/Reportes';
import Configuracion from './pages/Configuracion';
import Clientes from './pages/Clientes';
import Cartera from './pages/Cartera';
import Inventario from './pages/Inventario';

// Nuevas Páginas Odoo
import SuSesion from './pages/SuSesion';
import FacturasCliente from './pages/FacturasCliente';
import VentasPorTienda from './pages/VentasPorTienda';
import TodasLasOperaciones from './pages/TodasLasOperaciones';
import Compras from './pages/Compras';
import './index.css';

const queryClient = new QueryClient();

// Layout envolvente para las rutas autenticadas (Navbar y Sidebar)
const MainLayout = () => (
  <div className="layout">
    <TopNavbar />
    <div className="layout-body">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  </div>
);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/login" element={<Login />} />

        {/* Rutas Protegidas */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/mensajeria" element={<Mensajeria />} />
            <Route path="/informes/tablero" element={<MiTablero />} />
            <Route path="/pos" element={<POS />} />
            
            {/* Nuevas Rutas Estilo Odoo */}
            <Route path="/tpv/sesion" element={<SuSesion />} />
            <Route path="/contabilidad/facturas-cliente" element={<FacturasCliente />} />
            <Route path="/informes/ventas-tienda" element={<VentasPorTienda />} />
            <Route path="/almacen/operaciones" element={<TodasLasOperaciones />} />
            
            <Route path="/productos" element={<Productos />} />
            <Route path="/facturas" element={<Facturas />} />
            <Route path="/etiquetas" element={<Etiquetas />} />
            <Route path="/reportes" element={<Reportes />} />
            <Route path="/configuracion" element={<Configuracion />} />
            <Route path="/clientes" element={<Clientes />} />
            <Route path="/cartera" element={<Cartera />} />
            <Route path="/inventario" element={<Inventario />} />
            <Route path="/compras" element={<Compras />} />
            <Route path="*" element={<div className="glass-card m-4"><h1>Página no encontrada</h1></div>} />
          </Route>
        </Route>
      </Routes>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;