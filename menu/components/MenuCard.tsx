
import React from 'react';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}

const MenuCard: React.FC<MenuCardProps> = ({ item, onAdd }) => {
  return (
    <div 
      className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl flex flex-col justify-between hover:border-yellow-500/50 transition-colors group cursor-pointer"
      onClick={() => onAdd(item)}
    >
      <div>
        <div className="flex justify-between items-start gap-2">
          <h3 className="text-lg font-bold brand-font tracking-wide group-hover:text-yellow-400 transition-colors uppercase">
            {item.name}
          </h3>
          {item.quantity && (
            <span className="bg-yellow-500 text-black text-[10px] px-1.5 py-0.5 rounded-full font-bold">
              {item.quantity}
            </span>
          )}
        </div>
        {item.description && (
          <p className="text-zinc-400 text-sm mt-1 leading-tight line-clamp-2">
            {item.description}
          </p>
        )}
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <span className="text-yellow-500 font-bold text-lg brand-font">
          {item.price} <span className="text-sm">DA</span>
        </span>
        <button 
          className="bg-zinc-800 group-hover:bg-yellow-500 group-hover:text-black p-2 rounded-lg transition-all"
          aria-label="Add to order"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        </button>
      </div>
    </div>
  );
};

export default MenuCard;
