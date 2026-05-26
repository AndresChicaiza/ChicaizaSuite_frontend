import { useState, useEffect } from 'react'
import { notasCreditoAPI } from '../api/endpoints'
import toast from 'react-hot-toast'

export default function NotaCreditoModal({ open, onClose, factura, onSuccess }) {
  const [motivo, setMotivo] = useState('DEVOLUCION')
  const [descripcion, setDescripcion] = useState('')
  const [subtotal, setSubtotal] = useState(0)
  const [valorIva, setValorIva] = useState(0)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)

  // Pre-cargar valores de la factura cuando se abre el modal o cambia la factura
  useEffect(() => {
    if (factura) {
      setSubtotal(factura.subtotal || 0)
      setValorIva(factura.valor_iva_total || 0)
      setTotal(factura.total_a_pagar || 0)
    }
  }, [factura])

  // Ajustar montos automáticamente si es anulación (se cancela el total de la factura)
  useEffect(() => {
    if (motivo === 'ANULACION' && factura) {
      setSubtotal(factura.subtotal || 0)
      setValorIva(factura.valor_iva_total || 0)
      setTotal(factura.total_a_pagar || 0)
    }
  }, [motivo, factura])

  if (!open || !factura) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!descripcion.strip?.() && !descripcion.trim()) {
      return toast.error('Debe ingresar una descripción/motivo detallado')
    }

    setLoading(true)
    try {
      await notasCreditoAPI.create({
        factura_original: factura.id,
        motivo,
        descripcion: descripcion.trim(),
        subtotal: parseFloat(subtotal),
        valor_iva: parseFloat(valorIva),
        total: parseFloat(total),
      })
      toast.success('Nota de Crédito generada con éxito')
      onSuccess?.()
      onClose()
    } catch (err) {
      toast.error(err.response?.data?.error || 'Error al generar la Nota de Crédito')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay open" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 550, width: '95%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ margin: 0 }}>📝 Registrar Nota de Crédito</h3>
          <button className="btn btn-ghost" onClick={onClose} style={{ padding: 4 }}>✕</button>
        </div>

        <div style={{ marginBottom: '1rem', padding: '0.75rem', borderRadius: 8, background: 'var(--bg3)', fontSize: '0.85rem' }}>
          <div><strong>Factura Original:</strong> {factura.numero_completo}</div>
          <div><strong>Cliente:</strong> {factura.cliente_razon_social}</div>
          <div><strong>Total Facturado:</strong> ${parseFloat(factura.total_a_pagar || 0).toLocaleString()}</div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label className="form-label">Tipo de Nota de Crédito / Motivo</label>
            <select
              className="form-control"
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              required
            >
              <option value="DEVOLUCION">Devolución de mercancía (Revierte Inventario)</option>
              <option value="ANULACION">Anulación de factura (Completa y Revierte Inventario)</option>
              <option value="DESCUENTO">Descuento comercial (Solo Ajuste Contable)</option>
              <option value="PRECIO">Ajuste de precio (Solo Ajuste Contable)</option>
              <option value="OTRO">Otro</option>
            </select>
          </div>

          <div>
            <label className="form-label">Descripción o Justificación</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Detalle el motivo del ajuste..."
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label className="form-label">Subtotal Ajustado</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                value={subtotal}
                onChange={(e) => setSubtotal(e.target.value)}
                disabled={motivo === 'ANULACION'}
                required
              />
            </div>
            <div>
              <label className="form-label">IVA Ajustado</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                value={valorIva}
                onChange={(e) => setValorIva(e.target.value)}
                disabled={motivo === 'ANULACION'}
                required
              />
            </div>
            <div>
              <label className="form-label">Total Ajustado</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                value={total}
                onChange={(e) => setTotal(e.target.value)}
                disabled={motivo === 'ANULACION'}
                required
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '1rem' }}>
            <button type="button" className="btn btn-ghost" onClick={onClose} disabled={loading}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Procesando...' : 'Generar Nota Crédito'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
