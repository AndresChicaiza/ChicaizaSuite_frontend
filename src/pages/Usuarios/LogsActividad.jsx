import { useState, useEffect } from 'react'
import { coreAPI } from '../../api/endpoints'
import { fmtDate } from '../helpers.jsx'
import toast from 'react-hot-toast'
import StatCard from '../../components/StatCard'
import Modal from '../../components/Modal'
import Pagination from '../../components/Pagination'

const ACTION_MAP = {
  CREATE: { label: 'CREACIÓN', color: '#10b981', bg: 'rgba(16,185,129,.15)' },
  UPDATE: { label: 'MODIFICACIÓN', color: '#6366f1', bg: 'rgba(99,102,241,.15)' },
  DELETE: { label: 'ELIMINACIÓN', color: '#ef4444', bg: 'rgba(239,68,68,.15)' },
  LOGIN:  { label: 'ACCESO / LOGIN', color: '#3b82f6', bg: 'rgba(59,130,246,.15)' },
  LOGOUT: { label: 'SALIDA / LOGOUT', color: '#f59e0b', bg: 'rgba(245,158,11,.15)' },
  EXPORT: { label: 'EXPORTACIÓN', color: '#8b5cf6', bg: 'rgba(139,92,246,.15)' },
}

export default function LogsActividad() {
  const [logs, setLogs] = useState([])
  const [resumen, setResumen] = useState(null)
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [paginationInfo, setPaginationInfo] = useState({ count: 0, next: null, previous: null })
  
  // Filtros
  const [search, setSearch] = useState('')
  const [filtroAccion, setFiltroAccion] = useState('')
  const [filtroModulo, setFiltroModulo] = useState('')
  const [fechaDesde, setFechaDesde] = useState('')
  const [fechaHasta, setFechaHasta] = useState('')
  const [horaDesde, setHoraDesde] = useState('')
  const [horaHasta, setHoraHasta] = useState('')
  const [ipFilter, setIpFilter] = useState('')

  // Modal para ver cambios JSON
  const [selectedLog, setSelectedLog] = useState(null)
  const [showModal, setShowModal] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const params = {
        page,
        search,
        accion: filtroAccion,
        modulo: filtroModulo,
        fecha_desde: fechaDesde,
        fecha_hasta: fechaHasta,
        hora_desde: horaDesde,
        hora_hasta: horaHasta,
        ip: ipFilter
      }
      const r = await coreAPI.logs(params)
      setLogs(r.data.results || r.data)
      setPaginationInfo({
        count: r.data.count || (r.data.results ? r.data.results.length : 0),
        next: r.data.next,
        previous: r.data.previous
      })
    } catch {
      toast.error('Error cargando logs')
    } finally {
      setLoading(false)
    }

    try {
      const res = await coreAPI.logsResumen()
      setResumen(res.data)
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => {
    load()
  }, [page, filtroAccion, filtroModulo, fechaDesde, fechaHasta, horaDesde, horaHasta, ipFilter])

  // Ejecutar búsqueda por texto al presionar Enter o con retraso
  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      setPage(1)
      load()
    }
  }

  const cleanFilters = () => {
    setSearch('')
    setFiltroAccion('')
    setFiltroModulo('')
    setFechaDesde('')
    setFechaHasta('')
    setHoraDesde('')
    setHoraHasta('')
    setIpFilter('')
    setPage(1)
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>📜 Logs de Actividad y Auditoría</h2>
          <p>Historial inmutable de acciones, inicios de sesión y modificaciones de datos</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-ghost" onClick={cleanFilters}>🧹 Limpiar Filtros</button>
          <button className="btn btn-primary" onClick={load}>🔄 Actualizar</button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <StatCard icon="⚡" label="Acciones Hoy" value={resumen?.total_hoy || 0} color="var(--accent)" iconBg="rgba(59,130,246,.1)" />
        <StatCard icon="👥" label="Usuarios Activos Hoy" value={resumen?.usuarios_activos_hoy || 0} color="var(--success)" iconBg="rgba(16,185,129,.1)" />
        <StatCard icon="🔍" label="Total Filtrados" value={paginationInfo.count} color="var(--warning)" iconBg="rgba(245,158,11,.1)" />
        <StatCard icon="🔒" label="Seguridad / Acceso" value={resumen?.acciones?.find(a => a.accion === 'LOGIN')?.count || 0} iconBg="rgba(99,102,241,.1)" />
      </div>

      {/* Filtros avanzados */}
      <div className="table-wrapper" style={{ marginBottom: '1.5rem', padding: '1rem' }}>
        <h4 style={{ margin: '0 0 1rem 0', color: 'var(--text2)' }}>🔍 Filtros de Auditoría</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
          <div>
            <label className="form-label" style={{ fontSize: 11 }}>Buscar texto (Presione Enter)</label>
            <input
              className="form-control"
              placeholder="Descripción, modelo, usuario..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyPress={handleSearchKeyPress}
            />
          </div>
          <div>
            <label className="form-label" style={{ fontSize: 11 }}>Acción</label>
            <select className="form-control" value={filtroAccion} onChange={e => { setFiltroAccion(e.target.value); setPage(1); }}>
              <option value="">Todas</option>
              {Object.keys(ACTION_MAP).map(key => (
                <option key={key} value={key}>{ACTION_MAP[key].label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label" style={{ fontSize: 11 }}>Módulo</label>
            <select className="form-control" value={filtroModulo} onChange={e => { setFiltroModulo(e.target.value); setPage(1); }}>
              <option value="">Todos los módulos</option>
              {resumen?.modulos?.map(m => (
                <option key={m.modulo} value={m.modulo}>{m.modulo} ({m.count})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label" style={{ fontSize: 11 }}>Dirección IP</label>
            <input
              className="form-control"
              placeholder="Ej: 127.0.0.1"
              value={ipFilter}
              onChange={e => { setIpFilter(e.target.value); setPage(1); }}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem', marginTop: '0.75rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <div style={{ flex: 1 }}>
              <label className="form-label" style={{ fontSize: 11 }}>Fecha Desde</label>
              <input type="date" className="form-control" value={fechaDesde} onChange={e => { setFechaDesde(e.target.value); setPage(1); }} />
            </div>
            <div style={{ flex: 1 }}>
              <label className="form-label" style={{ fontSize: 11 }}>Fecha Hasta</label>
              <input type="date" className="form-control" value={fechaHasta} onChange={e => { setFechaHasta(e.target.value); setPage(1); }} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <div style={{ flex: 1 }}>
              <label className="form-label" style={{ fontSize: 11 }}>Hora Desde</label>
              <input type="time" className="form-control" value={horaDesde} onChange={e => { setHoraDesde(e.target.value); setPage(1); }} />
            </div>
            <div style={{ flex: 1 }}>
              <label className="form-label" style={{ fontSize: 11 }}>Hora Hasta</label>
              <input type="time" className="form-control" value={horaHasta} onChange={e => { setHoraHasta(e.target.value); setPage(1); }} />
            </div>
          </div>
        </div>
      </div>

      {/* Tabla de registros */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Fecha y Hora</th>
              <th>Usuario</th>
              <th>Acción</th>
              <th>Módulo / Modelo</th>
              <th>Descripción</th>
              <th>IP</th>
              <th style={{ width: 60 }}>Detalle</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="7" style={{ textAlign: 'center', padding: '3rem' }}>Cargando logs...</td></tr>
            ) : logs.length === 0 ? (
              <tr><td colSpan="7" style={{ textAlign: 'center', padding: '3rem' }}>No hay registros de actividad coincidiendo con los filtros</td></tr>
            ) : (
              logs.map(log => {
                const s = ACTION_MAP[log.accion] || { label: log.accion, color: 'var(--text3)', bg: 'var(--bg3)' }
                return (
                  <tr key={log.id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{fmtDate(log.fecha, true)}</td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{log.usuario_nombre || 'Desconocido'}</div>
                      <div style={{ fontSize: 10, color: 'var(--text3)' }}>
                        Rol: {log.usuario_rol || 'Ninguno'} | Email: {log.usuario_email || 'N/A'}
                      </div>
                    </td>
                    <td>
                      <span style={{
                        padding: '3px 8px', borderRadius: 4, fontSize: 10, fontWeight: 700,
                        background: s.bg, color: s.color, letterSpacing: '.05em', display: 'inline-block'
                      }}>
                        {s.label}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontSize: 12, fontWeight: 600 }}>{log.modulo}</div>
                      <div style={{ fontSize: 11, color: 'var(--text3)' }}>{log.modelo} {log.objeto_id && `(ID: ${log.objeto_id})`}</div>
                    </td>
                    <td style={{ maxWidth: 350, fontSize: 12 }}>{log.descripcion}</td>
                    <td style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'monospace' }}>{log.ip_address || '---'}</td>
                    <td>
                      <button
                        className="btn btn-ghost"
                        style={{ padding: '2px 8px', fontSize: 12 }}
                        onClick={() => { setSelectedLog(log); setShowModal(true); }}
                        disabled={!log.cambios}
                      >
                        🔎
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>

        <Pagination 
          count={paginationInfo.count} 
          next={paginationInfo.next} 
          previous={paginationInfo.previous}
          currentPage={page}
          onPageChange={setPage}
        />
      </div>

      {/* Modal para ver JSON de cambios */}
      <Modal
        open={showModal}
        onClose={() => { setShowModal(false); setSelectedLog(null); }}
        title="🔍 Detalles del Cambio (JSON)"
        footer={<button className="btn btn-primary" onClick={() => setShowModal(false)}>Cerrar</button>}
      >
        {selectedLog && (
          <div>
            <div style={{ marginBottom: '1rem', padding: '0.75rem', borderRadius: 8, background: 'var(--bg3)', fontSize: '0.85rem' }}>
              <div><strong>Usuario:</strong> {selectedLog.usuario_nombre} ({selectedLog.usuario_rol})</div>
              <div><strong>Fecha:</strong> {fmtDate(selectedLog.fecha, true)}</div>
              <div><strong>IP:</strong> {selectedLog.ip_address}</div>
              <div><strong>Descripción:</strong> {selectedLog.descripcion}</div>
            </div>
            
            <h5 style={{ margin: '0 0 0.5rem 0', color: 'var(--text2)' }}>Cambios Realizados:</h5>
            <div style={{
              background: '#1e1e1e', color: '#d4d4d4', padding: '1rem', borderRadius: 8,
              fontFamily: 'monospace', fontSize: 13, overflowX: 'auto', maxHeight: 250, border: '1px solid var(--border)'
            }}>
              <pre>{JSON.stringify(selectedLog.cambios, null, 2)}</pre>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
