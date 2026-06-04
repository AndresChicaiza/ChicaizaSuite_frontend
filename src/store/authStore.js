import { create } from 'zustand';

// Intentamos recuperar el token almacenado al cargar
const storedToken = localStorage.getItem('chicaiza_token');
const storedUser = localStorage.getItem('chicaiza_user');

export const useAuthStore = create((set) => ({
  token: storedToken || null,
  user: storedUser ? JSON.parse(storedUser) : null,
  isAuthenticated: !!storedToken,

  login: (token, user) => {
    localStorage.setItem('chicaiza_token', token);
    localStorage.setItem('chicaiza_user', JSON.stringify(user));
    set({ token, user, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('chicaiza_token');
    localStorage.removeItem('chicaiza_user');
    set({ token: null, user: null, isAuthenticated: false });
    window.location.href = '/login'; // Forzamos redirección
  },
}));
