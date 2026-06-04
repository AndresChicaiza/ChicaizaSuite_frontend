import { useQuery } from '@tanstack/react-query';
import apiClient from '../apiClient';

const fetchProductos = async () => {
  const { data } = await apiClient.get('/productos');
  return data;
};

export const useProductos = () => {
  return useQuery({
    queryKey: ['productos'],
    queryFn: fetchProductos,
    staleTime: 5 * 60 * 1000,
  });
};
