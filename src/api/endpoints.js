import api from './axios'

// ── Auth ─────────────────────────────────────────────────────────────────────
export const authAPI = {
  login: (data) => api.post('/auth/login/', data),
  me: () => api.get('/auth/me/'),
  logout: () => api.post('/auth/logout/'),
  refresh: (data) => api.post('/auth/refresh/', data),
}

// ── Helper CRUD ───────────────────────────────────────────────────────────────
const crud = (path) => ({
  list: (params) => api.get(`/${path}/`, { params }),
  get: (id) => api.get(`/${path}/${id}/`),
  create: (data) => api.post(`/${path}/`, data),
  update: (id, d) => api.put(`/${path}/${id}/`, d),
  patch: (id, d) => api.patch(`/${path}/${id}/`, d),
  delete: (id) => api.delete(`/${path}/${id}/`),
})

// ── Core (Logs y Búsqueda) ───────────────────────────────────────────────────
export const coreAPI = {
  search: (q) => api.get('/core/search/', { params: { q } }),
  logs:   (params) => api.get('/core/logs/', { params }),
  logsResumen: () => api.get('/core/logs/resumen/'),
  chat: (data) => api.post('/core/ia/chat/', data),
  predicciones: () => api.get('/core/ia/predicciones/'),
}

// ── Usuarios y Sedes ──────────────────────────────────────────────────────────
export const usuariosAPI = crud('usuarios')
export const sedesAPI = crud('sedes')

// ── Configuración empresa ─────────────────────────────────────────────────────
export const configuracionAPI = {
  get: () => api.get('/configuracion/'),
  update: (data) => api.patch('/configuracion/', data),
}

// ── Clientes y Proveedores ────────────────────────────────────────────────────
export const clientesAPI = {
  ...crud('clientes'),
  importar: (data) => api.post('/clientes/importar/', data, { headers: { 'Content-Type': 'multipart/form-data' } })
}
export const proveedoresAPI = crud('proveedores')

// ── Productos ─────────────────────────────────────────────────────────────────
export const productosAPI = {
  ...crud('productos'),
  stockBodegas: (id) => api.get(`/productos/${id}/stock-bodegas/`),
  lotes: (id) => api.get(`/productos/${id}/lotes/`),
  importar: (data) => api.post('/productos/importar/', data, { headers: { 'Content-Type': 'multipart/form-data' } })
}

// ── Bodegas ───────────────────────────────────────────────────────────────────
export const bodegasAPI = {
  ...crud('bodegas'),
  stock: (params) => api.get('/bodegas/stock/', { params }),
  transferir: (data) => api.post('/bodegas/transferir/', data),
}

// ── Facturación ───────────────────────────────────────────────────────────────
export const facturasAPI = {
  ...crud('facturas'),

  // Resumen para dashboard
  resumen: () => api.get('/facturas/resumen/'),

  // Cálculo de impuestos sin guardar
  calcularImpuestos: (data) => api.post('/facturas/calcular-impuestos/', data),

  // Emitir / anular / pagar
  emitir: (id) => api.post(`/facturas/${id}/emitir/`),
  anular: (id, motivo) => api.post(`/facturas/${id}/anular/`, { motivo }),
  pagar: (id) => api.post(`/facturas/${id}/pagar/`),

  // DIAN — Facturación Electrónica
  emitirDian: (id) => api.post(`/facturas/${id}/emitir-dian/`),
  estadoDian: (id) => api.get(`/facturas/${id}/estado-dian/`),

  // PDF — respuesta blob
  pdf: (id) => api.get(`/facturas/${id}/pdf/`, { responseType: 'blob' }),

  // Detalles (ítems) de una factura
  getDetalles: (facturaId) => api.get(`/facturas/${facturaId}/detalles/`),
  createDetalle: (facturaId, data) => api.post(`/facturas/${facturaId}/detalles/`, data),
  deleteDetalles: (facturaId) => api.delete(`/facturas/${facturaId}/detalles/`),
  updateDetalle: (id, data) => api.patch(`/facturas/detalles/${id}/`, data),
  deleteDetalle: (id) => api.delete(`/facturas/detalles/${id}/`),
}

// ── Notas crédito ─────────────────────────────────────────────────────────────
export const notasCreditoAPI = crud('notas-credito')

