// One product in the CampusStore catalog.
// categoryId links the product to a Category (it must match a real category.id).
// price is a plain number; the ₹ symbol is added only in the UI.
// quantity is the pack size (e.g. "200 pages"), not a cart count.
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

// Local mock data (no API). Category '6' (Campus Merch) has no products yet on purpose.
export const products: Product[] = [
  // STATIONERY — category 1
  {
    id: 'p1',
    categoryId: '1',
    name: 'Spiral Notebook A5',
    price: 60,
    quantity: '200 pages',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400',
  },
  {
    id: 'p2',
    categoryId: '1',
    name: 'Gel Pen Pack',
    price: 50,
    quantity: '5 pens',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400',
  },
  {
    id: 'p3',
    categoryId: '1',
    name: 'Highlighter Set',
    price: 80,
    quantity: '4 colours',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400',
  },

  // SNACKS & DRINKS — category 2
  {
    id: 'p4',
    categoryId: '2',
    name: 'Masala Peanuts',
    price: 40,
    quantity: '150 g',
    image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400',
  },
  {
    id: 'p5',
    categoryId: '2',
    name: 'Cold Coffee Can',
    price: 45,
    quantity: '180 ml',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400',
  },
  {
    id: 'p6',
    categoryId: '2',
    name: 'Oats Energy Bar',
    price: 90,
    quantity: 'Pack of 3',
    image: 'https://placehold.co/400x400/1E3A8A/FBBF24/png?text=Energy+Bar',
  },

  // STUDY GEAR — category 3
  {
    id: 'p7',
    categoryId: '3',
    name: 'Scientific Calculator',
    price: 650,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400',
  },
  {
    id: 'p8',
    categoryId: '3',
    name: 'Wired Earphones',
    price: 299,
    quantity: '1 pair',
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400',
  },
  {
    id: 'p9',
    categoryId: '3',
    name: 'Clip-on Study Lamp',
    price: 449,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  },

  // BOTTLES & FLASKS — category 4
  {
    id: 'p10',
    categoryId: '4',
    name: 'Steel Water Bottle',
    price: 399,
    quantity: '1 L',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
  },
  {
    id: 'p11',
    categoryId: '4',
    name: 'Insulated Coffee Flask',
    price: 549,
    quantity: '500 ml',
    image: 'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=400',
  },

  // ROOM ESSENTIALS — category 5
  {
    id: 'p12',
    categoryId: '5',
    name: 'Extension Board',
    price: 349,
    quantity: '4 sockets',
    image: 'https://placehold.co/400x400/1E3A8A/FBBF24/png?text=Extension+Board',
  },
  {
    id: 'p13',
    categoryId: '5',
    name: 'Laundry Bag',
    price: 149,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400',
  },
  {
    id: 'p14',
    categoryId: '5',
    name: 'Desk Organizer',
    price: 199,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400',
  },
];
