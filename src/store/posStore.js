import { create } from 'zustand';

const usePosStore = create((set, get) => ({
  // Estado del carrito
  items: [],
  clienteIdentificacion: '9999999999999',
  clienteRazonSocial: 'CONSUMIDOR FINAL',

  // Agregar producto al carrito
  addItem: (producto, variante = null) => {
    const items = get().items;
    const key = variante ? `${producto.id}-${variante.id}` : `${producto.id}`;
    const existing = items.find((i) => i.key === key);

    if (existing) {
      set({
        items: items.map((i) =>
          i.key === key ? { ...i, cantidad: i.cantidad + 1 } : i
        ),
      });
    } else {
      set({
        items: [
          ...items,
          {
            key,
            productoId: producto.id,
            varianteId: variante?.id || null,
            nombre: producto.nombre,
            talla: variante?.talla || '',
            color: variante?.color || '',
            precioUnitario: producto.precioVenta,
            cantidad: 1,
            descuento: 0,
          },
        ],
      });
    }
  },

  // Actualizar cantidad
  updateQuantity: (key, cantidad) => {
    if (cantidad <= 0) {
      set({ items: get().items.filter((i) => i.key !== key) });
    } else {
      set({
        items: get().items.map((i) =>
          i.key === key ? { ...i, cantidad } : i
        ),
      });
    }
  },

  // Eliminar item
  removeItem: (key) => {
    set({ items: get().items.filter((i) => i.key !== key) });
  },

  // Limpiar carrito
  clearCart: () => set({ items: [], clienteIdentificacion: '9999999999999', clienteRazonSocial: 'CONSUMIDOR FINAL' }),

  // Establecer cliente
  setCliente: (identificacion, razonSocial) =>
    set({ clienteIdentificacion: identificacion, clienteRazonSocial: razonSocial }),

  // Calculados
  get subtotal() {
    return get().items.reduce(
      (acc, i) => acc + i.precioUnitario * i.cantidad - i.descuento, 0
    );
  },
}))

export default usePosStore;
