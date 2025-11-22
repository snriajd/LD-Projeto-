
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
  image?: string; // New field for category icon/image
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

export interface Collection {
    id: string;
    title: string;
    productIds: string[];
}

export interface OrderItem {
  productId: string;
  name: string;
  qty: number;
  price: number;
  image: string;
}

// Flow: Pending -> Paid -> Separation -> Delivery -> Delivered
// Or: Pending -> Cancelled
export type OrderStatus = 'pending' | 'paid' | 'separation' | 'delivery' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  status: OrderStatus;
  date: string;
  paymentMethod: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  address: {
    street: string;
    number: string;
    complement?: string;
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
  phone: string;
  joinDate: string;
  totalOrders: number;
}

export interface Meeting {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  description: string;
  participants: string;
  type: 'team' | 'supplier' | 'other';
}

export interface StoreSettings {
  highlightsTitle: string;
  offersTitle: string;
}

interface DatabaseContextType {
  banners: Banner[];
  categories: Category[];
  products: Product[];
  orders: Order[];
  customers: Customer[];
  meetings: Meeting[];
  collections: Collection[];
  storeSettings: StoreSettings;
  
  // Banner Actions
  addBanner: (banner: Omit<Banner, 'id'>) => void;
  removeBanner: (id: string) => void;
  toggleBannerStatus: (id: string) => void;

  // Category Actions
  addCategory: (name: string, image: string, parentId: string | null) => void;
  deleteCategory: (id: string) => void;
  
  // Product Actions
  addProduct: (product: Omit<Product, 'id'>) => void;
  deleteProduct: (id: string) => void;

  // Collection Actions
  addCollection: (title: string) => void;
  updateCollection: (id: string, title: string, productIds: string[]) => void;
  deleteCollection: (id: string) => void;

  // Order Actions
  addOrder: (order: Omit<Order, 'id' | 'date' | 'history' | 'status'>) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;

  // Meeting Actions
  addMeeting: (meeting: Omit<Meeting, 'id'>) => void;
  deleteMeeting: (id: string) => void;

  // Settings Actions
  updateStoreSettings: (settings: StoreSettings) => void;
}

