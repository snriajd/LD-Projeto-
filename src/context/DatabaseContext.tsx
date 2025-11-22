import React, { createContext, useContext, useState, useEffect } from 'react';

// --- Types ---

export interface Banner {
  id: string;
  title: string;
  image: string;
  link: string;
  status: 'active' | 'inactive';
}

export interface Category {
  id: string;
  parentId: string | null; // null = Root Category (e.g., Mercearia)
  name: string;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  image: string;
  nutrition: string;
  price: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  qty: number;
  price: number;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  status: 'pending' | 'separation' | 'approved' | 'completed' | 'cancelled';
  date: string;
  paymentMethod: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  address: {
    street: string;
    district: string;
    city: string;
    zip: string;
  };
  history: { status: string; date: string }[];
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  joinDate: string;
}

interface DatabaseContextType {
  banners: Banner[];
  categories: Category[];
  products: Product[];
  orders: Order[];
  customers: Customer[];
  
  // Banner Actions
  addBanner: (banner: Omit<Banner, 'id'>) => void;
  removeBanner: (id: string) => void;
  toggleBannerStatus: (id: string) => void;

  // Category Actions
  addCategory: (name: string, parentId: string | null) => void;
  deleteCategory: (id: string) => void;
  
  // Product Actions
  addProduct: (product: Omit<Product, 'id'>) => void;
  deleteProduct: (id: string) => void;

  // Order Actions
  updateOrderStatus: (id: string, status: Order['status']) => void;
}