// ── Compras / Órdenes de compra ───────────────────────────────────────────────
export const comprasAPI = {
  ...crud('compras'),
  aprobar: (id) => api.post(`/compras/${id}/aprobar/`),
  rechazar: (id, data) => api.post(`/compras/${id}/rechazar/`, data),
  recibir: (id, data) => api.post(`/compras/${id}/recibir/`, data),
  cancelar: (id) => api.post(`/compras/${id}/cancelar/`),
}

// ── Entregas / Logística ──────────────────────────────────────────────────────
export const entregasAPI = {
  ...crud('entregas'),
  actualizarEstado: (id, data) => api.patch(`/entregas/${id}/estado/`, data),
  recibirTraslado: (id) => api.post(`/entregas/${id}/recibir/`),
}

// ── Movimientos ───────────────────────────────────────────────────────────────
export const movimientosAPI = {
  ...crud('movimientos'),
  traslado: (data) => api.post('/movimientos/traslado/', data),
  confirmar: (id) => api.post(`/movimientos/${id}/confirmar/`),
}

// ── Kardex ────────────────────────────────────────────────────────────────────
export const kardexAPI = {
  list: (params) => api.get('/kardex/', { params }),
  productos: () => api.get('/kardex/productos/'),
}

// ── CXC ───────────────────────────────────────────────────────────────────────
export const cxcAPI = {
  ...crud('cxc'),
  registrarPago: (data) => api.post('/cxc/pagos/', data),
  anular: (id, motivo) => api.post(`/cxc/${id}/anular/`, { motivo }),
  resumen: () => api.get('/cxc/resumen/'),
  exogena1008: () => api.get('/cxc/exogena/1008/', { responseType: 'blob' }),
}

// ── CXP ───────────────────────────────────────────────────────────────────────
export const cxpAPI = {
  ...crud('cxp'),
  registrarPago: (data) => api.post('/cxp/pagos/', data),
  anular: (id, motivo) => api.post(`/cxp/${id}/anular/`, { motivo }),
  resumen: () => api.get('/cxp/resumen/'),
  porProveedor: () => api.get('/cxp/por-proveedor/'),
  exogena1009: () => api.get('/cxp/exogena/1009/', { responseType: 'blob' }),
}

// ── Empleados (RRHH) ─────────────────────────────────────────────────────────
export const empleadosRRHHAPI = {
  ...crud('nomina/empleados'),
}

// ── Nómina ────────────────────────────────────────────────────────────────────
export const nominaAPI = {
  periodos: crud('nomina/periodos'),
  lineas: crud('nomina/lineas'),
  cerrar: (id) => api.post(`/nomina/periodos/${id}/cerrar/`),
}

// ── Reportes ──────────────────────────────────────────────────────────────────
export const reportesAPI = {
  resumen:      () => api.get('/reportes/resumen/'),
  alertas:      () => api.get('/reportes/alertas/'),
  ventasPorSede:(params) => api.get('/reportes/ventas-sede/', { params }),
  tributario:   (params) => api.get('/reportes/tributario/', { params }),
  flujoCaja:    () => api.get('/reportes/flujo-caja/'),
  exportarNomina: (periodoId) => api.get(`/reportes/exportar/nomina/${periodoId}/`, { responseType: 'blob' }),
  exportarCXC:  () => api.get('/reportes/exportar/cxc/', { responseType: 'blob' }),
  exportarCXP:  () => api.get('/reportes/exportar/cxp/', { responseType: 'blob' }),
}

// ── Tarifas tributarias ───────────────────────────────────────────────────────
export const tarifasAPI = {
  retefuente: () => api.get('/configuracion/tarifas-retefuente/'),
  reteica: (ciudad) => api.get('/configuracion/tarifas-reteica/', { params: { ciudad } }),
}

// ── Producción ─────────────────────────────────────────────────────────────────
export const produccionAPI = {
  recetas: {
    ...crud('produccion/recetas'),
    ingredientes: (recetaId) => ({
      ...crud(`produccion/recetas/${recetaId}/ingredientes`),
    })
  },
  ordenes: {
    ...crud('produccion/ordenes'),
    completar: (id, consumos) => api.post(`/produccion/ordenes/${id}/completar/`, { consumos }),
  }
}