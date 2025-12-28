export interface Donation {
  id: number;
  userId: number;
  foodBankId: number;
  items: string;
  quantity: number;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt?: string;
}

export default Donation;
