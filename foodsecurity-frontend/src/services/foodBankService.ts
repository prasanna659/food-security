import axios from 'axios';
import { FoodBank } from '../types/FoodBank';

const API_BASE = process.env.REACT_APP_API_URL || '';

export const getFoodBanks = async (): Promise<FoodBank[]> => {
  const res = await axios.get(`${API_BASE}/food-banks`);
  return res.data;
};

export const getFoodBankById = async (id: number): Promise<FoodBank> => {
  const res = await axios.get(`${API_BASE}/food-banks/${id}`);
  return res.data;
};

export default {
  getFoodBanks,
  getFoodBankById,
};
