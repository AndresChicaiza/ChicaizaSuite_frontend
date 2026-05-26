import { useState, useEffect } from 'react'
import { movimientosAPI, productosAPI } from '../../api/endpoints'
import useCacheStore from '../../store/useCacheStore'
import StatCard from '../../components/StatCard'
import Modal from '../../components/Modal'
import { fmtDate } from '../helpers.jsx'
import toast from 'react-hot-toast'

const empty = { producto:'', bodega:'', tipo:'Entrada', cantidad:1, referencia:'', observacion:'', numero_lote:'', fecha_vencimiento:'' }

export default function Movimientos() {
  const [data, setData] = useState([])
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(empty)
  const [loading, setLoading] = useState(false)
  const [lotes, setLotes] = useState([])
  
  const [page, setPage] = useState(1)
  const [paginationInfo, setPaginationInfo] = useState({ count: 0, next: null, previous: null })
  
  const { bodegas, productos, fetchBodegas, fetchProductos } = useCacheStore()

  const load = async () => {
    try {
      const m = await movimientosAPI.list({ search, page })
      setData(m.data.results || m.data)
      if (m.data.results) {
        setPaginationInfo({ count: m.data.count, next: m.data.next, previous: m.data.previous })
      }
      fetchBodegas()
      fetchProductos()
    } catch { toast.error('Error cargando datos') }
  }
  useEffect(() => { load() }, [page, search])

  const selectedProduct = productos.find(p => p.id == form.producto)

  useEffect(() => {
    if (selectedProduct?.controla_vencimiento && form.tipo === 'Salida') {
      productosAPI.lotes(selectedProduct.id).then(res => setLotes(res.data)).catch(console.error)
    } else {
      setLotes([])
    }
  }, [form.producto, form.tipo, selectedProduct])

  const filtered = data // Backend maneja la búsqueda

  const save = async () => {
    if (!form.producto || !form.bodega || !form.cantidad) { 
      toast.error('Producto, Bodega y cantidad son requeridos')
      return 
    }
    setLoading(true)
    try {
      await movimientosAPI.create(form)
      toast.success('Movimiento registrado — stock actualizado')
      setModal(false); setForm(empty); load()
    } catch (e) { toast.error(e.response?.data?.detail || 'Error al registrar') }
    finally { setLoading(false) }
  }

  const tipoBadge = (t) => {
    const cls = { Entrada:'tipo-entrada', Salida:'tipo-salida', Ajuste:'tipo-ajuste' }
    const icon = { Entrada:'↑', Salida:'↓', Ajuste:'⇄' }
    return <span className={`badge ${cls[t]}`}>{icon[t]} {t}</span>
  }

  return (
    <div>
      <div className="page-header">
        <div><h2>↔️ Movimientos</h2><p>Entradas y salidas de stock</p></div>
        <button className="btn btn-primary" onClick={()=>setModal(true)}>+ Nuevo Movimiento</button>
      </div>
      <div className="stats-grid">
        <StatCard icon="📥" label="Entradas" value={data.filter(m=>m.tipo==='Entrada').length} color="var(--success)" iconBg="rgba(16,185,129,.1)" />
        <StatCard icon="📤" label="Salidas" value={data.filter(m=>m.tipo==='Salida').length} color="var(--danger)" iconBg="rgba(239,68,68,.1)" />
        <StatCard icon="🔄" label="Ajustes" value={data.filter(m=>m.tipo==='Ajuste').length} color="var(--warning)" iconBg="rgba(245,158,11,.1)" />
        <StatCard icon="📊" label="Total" value={paginationInfo.count || data.length} iconBg="rgba(99,102,241,.1)" />
      </div>
      <div className="table-wrapper">
        <div className="table-toolbar">
          <div className="search-box"><span>🔍</span><input placeholder="Buscar movimiento..." value={search} onChange={e=>{setSearch(e.target.value); setPage(1);}} /></div>
        </div>
        <table>
          <thead><tr><th>Fecha</th><th>Producto</th><th>Bodega</th><th>Tipo</th><th>Cantidad</th><th>Referencia</th></tr></thead>
          <tbody>
            {filtered.length === 0 ? <tr><td colSpan={6}><div className="empty-state"><div className="empty-icon">↔️</div><p>No hay movimientos</p></div></td></tr>
            : filtered.map(m => (
              <tr key={m.id}>
                <td>{fmtDate(m.fecha)}</td>
                <td>
                  <strong>{m.producto_nombre}</strong><br/>
                  <span className="tag">{m.producto_codigo}</span>
                  {m.lote_nombre && <span className="tag" style={{ marginLeft: 6, background: 'var(--warning)', color: '#fff' }}>Lote: {m.lote_nombre}</span>}
                </td>
                <td>{m.bodega_nombre || <span className="tag">Global</span>}</td>
                <td>{tipoBadge(m.tipo)}</td>
                <td><strong>{m.cantidad}</strong></td>
                <td>{m.referencia ? <span className="tag">{m.referencia}</span> : '—'}</td>
                <td style={{ maxWidth:200, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{m.observacion || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {(paginationInfo.next || paginationInfo.previous) && (
          <div className="pagination" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
            <span style={{ fontSize: 13, color: 'var(--text3)' }}>Mostrando página {page}</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-ghost" onClick={() => setPage(p => p - 1)} disabled={!paginationInfo.previous}>Anterior</button>
              <button className="btn btn-ghost" onClick={() => setPage(p => p + 1)} disabled={!paginationInfo.next}>Siguiente</button>
            </div>
          </div>
        )}
      </div>
      <Modal open={modal} onClose={()=>setModal(false)} title="Nuevo Movimiento"
        footer={<><button className="btn btn-ghost" onClick={()=>setModal(false)}>Cancelar</button><button className="btn btn-primary" onClick={save} disabled={loading}>{loading?'Guardando...':'Registrar'}</button></>}>
        <div className="alert alert-info">⚡ Al registrar un movimiento el stock del producto se actualiza automáticamente.</div>
        <div className="form-row">
          <div className="form-group"><label>Producto</label>
            <select className="form-control" value={form.producto} onChange={e=>setForm({...form,producto:e.target.value})}>
              <option value="">Seleccionar...</option>
              {productos.map(p=><option key={p.id} value={p.id}>{p.nombre} (Stock: {p.stock})</option>)}
            </select>
          </div>
          <div className="form-group"><label>Bodega <span style={{color:'var(--danger)'}}>*</span></label>
            <select className="form-control" value={form.bodega} onChange={e=>setForm({...form,bodega:e.target.value})}>
              <option value="">-- Selecciona una bodega --</option>
              {bodegas.map(b=><option key={b.id} value={b.id}>{b.nombre} ({b.codigo})</option>)}
            </select>
            {!form.bodega && <small style={{color:'var(--danger)', marginTop:4, display:'block'}}>⚠️ La bodega es requerida para registrar el movimiento</small>}
          </div>
        </div>
        <div className="form-row">
          <div className="form-group"><label>Tipo</label>
            <select className="form-control" value={form.tipo} onChange={e=>setForm({...form,tipo:e.target.value})}>
              <option>Entrada</option><option>Salida</option><option>Ajuste</option>
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group"><label>Cantidad</label><input className="form-control" type="number" min="1" value={form.cantidad} onChange={e=>setForm({...form,cantidad:+e.target.value})} /></div>
          <div className="form-group"><label>Referencia</label><input className="form-control" value={form.referencia} onChange={e=>setForm({...form,referencia:e.target.value})} placeholder="Factura, OC, etc." /></div>
        </div>

        {selectedProduct?.controla_vencimiento && form.tipo !== 'Ajuste' && (
          <div style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid var(--warning)', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
            <h4 style={{ color: 'var(--warning)', marginTop: 0, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 18 }}>⚠️</span> Control de Lotes
            </h4>
            
            {form.tipo === 'Entrada' ? (
              <div className="form-row">
                <div className="form-group">
                  <label>Número de Lote</label>
                  <input className="form-control" value={form.numero_lote} onChange={e=>setForm({...form, numero_lote: e.target.value})} placeholder="Ej. LOTE-001" />
                </div>
                <div className="form-group">
                  <label>Fecha de Vencimiento</label>
                  <input className="form-control" type="date" value={form.fecha_vencimiento} onChange={e=>setForm({...form, fecha_vencimiento: e.target.value})} />
                </div>
              </div>
            ) : (
              <div className="form-group">
                <label>Seleccionar Lote de Salida</label>
                <select className="form-control" value={form.numero_lote} onChange={e=>setForm({...form, numero_lote: e.target.value})}>
                  <option value="">-- Seleccione un lote disponible --</option>
                  {lotes.map(l => (
                    <option key={l.id} value={l.numero_lote} disabled={l.stock_disponible <= 0}>
                      Lote {l.numero_lote} (Disp: {l.stock_disponible} - Vence: {l.fecha_vencimiento})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        <div className="form-group"><label>Observación</label><input className="form-control" value={form.observacion} onChange={e=>setForm({...form,observacion:e.target.value})} placeholder="Observación opcional" /></div>
      </Modal>
    </div>
  )
}
