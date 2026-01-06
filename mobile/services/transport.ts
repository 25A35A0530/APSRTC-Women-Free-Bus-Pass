import { api } from './api';

export const assignBusRoute = (data: {
  start_point: string;
  end_point: string;
  bus_numbers: string[];
}) => {
  return api.post('/transport/assign-bus-route/', data);
};
export const getBusesByRoute = (start: string, end: string) =>
  api.get(`/transport/buses-by-route/?start_point=${start}&end_point=${end}`);