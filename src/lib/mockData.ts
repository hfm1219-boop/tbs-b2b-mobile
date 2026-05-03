
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  unit: string;
  image?: string;
  category: string;
  origin?: string;
  specs?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface OrderHistory {
  status: string;
  date: string;
  note?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'recibido' | 'aprobado' | 'facturado' | 'en distribución' | 'entregado' | 'novedad';
  total: number;
  itemsCount: number;
  items: OrderItem[];
  history: OrderHistory[];
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Buchanan\'s Deluxe 12 Años',
    description: 'Whisky escocés de mezcla, suave y afrutado con notas de naranja y chocolate.',
    price: 185000,
    stock: 45,
    unit: 'BOTELLA 750ML',
    image: 'https://images.unsplash.com/photo-1592613196904-73d8b3ca59b7?q=80&w=600&auto=format&fit=crop',
    category: 'Whisky',
    origin: 'Escocia',
    specs: '40% Vol. Alcohol'
  },
  {
    id: '2',
    name: 'Old Parr 12 Años',
    description: 'Whisky de malta y grado premium, conocido por su botella cuadrada y sabor equilibrado.',
    price: 165000,
    stock: 60,
    unit: 'BOTELLA 750ML',
    category: 'Whisky',
    origin: 'Escocia',
    specs: '40% Vol. Alcohol'
  },
  {
    id: '3',
    name: 'Johnnie Walker Black Label',
    description: 'El referente de los whiskies de 12 años, con notas ahumadas y especiadas.',
    price: 195000,
    stock: 30,
    unit: 'BOTELLA 750ML',
    category: 'Whisky',
    origin: 'Escocia',
    specs: '40% Vol. Alcohol'
  },
  {
    id: '4',
    name: 'Smirnoff X1 Lulo',
    description: 'Vodka con el sabor cítrico y refrescante del lulo colombiano.',
    price: 45000,
    stock: 150,
    unit: 'BOTELLA 750ML',
    category: 'Vodka',
    origin: 'Colombia',
    specs: '25% Vol. Alcohol'
  },
  {
    id: '5',
    name: 'Tequila Don Julio Reposado',
    description: 'Tequila super premium envejecido en barricas de roble blanco americano.',
    price: 320000,
    stock: 20,
    unit: 'BOTELLA 750ML',
    category: 'Tequila',
    origin: 'México',
    specs: '38% Vol. Alcohol'
  },
  {
    id: '6',
    name: 'Ginebra Tanqueray London Dry',
    description: 'Una ginebra clásica con un equilibrio perfecto de cuatro plantas botánicas.',
    price: 145000,
    stock: 40,
    unit: 'BOTELLA 750ML',
    category: 'Ginebra',
    origin: 'Reino Unido',
    specs: '47% Vol. Alcohol'
  }
];

export const INITIAL_MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-1001',
    orderNumber: 'TBS-2024-001',
    date: '2024-05-01',
    status: 'facturado',
    total: 2450000,
    itemsCount: 15,
    items: [
      { id: '1', name: 'Buchanan\'s Deluxe 12 Años', price: 185000, quantity: 10 },
      { id: '4', name: 'Smirnoff X1 Lulo', price: 45000, quantity: 5 }
    ],
    history: [
      { status: 'recibido', date: '2024-05-01 09:00' },
      { status: 'aprobado', date: '2024-05-01 10:30' },
      { status: 'facturado', date: '2024-05-01 14:00' }
    ]
  },
  {
    id: 'ORD-1002',
    orderNumber: 'TBS-2024-002',
    date: '2024-04-28',
    status: 'entregado',
    total: 825000,
    itemsCount: 5,
    items: [
      { id: '2', name: 'Old Parr 12 Años', price: 165000, quantity: 5 }
    ],
    history: [
      { status: 'recibido', date: '2024-04-28 08:00' },
      { status: 'aprobado', date: '2024-04-28 09:00' },
      { status: 'facturado', date: '2024-04-28 11:00' },
      { status: 'en distribución', date: '2024-04-29 07:00' },
      { status: 'entregado', date: '2024-04-29 16:30' }
    ]
  }
];

export const MOCK_USER = {
  id: '123',
  name: 'Licores y Abarrotes El Triunfo',
  nit: '901.456.789-2',
  email: 'administracion@eltriunfo.com',
  phone: '+57 310 456 7890',
  address: 'Av. Industrial #45-12, Sector Norte, Bogotá',
  clientType: 'Distribuidor Plus',
  paymentCondition: 'Crédito 30 días',
  availableCredit: 15000000,
};
