import { useState, useEffect } from 'react'
import { reportesAPI, coreAPI, notasCreditoAPI, cxcAPI, cxpAPI } from '../../api/endpoints'
import StatCard from '../../components/StatCard'
import { fmt, fmtDate } from '../helpers.jsx'
import toast from 'react-hot-toast'

const SectionTitle = ({ children }) => (
  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
    {children}
  </div>
)

const BarChart = ({ items, colorFn }) => {
  const max = Math.max(...items.map(i => i.val), 1)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {items.map((item, i) => {
        const pct = (item.val / max) * 100
        const color = colorFn ? colorFn(i) : 'var(--indigo)'
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 110, fontSize: 12, color: 'var(--text2)', textAlign: 'right', flexShrink: 0 }}>{item.label}</div>
            <div style={{ flex: 1, background: 'var(--bg)', borderRadius: 4, height: 20, overflow: 'hidden' }}>
              <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 4, transition: 'width .4s ease' }} />
            </div>
            <div style={{ width: 60, fontSize: 12, fontWeight: 700, color, textAlign: 'right', flexShrink: 0 }}>{item.val}</div>
          </div>
        )
      })}
    </div>
  )
}

const FlujoCajaCard = ({ label, cobrar, pagar, color }) => (
  <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: 16 }}>
    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 12 }}>{label}</div>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
      <span style={{ fontSize: 12, color: 'var(--success)' }}>▲ Por Cobrar</span>
      <strong style={{ fontSize: 14, color: 'var(--success)' }}>{fmt(cobrar)}</strong>
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 12, color: 'var(--danger)' }}>▼ Por Pagar</span>
      <strong style={{ fontSize: 14, color: 'var(--danger)' }}>{fmt(pagar)}</strong>
    </div>
    <div style={{ borderTop: '1px solid var(--border)', marginTop: 10, paddingTop: 10, display: 'flex', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 11, color: 'var(--text3)' }}>Posición neta</span>
      <strong style={{ fontSize: 13, color: cobrar - pagar >= 0 ? 'var(--success)' : 'var(--danger)' }}>{fmt(cobrar - pagar)}</strong>
    </div>
  </div>
)

