export interface FoodBank {
  id: number;
  name: string;
  address?: string;
  city?: string;
  phone?: string;
  email?: string;
  capacity?: number;
  latitude?: number;
  longitude?: number;
  description?: string;
}

export default FoodBank;
