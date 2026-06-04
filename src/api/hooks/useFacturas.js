import { useQuery } from '@tanstack/react-query';
import apiClient from '../apiClient';

const fetchFacturas = async (filters) => {
  const params = new URLSearchParams();
  if (filters?.estado) params.append('estado', filters.estado);
  if (filters?.desde) params.append('desde', filters.desde);
  if (filters?.hasta) params.append('hasta', filters.hasta);

  const { data } = await apiClient.get(`/facturas?${params.toString()}`);
  return data;
};

export const useFacturas = (filters) => {
  return useQuery({
    queryKey: ['facturas', filters],
    queryFn: () => fetchFacturas(filters),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};