// --- Initial Data (Seed) ---
const SEED_DATA = {
  banners: [
    { id: '1', title: 'Promoção de Fim de Semana', image: 'https://picsum.photos/id/292/300/150', link: '#', status: 'active' },
    { id: '2', title: 'Novidades da Padaria', image: 'https://picsum.photos/id/431/300/150', link: '#', status: 'active' },
  ] as Banner[],
  categories: [
    { id: 'c1', name: 'Mercearia', parentId: null, image: 'https://cdn-icons-png.flaticon.com/512/3082/3082008.png' },
    { id: 'c2', name: 'Grãos', parentId: 'c1' },
    { id: 'c3', name: 'Massas', parentId: 'c1' },
    { id: 'c4', name: 'Enlatados', parentId: 'c1' },
    { id: 'c5', name: 'Hortifruti', parentId: null, image: 'https://cdn-icons-png.flaticon.com/512/765/765618.png' },
    { id: 'c6', name: 'Legumes', parentId: 'c5' },
    { id: 'c7', name: 'Frutas', parentId: 'c5' },
    { id: 'c8', name: 'Açougue', parentId: null, image: 'https://cdn-icons-png.flaticon.com/512/3143/3143643.png' },
    { id: 'c9', name: 'Padaria', parentId: null, image: 'https://cdn-icons-png.flaticon.com/512/992/992747.png' },
  ] as Category[],
  products: [
    { id: 'p1', categoryId: 'c3', name: 'Macarrão Espaguete', description: 'Massa de sêmola com ovos', image: 'https://picsum.photos/id/1/200/200', nutrition: 'Carbo: 40g', price: 5.50 },
    { id: 'p2', categoryId: 'c3', name: 'Macarrão Penne', description: 'Massa curta tipo penne', image: 'https://picsum.photos/id/2/200/200', nutrition: 'Carbo: 38g', price: 6.20 },
    { id: 'p3', categoryId: 'c2', name: 'Arroz Branco 5kg', description: 'Arroz tipo 1', image: 'https://picsum.photos/id/3/200/200', nutrition: '', price: 24.90 },
    { id: 'p10', categoryId: 'c6', name: 'Tomate Italiano Orgânico', description: 'Fresco', image: 'https://picsum.photos/id/4/100/100', nutrition: '', price: 12.50 },
    { id: 'p11', categoryId: 'c9', name: 'Pão de Forma Integral', description: 'Macio', image: 'https://picsum.photos/id/5/100/100', nutrition: '', price: 8.00 },
    { id: 'p12', categoryId: 'c1', name: 'Leite Integral Longa Vida', description: 'Caixa', image: 'https://picsum.photos/id/6/100/100', nutrition: '', price: 5.50 },
  ] as Product[],
  orders: [] as Order[],
  customers: [
    { id: 'u1', name: 'Ana Silva', email: 'ana@email.com', phone: '(11) 98765-4321', joinDate: '2024-01-15', totalOrders: 5 },
  ] as Customer[],
  meetings: [
    { id: 'm1', title: 'Reunião com Fornecedor de Bebidas', date: '2024-10-25', time: '14:00', description: 'Discutir novos preços para o final do ano.', participants: 'Representante Ambev', type: 'supplier' },
    { id: 'm2', title: 'Alinhamento Semanal da Equipe', date: '2024-10-28', time: '09:00', description: 'Revisar metas de vendas da semana.', participants: 'Gerentes de Setor', type: 'team' },
  ] as Meeting[],
  collections: [
      { id: 'col_highlights', title: 'Destaques para Você', productIds: ['p1', 'p10', 'p11'] },
      { id: 'col_offers', title: 'Aproveite as Ofertas', productIds: ['p2', 'p3', 'p12'] }
  ] as Collection[],
  storeSettings: {
      highlightsTitle: 'Destaques para Você',
      offersTitle: 'Aproveite as Ofertas'
  } as StoreSettings
};

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export const DatabaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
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

  const [meetings, setMeetings] = useState<Meeting[]>(() => {
    const saved = localStorage.getItem('db_meetings');
    return saved ? JSON.parse(saved) : SEED_DATA.meetings;
  });

  const [collections, setCollections] = useState<Collection[]>(() => {
      const saved = localStorage.getItem('db_collections');
      return saved ? JSON.parse(saved) : SEED_DATA.collections;
  });

  const [storeSettings, setStoreSettings] = useState<StoreSettings>(() => {
      const saved = localStorage.getItem('db_store_settings');
      return saved ? JSON.parse(saved) : SEED_DATA.storeSettings;
  });

  useEffect(() => localStorage.setItem('db_banners', JSON.stringify(banners)), [banners]);
  useEffect(() => localStorage.setItem('db_categories', JSON.stringify(categories)), [categories]);
  useEffect(() => localStorage.setItem('db_products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('db_orders', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('db_customers', JSON.stringify(customers)), [customers]);
  useEffect(() => localStorage.setItem('db_meetings', JSON.stringify(meetings)), [meetings]);
  useEffect(() => localStorage.setItem('db_collections', JSON.stringify(collections)), [collections]);
  useEffect(() => localStorage.setItem('db_store_settings', JSON.stringify(storeSettings)), [storeSettings]);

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

  const addCategory = (name: string, image: string, parentId: string | null) => {
    const newCat = { id: Date.now().toString(), name, image, parentId };
    setCategories(prev => [...prev, newCat]);
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id && c.parentId !== id));
    setProducts(prev => prev.filter(p => p.categoryId !== id));
  };

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProd = { ...product, id: Date.now().toString() };
    setProducts(prev => [...prev, newProd]);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    // Also remove from collections
    setCollections(prev => prev.map(col => ({
        ...col,
        productIds: col.productIds.filter(pid => pid !== id)
    })));
  };

  const addCollection = (title: string) => {
      const newCol: Collection = {
          id: 'col_' + Date.now().toString(),
          title,
          productIds: []
      };
      setCollections(prev => [...prev, newCol]);
  };

  const updateCollection = (id: string, title: string, productIds: string[]) => {
      setCollections(prev => prev.map(col => col.id === id ? { ...col, title, productIds } : col));
  };

  const deleteCollection = (id: string) => {
      setCollections(prev => prev.filter(c => c.id !== id));
  };

  const addOrder = (orderData: Omit<Order, 'id' | 'date' | 'history' | 'status'>) => {
    const id = 'PED' + Math.floor(10000 + Math.random() * 90000).toString();
    const date = new Date().toISOString();
    const newOrder: Order = {
        id,
        date,
        status: 'pending',
        history: [{ status: 'pending', date }],
        ...orderData
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => {
      if (o.id === id) {
        const newHistory = [{ status, date: new Date().toISOString() }, ...o.history];
        return { ...o, status, history: newHistory };
      }
      return o;
    }));
  };

  const addMeeting = (meeting: Omit<Meeting, 'id'>) => {
    const newMeeting = { ...meeting, id: Date.now().toString() };
    setMeetings(prev => [...prev, newMeeting].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
  };

  const deleteMeeting = (id: string) => {
    setMeetings(prev => prev.filter(m => m.id !== id));
  };

  const updateStoreSettings = (settings: StoreSettings) => {
      setStoreSettings(settings);
  };

  return (
    <DatabaseContext.Provider value={{
      banners, categories, products, orders, customers, meetings, collections, storeSettings,
      addBanner, removeBanner, toggleBannerStatus,
      addCategory, deleteCategory,
      addProduct, deleteProduct,
      addCollection, updateCollection, deleteCollection,
      addOrder, updateOrderStatus,
      addMeeting, deleteMeeting,
      updateStoreSettings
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
