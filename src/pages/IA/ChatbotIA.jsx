import { useState, useRef, useEffect } from 'react'
import { coreAPI } from '../../api/endpoints'
import toast from 'react-hot-toast'

const SUGERENCIAS = [
  "¿Cuánto hemos vendido hoy?",
  "¿Ventas de este mes?",
  "¿Qué productos tienen stock bajo?",
  "¿Quién nos debe dinero?",
  "¿A quién le debemos?",
  "Stock de productos"
]

export default function ChatbotIA() {
  const [messages, setMessages] = useState([
    {
      sender: 'assistant',
      text: '¡Hola! Soy tu **Asistente Inteligente ERP**. Puedo responder consultas en lenguaje natural y extraer métricas del sistema. ¿En qué te ayudo hoy?'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const chatEndRef = useRef(null)

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendQuery = async (queryText) => {
    if (!queryText.trim()) return
    
    // Añadir mensaje del usuario
    const userMsg = { sender: 'user', text: queryText }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const resp = await coreAPI.chat({ query: queryText })
      const data = resp.data
      
      const assistantMsg = {
        sender: 'assistant',
        text: data.respuesta,
        datos: data.datos,
        tipo: data.tipo
      }
      setMessages(prev => [...prev, assistantMsg])
    } catch (e) {
      toast.error('Error al consultar al asistente')
      setMessages(prev => [...prev, {
        sender: 'assistant',
        text: 'Lo siento, ocurrió un error al intentar procesar tu solicitud. Por favor intenta de nuevo.'
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendQuery(input)
  }

  // Formato simple para texto en negrita markdown **texto**
  const renderMessageText = (text) => {
    if (!text) return ''
    const parts = text.split('**')
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return <strong key={index} style={{ color: 'var(--accent)' }}>{part}</strong>
      }
      // Reemplazar saltos de línea por <br/>
      const subparts = part.split('\n')
      return subparts.map((sp, idx) => (
        <span key={`${index}-${idx}`}>
          {sp}
          {idx < subparts.length - 1 && <br />}
        </span>
      ))
    })
  }

  const renderDataResult = (msg) => {
    if (!msg.datos || msg.datos.length === 0) return null

    if (msg.tipo === 'inventario' || msg.tipo === 'inventario_alerta') {
      return (
        <div style={{ marginTop: '0.75rem', overflowX: 'auto', borderRadius: 8, border: '1px solid var(--border)' }}>
          <table style={{ margin: 0, fontSize: 11, background: 'var(--bg-card)' }}>
            <thead>
              <tr style={{ background: 'rgba(99, 102, 241, 0.08)' }}>
                <th>Código</th>
                <th>Nombre</th>
                <th>Stock</th>
                {msg.tipo === 'inventario' && <th>Precio</th>}
                {msg.tipo === 'inventario_alerta' && <th>Mínimo</th>}
              </tr>
            </thead>
            <tbody>
              {msg.datos.map((d, i) => (
                <tr key={i}>
                  <td><span className="tag" style={{ fontSize: 9 }}>{d.codigo}</span></td>
                  <td><strong>{d.nombre}</strong></td>
                  <td style={{ color: d.stock <= (d.stock_minimo || 0) ? 'var(--danger)' : 'var(--text1)' }}>
                    <strong>{d.stock}</strong>
                  </td>
                  {msg.tipo === 'inventario' && <td>${parseFloat(d.precio_venta || d.precio || 0).toLocaleString()}</td>}
                  {msg.tipo === 'inventario_alerta' && <td>{d.stock_minimo}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }

    if (msg.tipo === 'ventas') {
      return (
        <div style={{ marginTop: '0.75rem', overflowX: 'auto', borderRadius: 8, border: '1px solid var(--border)' }}>
          <table style={{ margin: 0, fontSize: 11, background: 'var(--bg-card)' }}>
            <thead>
              <tr style={{ background: 'rgba(99, 102, 241, 0.08)' }}>
                <th>Factura</th>
                <th>Cliente</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {msg.datos.map((d, i) => (
                <tr key={i}>
                  <td><span className="tag" style={{ fontSize: 9 }}>{d.numero_completo}</span></td>
                  <td>{d.cliente__razon_social}</td>
                  <td><strong>${parseFloat(d.total_a_pagar).toLocaleString()}</strong></td>
                  <td>{d.estado}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }

    if (msg.tipo === 'cxc' || msg.tipo === 'cxp') {
      return (
        <div style={{ marginTop: '0.75rem', overflowX: 'auto', borderRadius: 8, border: '1px solid var(--border)' }}>
          <table style={{ margin: 0, fontSize: 11, background: 'var(--bg-card)' }}>
            <thead>
              <tr style={{ background: 'rgba(99, 102, 241, 0.08)' }}>
                <th>{msg.tipo === 'cxc' ? 'Cliente' : 'Proveedor'}</th>
                <th>Concepto</th>
                <th>Saldo</th>
                <th>Vence</th>
              </tr>
            </thead>
            <tbody>
              {msg.datos.map((d, i) => (
                <tr key={i}>
                  <td><strong>{d.cliente__razon_social || d.proveedor__razon_social}</strong></td>
                  <td>{d.concepto}</td>
                  <td style={{ color: 'var(--danger)', fontWeight: 600 }}>${parseFloat(d.saldo).toLocaleString()}</td>
                  <td>{d.fecha_vencimiento}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }

    return null
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 40px)' }}>
      <div className="page-header" style={{ marginBottom: '1rem' }}>
        <div>
          <h2>🤖 Asistente Inteligente ERP</h2>
          <p>Consultas y estadísticas del negocio mediante procesamiento de lenguaje natural</p>
        </div>
      </div>

      {/* Sugerencias Rápidas */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {SUGERENCIAS.map((s, i) => (
          <button
            key={i}
            className="btn btn-ghost"
            style={{ fontSize: 12, padding: '4px 10px', borderRadius: 20, border: '1px solid var(--border)' }}
            onClick={() => sendQuery(s)}
            disabled={loading}
          >
            💬 {s}
          </button>
        ))}
      </div>

      {/* Ventana de Chat */}
      <div style={{
        flex: 1,
        background: 'var(--bg-card)',
        borderRadius: 12,
        border: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Historial */}
        <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {messages.map((m, idx) => (
            <div
              key={idx}
              style={{
                alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: m.sender === 'user' ? '70%' : '85%',
                display: 'flex',
                gap: '0.75rem',
                flexDirection: m.sender === 'user' ? 'row-reverse' : 'row'
              }}
            >
              {/* Avatar */}
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: m.sender === 'user' ? 'var(--accent)' : 'var(--indigo)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                color: '#fff', flexShrink: 0
              }}>
                {m.sender === 'user' ? '👤' : '🤖'}
              </div>

              {/* Burbuja */}
              <div style={{
                background: m.sender === 'user' ? 'rgba(59, 130, 246, 0.1)' : 'var(--bg)',
                border: `1px solid ${m.sender === 'user' ? 'rgba(59,130,246,.25)' : 'var(--border)'}`,
                padding: '0.75rem 1rem',
                borderRadius: 12,
                fontSize: 13,
                lineHeight: 1.5
              }}>
                <div>{renderMessageText(m.text)}</div>
                {renderDataResult(m)}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ alignSelf: 'flex-start', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%', background: 'var(--indigo)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: '#fff'
              }}>
                🤖
              </div>
              <div style={{ fontStyle: 'italic', fontSize: 12, color: 'var(--text3)' }}>
                El asistente está consultando la base de datos...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} style={{
          padding: '1rem',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          gap: '0.75rem',
          background: 'var(--bg)'
        }}>
          <input
            className="form-control"
            placeholder="Pregúntame algo, ej: ¿Cuánto vendimos este mes?"
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={loading}
            style={{ borderRadius: 8 }}
          />
          <button type="submit" className="btn btn-primary" style={{ padding: '0 1.5rem', borderRadius: 8 }} disabled={loading}>
            Enviar
          </button>
        </form>
      </div>
    </div>
  )
}
