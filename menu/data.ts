
import { MenuItem, Category } from './types';

export const categories: Category[] = [
  { id: 'fried-chicken', name: 'Fried Chicken', icon: '🍗' },
  { id: 'naan-classic', name: 'Naan Classic', icon: '🌯' },
  { id: 'naan-special', name: 'Naan Special', icon: '🌟' },
  { id: 'family-chicken', name: 'Family Chicken', icon: '👨‍👩‍👧‍👦' },
  { id: 'baps-classic', name: 'Baps Classic', icon: '🍔' },
];

export const menuItems: MenuItem[] = [
  // Fried Chicken
  { id: 'fc1', name: 'Hot Mix', description: '3 Tenders & 5 Hot Wings', price: 900, quantity: 'x8', category: 'fried-chicken' },
  { id: 'fc2', name: 'Hot Wings (6)', price: 600, quantity: 'x6', category: 'fried-chicken' },
  { id: 'fc3', name: 'Hot Wings (10)', price: 900, quantity: 'x10', category: 'fried-chicken' },
  { id: 'fc4', name: 'Tenders', price: 750, quantity: 'x5', category: 'fried-chicken' },

  // Naan Classic
  { id: 'nc1', name: 'Naan Tender', description: 'Poulet pané, fromage, crudités', price: 590, category: 'naan-classic' },
  { id: 'nc2', name: 'Naan Steak', description: 'Steak haché, fromage, crudités', price: 590, category: 'naan-classic' },
  { id: 'nc3', name: 'Tender Steak', description: 'Tender, steak haché, fromage, crudités', price: 650, category: 'naan-classic' },
  { id: 'nc4', name: 'Radikal', description: 'Escalope, galette de pomme de terre, jambon de dinde, fromage, crudités', price: 590, category: 'naan-classic' },
  { id: 'nc5', name: 'Naan Chicken Curry', description: 'Émincé de poulet mariné façon Curry', price: 590, category: 'naan-classic' },
  { id: 'nc6', name: 'Naan Chicken Thaï', description: 'Émincé de poulet mariné façon Thaï', price: 590, category: 'naan-classic' },
  { id: 'nc7', name: 'Naan Chicken Tandoori', description: 'Émincé de poulet mariné façon Tandoori', price: 590, category: 'naan-classic' },
  { id: 'nc8', name: 'Naan Chicken Olives', description: 'Émincé de poulet mariné aux Olives', price: 590, category: 'naan-classic' },

  // Naan Special
  { id: 'ns1', name: 'Box Master', description: 'Poulet pané, galette de pomme de terre, fromage, crudités', price: 650, category: 'naan-special' },
  { id: 'ns2', name: 'Buffalo', description: 'Steak haché, escalope, fromage, jambon de dinde, crudités', price: 650, category: 'naan-special' },
  { id: 'ns3', name: 'Authentic', description: 'Steak haché, oeuf, jambon de dinde, fromage, crudités', price: 590, category: 'naan-special' },
  { id: 'ns4', name: 'Platinium', description: 'Steak haché, poulet pané, oeuf, jambon de dinde, fromage, crudités', price: 690, category: 'naan-special' },
  { id: 'ns5', name: 'Wrap Kiri', description: 'Poulet pané, Kiri, fromage, crudités', price: 590, category: 'naan-special' },
  { id: 'ns6', name: 'Twister', description: 'Poulet pané, fromage, crudités', price: 490, category: 'naan-special' },
  { id: 'ns7', name: 'Salade Cesar', description: 'Mix de salade, poulet pané, assaisonnement', price: 550, category: 'naan-special' },

  // Family Chicken
  { id: 'fam1', name: 'Family Tender', description: '20 Tenders', price: 2900, category: 'family-chicken' },
  { id: 'fam2', name: 'Family Mix', description: '25 Wings & Tenders', price: 2900, category: 'family-chicken' },
  { id: 'fam3', name: 'Family Africa', description: '33 Hot Wings', price: 2900, category: 'family-chicken' },

  // Baps Classic
  { id: 'bc1', name: 'Cheese', description: 'Steak, fromage', price: 350, category: 'baps-classic' },
  { id: 'bc2', name: 'Double Cheese', description: '2 Steaks, fromage', price: 450, category: 'baps-classic' },
  { id: 'bc3', name: 'Big Classic', description: '2 Steaks, fromage, crudités', price: 490, category: 'baps-classic' },
  { id: 'bc4', name: 'Chicken Burger', description: 'Poulet pané, fromage, crudités', price: 490, category: 'baps-classic' },
  { id: 'bc5', name: 'The Twist', description: 'Poulet pané, fromage, crudités', price: 590, category: 'baps-classic' },
  { id: 'bc6', name: 'Mix Up', description: 'Poulet pané, steak, fromage, crudités', price: 590, category: 'baps-classic' },
  { id: 'bc7', name: 'Chick\'n\'Crousty', description: 'Poulet pané, galette de pomme de terre, fromage, crudités', price: 550, category: 'baps-classic' },
  { id: 'bc8', name: 'Baps', description: 'Escalope, oeuf, bacon, fromage, crudités', price: 590, category: 'baps-classic' },
];

export const sideOptions = {
  name: 'Boisson & Frites',
  price: 300,
  icon: '🥤🍟'
};