// --- Initial Data (Seed) ---
const SEED_DATA = {
  banners: [
    { id: '1', title: 'Promoção de Fim de Semana', image: 'https://picsum.photos/id/292/300/150', link: '#', status: 'active' },
    { id: '2', title: 'Novidades da Padaria', image: 'https://picsum.photos/id/431/300/150', link: '#', status: 'active' },
    { id: '3', title: 'Frete Grátis Acima de R$100', image: 'https://picsum.photos/id/106/300/150', link: '#', status: 'inactive' },
  ] as Banner[],
  categories: [
    { id: 'c1', name: 'Mercearia', parentId: null },
    { id: 'c2', name: 'Grãos', parentId: 'c1' },
    { id: 'c3', name: 'Massas', parentId: 'c1' },
    { id: 'c4', name: 'Enlatados', parentId: 'c1' },
    { id: 'c5', name: 'Hortifruti', parentId: null },
    { id: 'c6', name: 'Legumes', parentId: 'c5' },
    { id: 'c7', name: 'Frutas', parentId: 'c5' },
    { id: 'c8', name: 'Açougue', parentId: null },
  ] as Category[],
  products: [
    { id: 'p1', categoryId: 'c3', name: 'Macarrão Espaguete', description: 'Massa de sêmola com ovos', image: 'https://picsum.photos/id/1/200/200', nutrition: 'Carbo: 40g', price: 5.50 },
    { id: 'p2', categoryId: 'c3', name: 'Macarrão Penne', description: 'Massa curta tipo penne', image: 'https://picsum.photos/id/2/200/200', nutrition: 'Carbo: 38g', price: 6.20 },
    { id: 'p3', categoryId: 'c2', name: 'Arroz Branco 5kg', description: 'Arroz tipo 1', image: 'https://picsum.photos/id/3/200/200', nutrition: '', price: 24.90 },
  ] as Product[],
  orders: [
    {
      id: '12345',
      customerName: 'Ana Silva',
      customerEmail: 'ana.silva@email.com',
      customerPhone: '(11) 98765-4321',
      status: 'separation',
      date: '2024-08-15T10:30:00',
      paymentMethod: 'Cartão de Crédito',
      subtotal: 34.00,
      deliveryFee: 5.90,
      total: 39.90,
      items: [
        { productId: 'p10', name: 'Tomate Italiano Orgânico', qty: 1, price: 12.50, image: 'https://picsum.photos/id/4/100/100' },
        { productId: 'p11', name: 'Pão de Forma Integral', qty: 2, price: 8.00, image: 'https://picsum.photos/id/5/100/100' },
        { productId: 'p12', name: 'Leite Integral Longa Vida', qty: 1, price: 5.50, image: 'https://picsum.photos/id/6/100/100' },
      ],
      address: { street: 'Rua das Flores, 123, Apto 45', district: 'Jardim', city: 'São Paulo - SP', zip: '01234-567' },
      history: [
        { status: 'separation', date: '2024-08-15T10:35:00' },
        { status: 'approved', date: '2024-08-15T10:31:00' },
        { status: 'pending', date: '2024-08-15T10:30:00' },
      ]
    },
    {
      id: 'PED58974',
      customerName: 'Carlos Pereira',
      customerEmail: 'carlos@email.com',
      customerPhone: '(11) 99999-9999',
      status: 'completed',
      date: new Date(Date.now() - 86400000).toISOString(), // Ontem
      paymentMethod: 'Pix',
      subtotal: 150.00,
      deliveryFee: 9.90,
      total: 159.90,
      items: [],
      address: { street: 'Av Paulista', district: 'Centro', city: 'São Paulo', zip: '00000-000' },
      history: []
    },
    {
      id: 'PED58972',
      customerName: 'Mariana Costa',
      customerEmail: 'mariana@email.com',
      customerPhone: '',
      status: 'completed',
      date: new Date(Date.now() - 172800000).toISOString(), // Anteontem
      paymentMethod: 'Cartão',
      subtotal: 220.00,
      deliveryFee: 10.00,
      total: 230.00,
      items: [],
      address: { street: '', district: '', city: '', zip: '' },
      history: []
    }
  ] as Order[],
  customers: [
    { id: 'u1', name: 'Ana Silva', email: 'ana@email.com', joinDate: '2024-01-15' },
    { id: 'u2', name: 'João da Silva', email: 'joao@email.com', joinDate: '2024-08-20' },
    { id: 'u3', name: 'Beatriz Almeida', email: 'bia@email.com', joinDate: '2024-08-20' },
  ] as Customer[]
};

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export const DatabaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // State initialization from LocalStorage or Seed
  const [banners, setBanners] = useState<Banner[]>(() => {
    const saved = localStorage.getItem('db_banners');
    return saved ? JSON.parse(saved) : SEED_DATA.banners;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('db_categories');
    return saved ? JSON.parse(saved) : SEED_DATA.categories;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('db_products');
    return saved ? JSON.parse(saved) : SEED_DATA.products;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('db_orders');
    return saved ? JSON.parse(saved) : SEED_DATA.orders;
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('db_customers');
    return saved ? JSON.parse(saved) : SEED_DATA.customers;
  });

  // Persistence Effects
  useEffect(() => localStorage.setItem('db_banners', JSON.stringify(banners)), [banners]);
  useEffect(() => localStorage.setItem('db_categories', JSON.stringify(categories)), [categories]);
  useEffect(() => localStorage.setItem('db_products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('db_orders', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('db_customers', JSON.stringify(customers)), [customers]);

  // Actions
  const addBanner = (banner: Omit<Banner, 'id'>) => {
    const newBanner = { ...banner, id: Date.now().toString() };
    setBanners(prev => [...prev, newBanner]);
  };

  const removeBanner = (id: string) => {
    setBanners(prev => prev.filter(b => b.id !== id));
  };

  const toggleBannerStatus = (id: string) => {
    setBanners(prev => prev.map(b => b.id === id ? { ...b, status: b.status === 'active' ? 'inactive' : 'active' } : b));
  };

  const addCategory = (name: string, parentId: string | null) => {
    const newCat = { id: Date.now().toString(), name, parentId };
    setCategories(prev => [...prev, newCat]);
  };

  const deleteCategory = (id: string) => {
    // Simple recursive delete could be added here, for now just delete the item
    setCategories(prev => prev.filter(c => c.id !== id && c.parentId !== id));
    // Also delete products in this category
    setProducts(prev => prev.filter(p => p.categoryId !== id));
  };

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProd = { ...product, id: Date.now().toString() };
    setProducts(prev => [...prev, newProd]);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => {
      if (o.id === id) {
        const newHistory = [{ status, date: new Date().toISOString() }, ...o.history];
        return { ...o, status, history: newHistory };
      }
      return o;
    }));
  };

  return (
    <DatabaseContext.Provider value={{
      banners, categories, products, orders, customers,
      addBanner, removeBanner, toggleBannerStatus,
      addCategory, deleteCategory,
      addProduct, deleteProduct,
      updateOrderStatus
    }}>
      {children}
    </DatabaseContext.Provider>
  );
};

export const useDatabase = () => {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
};
