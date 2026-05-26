import { create } from 'zustand'
import { bodegasAPI, productosAPI, clientesAPI, proveedoresAPI } from '../api/endpoints'

const useCacheStore = create((set, get) => ({
  bodegas: [],
  productos: [],
  clientes: [],
  proveedores: [],
  
  loadingBodegas: false,
  loadingProductos: false,
  loadingClientes: false,
  loadingProveedores: false,

  fetchBodegas: async (force = false) => {
    if (!force && get().bodegas.length > 0) return
    set({ loadingBodegas: true })
    try {
      const res = await bodegasAPI.list()
      set({ bodegas: res.data.results || res.data })
    } catch (e) {
      console.error(e)
    } finally {
      set({ loadingBodegas: false })
    }
  },

  fetchProductos: async (force = false) => {
    if (!force && get().productos.length > 0) return
    set({ loadingProductos: true })
    try {
      const res = await productosAPI.list()
      set({ productos: res.data.results || res.data })
    } catch (e) {
      console.error(e)
    } finally {
      set({ loadingProductos: false })
    }
  },

  fetchClientes: async (force = false) => {
    if (!force && get().clientes.length > 0) return
    set({ loadingClientes: true })
    try {
      const res = await clientesAPI.list()
      set({ clientes: res.data.results || res.data })
    } catch (e) {
      console.error(e)
    } finally {
      set({ loadingClientes: false })
    }
  },

  fetchProveedores: async (force = false) => {
    if (!force && get().proveedores.length > 0) return
    set({ loadingProveedores: true })
    try {
      const res = await proveedoresAPI.list()
      set({ proveedores: res.data.results || res.data })
    } catch (e) {
      console.error(e)
    } finally {
      set({ loadingProveedores: false })
    }
  },
}))

export default useCacheStore
