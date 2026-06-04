import { useQuery } from '@tanstack/react-query';
import apiClient from '../apiClient';

const fetchClientes = async () => {
  const { data } = await apiClient.get('/clientes');
  return data;
};

export const useClientes = () => {
  return useQuery({
    queryKey: ['clientes'],
    queryFn: fetchClientes,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};
