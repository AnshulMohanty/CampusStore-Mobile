// One category in the CampusStore catalog.
export type Category = {
  id: string;
  name: string;
  image: string;
};

// Local mock data (no API). Every card on Home is built from this array.
export const categories: Category[] = [
  {
    id: '1',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400',
  },
  {
    id: '2',
    name: 'Snacks & Drinks',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400',
  },
  {
    id: '3',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: '4',
    name: 'Bottles & Flasks',
    image: 'https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=400',
  },
  {
    id: '5',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400',
  },
  {
    id: '6',
    name: 'Campus Merch',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
  },
];
