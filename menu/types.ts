
export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  quantity?: string; // e.g., "x6", "x8"
  category: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface CartItem extends MenuItem {
  cartQuantity: number;
}
