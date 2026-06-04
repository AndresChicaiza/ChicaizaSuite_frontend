import { useQuery } from '@tanstack/react-query';
import apiClient from '../apiClient';

const fetchDashboardKpis = async () => {
  const { data } = await apiClient.get('/dashboard/kpis');
  return data;
};

export const useDashboardKpis = () => {
  return useQuery({
    queryKey: ['dashboardKpis'],
    queryFn: fetchDashboardKpis,
    staleTime: 5 * 60 * 1000,
  });
};
