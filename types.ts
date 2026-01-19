
export interface GamingAccount {
  id: string;
  game: string;
  title: string;
  description: string;
  price: number;
  seller: string;
  imageUrl: string;
  rank?: string;
  level?: number;
  features: string[];
  createdAt: number;
}

export interface ChatMessage {
  id: string;
  sender: string;
  content: string;
  timestamp: number;
  isAi?: boolean;
}

export interface User {
  id: string;
  username: string;
  avatar: string;
  role: 'buyer' | 'seller' | 'admin';
}

export interface Transaction {
  id: string;
  accountId: string;
  amount: number;
  status: 'pending' | 'completed' | 'escrow' | 'failed';
  paymentMethod: 'credit_card' | 'paypal';
  timestamp: number;
}