export default function Reportes() {
  const [data, setData]     = useState(null)
  const [flujo, setFlujo]   = useState(null)
  const [predicciones, setPredicciones] = useState([])
  const [notasCredito, setNotasCredito] = useState([])
  const [ncSearch, setNcSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [tab, setTab]       = useState('general')

  const load = async () => {
    setLoading(true)
    try {
      const [r, f, p, nc] = await Promise.all([
        reportesAPI.resumen(),
        reportesAPI.flujoCaja(),
        coreAPI.predicciones(),
        notasCreditoAPI.list()
      ])
      setData(r.data)
      setFlujo(f.data)
      setPredicciones(p.data)
      setNotasCredito(nc.data.results || nc.data)
    } catch { toast.error('Error cargando reportes') }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  if (loading) return <div style={{ textAlign:'center', padding:'3rem', color:'var(--text2)' }}>Cargando reportes...</div>
  if (!data)   return null

  const ventasEstado  = (data.ventas_por_estado  || []).map(v => ({ label: v.estado, val: v.cantidad }))
  const comprasEstado = (data.compras_por_estado  || []).map(c => ({ label: c.estado, val: c.cantidad }))
  const movsTipo      = (data.movimientos_por_tipo || []).map(m => ({ label: m.tipo,   val: m.cantidad }))
  const entregasEst   = (data.entregas_por_estado  || []).map(e => ({ label: e.estado, val: e.cantidad }))

  const posNeta = flujo?.posicion_neta || 0
  const tabStyle = (t) => ({
    padding: '8px 20px', borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none',
    background: tab === t ? 'var(--indigo)' : 'transparent',
    color: tab === t ? '#fff' : 'var(--text2)',
  })

  return (
    <div>
      <div className="page-header">
        <div><h2>📊 Reportes y Finanzas</h2><p>Dashboard operativo y flujo de caja</p></div>
        <button className="btn btn-ghost" onClick={load}>🔄 Actualizar</button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 20, background: 'var(--bg-card)', borderRadius: 8, padding: 4, width: 'fit-content', border: '1px solid var(--border)' }}>
        <button style={tabStyle('general')} onClick={() => setTab('general')}>📦 General</button>
        <button style={tabStyle('flujo')} onClick={() => setTab('flujo')}>💰 Flujo de Caja</button>
        <button style={tabStyle('predicciones')} onClick={() => setTab('predicciones')}>🔮 Demanda IA</button>
        <button style={tabStyle('notas_credito')} onClick={() => setTab('notas_credito')}>📝 Notas de Crédito</button>
        <button style={tabStyle('exogena')} onClick={() => setTab('exogena')}>🏛️ Exógena DIAN</button>
      </div>

      {tab === 'general' && (
        <>
          <div className="stats-grid">
            <StatCard icon="💵" label="Total Ventas" value={fmt(data.total_ventas)} color="var(--success)" iconBg="rgba(16,185,129,.1)" />
            <StatCard icon="💸" label="Total Compras" value={fmt(data.total_compras)} color="var(--indigo)" iconBg="rgba(99,102,241,.1)" />
            <StatCard icon="📈" label="Utilidad Bruta" value={fmt(data.utilidad_bruta)} color={data.utilidad_bruta >= 0 ? 'var(--success)' : 'var(--danger)'} iconBg="rgba(16,185,129,.1)" />
            <StatCard icon="📦" label="Productos" value={data.num_productos} iconBg="rgba(59,130,246,.1)" />
            <StatCard icon="👤" label="Clientes" value={data.num_clientes} iconBg="rgba(6,182,212,.1)" />
            <StatCard icon="🏭" label="Proveedores" value={data.num_proveedores} iconBg="rgba(249,115,22,.1)" />
            <StatCard icon="⚠️" label="Stock Bajo" value={data.productos_stock_bajo} color="var(--warning)" iconBg="rgba(245,158,11,.1)" />
            <StatCard icon="🚫" label="Sin Stock" value={data.productos_sin_stock} color="var(--danger)" iconBg="rgba(239,68,68,.1)" />
          </div>
          <div className="report-grid">
            <div className="card"><div className="card-title">Ventas por Estado</div><BarChart items={ventasEstado} colorFn={i => ['#10b981','#f59e0b','#ef4444'][i % 3]} /></div>
            <div className="card"><div className="card-title">Compras por Estado</div><BarChart items={comprasEstado} colorFn={i => ['#f59e0b','#10b981','#ef4444'][i % 3]} /></div>
            <div className="card"><div className="card-title">Movimientos por Tipo</div><BarChart items={movsTipo} colorFn={i => ['#10b981','#ef4444','#f59e0b'][i % 3]} /></div>
            <div className="card"><div className="card-title">Entregas por Estado</div><BarChart items={entregasEst} colorFn={i => ['#f59e0b','#3b82f6','#10b981','#ef4444'][i % 4]} /></div>
          </div>
          {data.top_stock?.length > 0 && (
            <div className="card" style={{ marginTop: 16 }}>
              <div className="card-title">Top 5 Productos con Mayor Stock</div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr>
                  <th style={{ textAlign:'left', padding:'8px 12px', fontSize:11, color:'var(--text3)', textTransform:'uppercase' }}>Producto</th>
                  <th style={{ textAlign:'left', padding:'8px 12px', fontSize:11, color:'var(--text3)', textTransform:'uppercase' }}>Categoría</th>
                  <th style={{ textAlign:'right', padding:'8px 12px', fontSize:11, color:'var(--text3)', textTransform:'uppercase' }}>Stock</th>
                </tr></thead>
                <tbody>{data.top_stock.map((p,i) => (
                  <tr key={i} style={{ borderTop:'1px solid var(--border)' }}>
                    <td style={{ padding:'10px 12px', fontSize:13 }}><strong>{p.nombre}</strong></td>
                    <td style={{ padding:'10px 12px', fontSize:13, color:'var(--text2)' }}>{p.categoria}</td>
                    <td style={{ padding:'10px 12px', fontSize:13, textAlign:'right', fontWeight:700, color:'var(--success)' }}>{p.stock}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
        </>
      )}

      {tab === 'flujo' && flujo && (
        <>
          {/* Posición neta grande */}
          <div style={{
            background: posNeta >= 0 ? 'rgba(16,185,129,.06)' : 'rgba(239,68,68,.06)',
            border: `1px solid ${posNeta >= 0 ? 'rgba(16,185,129,.25)' : 'rgba(239,68,68,.25)'}`,
            borderRadius: 12, padding: '24px 32px', marginBottom: 24,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16
          }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 600, marginBottom: 4 }}>POSICIÓN NETA DE CARTERA</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: posNeta >= 0 ? 'var(--success)' : 'var(--danger)' }}>
                {posNeta >= 0 ? '▲' : '▼'} {fmt(Math.abs(posNeta))}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4 }}>
                {posNeta >= 0 ? 'Tienes más por cobrar que por pagar. Posición favorable.' : 'Debes más de lo que te deben. Revisa tu cartera.'}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 24 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 4 }}>POR COBRAR</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--success)' }}>{fmt(flujo.cxc.total_pendiente)}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>{flujo.cxc.num_cuentas} cuentas</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 4 }}>POR PAGAR</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--danger)' }}>{fmt(flujo.cxp.total_pendiente)}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>{flujo.cxp.num_cuentas} cuentas</div>
              </div>
            </div>
          </div>

          {/* Proyecciones por horizonte temporal */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 24 }}>
            <FlujoCajaCard label="🔴 Vencido (urgente)" cobrar={flujo.cxc.vencida} pagar={flujo.cxp.vencida} />
            <FlujoCajaCard label="⚠️ Próximos 7 días" cobrar={flujo.cxc.proxima_semana} pagar={flujo.cxp.proxima_semana} />
            <FlujoCajaCard label="📅 Próximos 30 días" cobrar={flujo.cxc.proximo_mes} pagar={flujo.cxp.proximo_mes} />
          </div>

          <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
            <button className="btn btn-ghost" onClick={async () => {
              try {
                toast.loading('Generando PDF...', { id: 'pdf' })
                const r = await reportesAPI.exportarCXC()
                const url = window.URL.createObjectURL(new Blob([r.data]))
                const link = document.createElement('a'); link.href = url
                link.setAttribute('download', 'cxc_pendiente.pdf')
                document.body.appendChild(link); link.click()
                toast.success('PDF de Cartera generado', { id: 'pdf' })
              } catch { toast.error('Error', { id: 'pdf' }) }
            }}>📄 Exportar Cartera (CXC)</button>

            <button className="btn btn-ghost" onClick={async () => {
              try {
                toast.loading('Generando PDF...', { id: 'pdf' })
                const r = await reportesAPI.exportarCXP()
                const url = window.URL.createObjectURL(new Blob([r.data]))
                const link = document.createElement('a'); link.href = url
                link.setAttribute('download', 'cxp_pendiente.pdf')
                document.body.appendChild(link); link.click()
                toast.success('PDF de Deudas generado', { id: 'pdf' })
              } catch { toast.error('Error', { id: 'pdf' }) }
            }}>📄 Exportar Deudas (CXP)</button>
          </div>

          {/* Tablas top clientes/proveedores */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="card">
              <SectionTitle>📥 Clientes con Mayor Cartera Pendiente</SectionTitle>
              {flujo.top_clientes.length === 0
                ? <div style={{ textAlign: 'center', color: 'var(--text3)', padding: 16 }}>Sin cartera pendiente</div>
                : <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <tbody>{flujo.top_clientes.map((c, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '8px 0', fontSize: 13 }}>
                        <span style={{ fontSize: 11, color: 'var(--text3)', marginRight: 8 }}>#{i+1}</span>
                        <strong>{c.cliente__razon_social}</strong>
                      </td>
                      <td style={{ padding: '8px 0', fontSize: 14, fontWeight: 700, color: 'var(--success)', textAlign: 'right' }}>{fmt(c.saldo_total)}</td>
                    </tr>
                  ))}</tbody>
                </table>
              }
            </div>
            <div className="card">
              <SectionTitle>📤 Proveedores con Mayor Deuda Pendiente</SectionTitle>
              {flujo.top_proveedores.length === 0
                ? <div style={{ textAlign: 'center', color: 'var(--text3)', padding: 16 }}>Sin deudas pendientes</div>
                : <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <tbody>{flujo.top_proveedores.map((p, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '8px 0', fontSize: 13 }}>
                        <span style={{ fontSize: 11, color: 'var(--text3)', marginRight: 8 }}>#{i+1}</span>
                        <strong>{p.proveedor__razon_social}</strong>
                      </td>
                      <td style={{ padding: '8px 0', fontSize: 14, fontWeight: 700, color: 'var(--danger)', textAlign: 'right' }}>{fmt(p.saldo_total)}</td>
                    </tr>
                  ))}</tbody>
                </table>
              }
            </div>
          </div>
        </>
      )}

      {tab === 'predicciones' && (
        <>
          <div style={{
            background: 'rgba(99,102,241,.06)',
            border: '1px solid rgba(99,102,241,.2)',
            borderRadius: 12, padding: '20px 24px', marginBottom: 24
          }}>
            <h3 style={{ margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>🔮</span> Motor de Predicción y Análisis de Demanda IA
            </h3>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>
              Este módulo utiliza algoritmos estadísticos locales para analizar la velocidad de ventas de los últimos 30 días,
              calculando la tasa de consumo diaria. A partir de allí, proyecta la fecha estimada de agotamiento de stock
              y calcula automáticamente la cantidad óptima a comprar (Cantidad de Reorden) para evitar pérdidas por quiebres de inventario.
            </p>
          </div>

          <div className="table-wrapper">
            <h4 style={{ margin: '0 0 1rem 0', color: 'var(--text2)' }}>📦 Proyecciones de Inventario y Abastecimiento</h4>
            <table>
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Categoría</th>
                  <th>Stock Actual</th>
                  <th>Velocidad (Ventas/Día)</th>
                  <th>Días Restantes</th>
                  <th>Fecha Agotamiento</th>
                  <th>Riesgo</th>
                  <th>Sugerencia Recompra</th>
                </tr>
              </thead>
              <tbody>
                {predicciones.length === 0 ? (
                  <tr><td colSpan="8" style={{ textAlign: 'center', padding: '3rem' }}>No hay suficientes datos de ventas recientes para proyectar demanda.</td></tr>
                ) : (
                  predicciones.map((p, idx) => {
                    const badgeColor = p.riesgo === 'Alto' ? 'var(--danger)' : p.riesgo === 'Medio' ? 'var(--warning)' : 'var(--success)'
                    const badgeBg = p.riesgo === 'Alto' ? 'rgba(239,68,68,.15)' : p.riesgo === 'Medio' ? 'rgba(245,158,11,.15)' : 'rgba(16,185,129,.15)'
                    
                    return (
                      <tr key={idx}>
                        <td>
                          <strong>{p.nombre}</strong>
                          <div style={{ fontSize: 10, color: 'var(--text3)' }}>Código: {p.codigo}</div>
                        </td>
                        <td style={{ color: 'var(--text2)', fontSize: 12 }}>{p.categoria}</td>
                        <td>
                          <strong style={{ color: p.stock <= (p.stock_minimo || 0) ? 'var(--danger)' : 'var(--text1)' }}>
                            {p.stock}
                          </strong>
                          <div style={{ fontSize: 10, color: 'var(--text3)' }}>Mínimo: {p.stock_minimo || 0}</div>
                        </td>
                        <td><strong>{p.velocidad_diaria}</strong> uds/día</td>
                        <td>
                          {p.velocidad_diaria > 0 ? (
                            <strong style={{ color: badgeColor }}>{p.dias_restantes} días</strong>
                          ) : (
                            <span style={{ color: 'var(--text3)' }}>Estable (sin consumo)</span>
                          )}
                        </td>
                        <td>
                          {p.velocidad_diaria > 0 ? (
                            <span>{p.fecha_agotamiento}</span>
                          ) : (
                            <span style={{ color: 'var(--text3)' }}>—</span>
                          )}
                        </td>
                        <td>
                          <span style={{
                            padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
                            background: badgeBg, color: badgeColor
                          }}>
                            {p.riesgo}
                          </span>
                        </td>
                        <td>
                          {p.cantidad_sugerida_reabastecer > 0 ? (
                            <strong style={{ color: 'var(--success)' }}>+{p.cantidad_sugerida_reabastecer} uds</strong>
                          ) : (
                            <span style={{ color: 'var(--text3)' }}>Stock óptimo</span>
                          )}
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'notas_credito' && (
        <>
          {/* Stats de Notas de Crédito */}
          <div className="stats-grid" style={{ marginBottom: 20 }}>
            <StatCard
              icon="📝"
              label="Total NC Emitidas"
              value={notasCredito.length}
              color="var(--indigo)"
              iconBg="rgba(99,102,241,.1)"
            />
            <StatCard
              icon="💰"
              label="Monto Total NC"
              value={fmt(notasCredito.reduce((acc, curr) => acc + parseFloat(curr.monto || 0), 0))}
              color="var(--danger)"
              iconBg="rgba(239,68,68,.1)"
            />
          </div>

          <div className="table-wrapper">
            <div className="table-toolbar" style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: '1rem' }}>
              <div className="search-box">
                <span style={{ opacity: 0.5 }}>🔍</span>
                <input
                  placeholder="Buscar por factura, motivo, notas..."
                  value={ncSearch}
                  onChange={e => setNcSearch(e.target.value)}
                />
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>ID / Folio NC</th>
                  <th>Factura Relacionada</th>
                  <th>Motivo</th>
                  <th>Monto Revertido</th>
                  <th>Notas / Comentario</th>
                </tr>
              </thead>
              <tbody>
                {notasCredito.filter(nc => 
                  `${nc.id} ${nc.factura_numero} ${nc.motivo} ${nc.notas || ''}`.toLowerCase().includes(ncSearch.toLowerCase())
                ).length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text3)' }}>
                      No hay Notas de Crédito registradas
                    </td>
                  </tr>
                ) : (
                  notasCredito.filter(nc => 
                    `${nc.id} ${nc.factura_numero} ${nc.motivo} ${nc.notas || ''}`.toLowerCase().includes(ncSearch.toLowerCase())
                  ).map((nc, idx) => (
                    <tr key={idx}>
                      <td>{fmtDate(nc.fecha, true)}</td>
                      <td><span className="tag">NC-{String(nc.id).padStart(4, '0')}</span></td>
                      <td>
                        <strong>Factura #{nc.factura_numero || nc.factura}</strong>
                      </td>
                      <td>
                        <span style={{
                          padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 700,
                          background: nc.motivo === 'DESCUENTO' ? 'rgba(59,130,246,.15)' : 'rgba(239,68,68,.15)',
                          color: nc.motivo === 'DESCUENTO' ? 'var(--accent)' : 'var(--danger)'
                        }}>
                          {nc.motivo}
                        </span>
                      </td>
                      <td><strong style={{ color: 'var(--danger)' }}>{fmt(nc.monto)}</strong></td>
                      <td style={{ fontSize: 12, color: 'var(--text2)' }}>{nc.notas || 'Sin comentarios'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'exogena' && (
        <>
          <div style={{
            background: 'rgba(99,102,241,.06)',
            border: '1px solid rgba(99,102,241,.2)',
            borderRadius: 12, padding: '20px 24px', marginBottom: 24
          }}>
            <h3 style={{ margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>🏛️</span> Información Exógena — DIAN Colombia
            </h3>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>
              Genera los archivos Excel con la estructura exacta de los formatos exigidos por la DIAN para la
              presentación anual de Información Exógena. Los archivos cumplen con las columnas del prevalidador
              tributario: Tipo Doc, NIT, DV, Nombres, Apellidos, Razón Social, Dirección, Código Dpto/Mun, País y Saldo.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {/* Formato 1008 */}
            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <span style={{ fontSize: 28 }}>📥</span>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text1)' }}>Formato 1008</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>Cuentas por Cobrar (CXC)</div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 16, lineHeight: 1.5 }}>
                Saldos de cuentas por cobrar a clientes a 31 de diciembre, agrupados por NIT.
                Concepto contable: <strong>1315 — Cuentas por cobrar a clientes nacionales</strong>.
              </p>
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={async () => {
                try {
                  toast.loading('Generando Formato 1008...', { id: 'exo1008' })
                  const r = await cxcAPI.exogena1008()
                  const url = window.URL.createObjectURL(new Blob([r.data]))
                  const link = document.createElement('a'); link.href = url
                  link.setAttribute('download', 'formato_1008_cxc_exogena.xlsx')
                  document.body.appendChild(link); link.click()
                  toast.success('Formato 1008 descargado exitosamente', { id: 'exo1008' })
                } catch { toast.error('Error al generar Formato 1008', { id: 'exo1008' }) }
              }}>📥 Descargar Formato 1008 (Excel)</button>
            </div>

            {/* Formato 1009 */}
            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <span style={{ fontSize: 28 }}>📤</span>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text1)' }}>Formato 1009</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>Cuentas por Pagar (CXP)</div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 16, lineHeight: 1.5 }}>
                Saldos de cuentas por pagar a proveedores a 31 de diciembre, agrupados por NIT.
                Concepto contable: <strong>2205 — Proveedores nacionales</strong>.
              </p>
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={async () => {
                try {
                  toast.loading('Generando Formato 1009...', { id: 'exo1009' })
                  const r = await cxpAPI.exogena1009()
                  const url = window.URL.createObjectURL(new Blob([r.data]))
                  const link = document.createElement('a'); link.href = url
                  link.setAttribute('download', 'formato_1009_cxp_exogena.xlsx')
                  document.body.appendChild(link); link.click()
                  toast.success('Formato 1009 descargado exitosamente', { id: 'exo1009' })
                } catch { toast.error('Error al generar Formato 1009', { id: 'exo1009' }) }
              }}>📤 Descargar Formato 1009 (Excel)</button>
            </div>
          </div>

          {/* Info legal */}
          <div style={{
            marginTop: 20, padding: '14px 20px', borderRadius: 10,
            background: 'rgba(245,158,11,.06)', border: '1px solid rgba(245,158,11,.2)',
            fontSize: 12, color: 'var(--text2)', lineHeight: 1.5
          }}>
            <strong style={{ color: 'var(--warning)' }}>⚠️ Nota Importante:</strong> Los archivos generados
            deben ser validados con el <strong>Prevalidador Tributario</strong> oficial descargable desde
            la página de la DIAN (<em>www.dian.gov.co</em>) antes de su presentación formal.
            Esta herramienta genera la estructura base pero los datos deben ser revisados por el contador.
          </div>
        </>
      )}
    </div>
  )
}
