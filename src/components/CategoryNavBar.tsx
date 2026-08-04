import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CategoryType } from '../types';
import { 
  Search, 
  X, 
  Laptop, 
  Palette, 
  Armchair, 
  Clock, 
  Sparkles, 
  Car, 
  Dumbbell, 
  Layers,
  ChevronRight,
  Tag,
  Sliders,
  CheckCircle2,
  Filter
} from 'lucide-react';

interface CategoryNiche {
  id: string;
  name: string;
  category: CategoryType;
  keywords: string[];
  iconName?: string;
}

const CATEGORY_MAP: { name: CategoryType; icon: React.FC<{ className?: string }>; description: string }[] = [
  { name: 'Electronics & Tech', icon: Laptop, description: 'Smartphones, Laptops, Solar & Cameras' },
  { name: 'Collectibles & Art', icon: Palette, description: 'Fine Art, Coins, Sculptures & Trading Cards' },
  { name: 'Home & Furniture', icon: Armchair, description: 'Hardwood, Mid-Century, Solar & Lighting' },
  { name: 'Vintage & Antiques', icon: Clock, description: 'Vintage Watches, Vinyls, Gramophones & Heritage' },
  { name: 'Fashion & Luxury', icon: Sparkles, description: 'Swiss Watches, Leather Bags & Rare Sneakers' },
  { name: 'Vehicles & Motors', icon: Car, description: 'Bikes, Classic Cars, Parts & EV Charging' },
  { name: 'Sports & Outdoors', icon: Dumbbell, description: 'E-Bikes, Gym Gear, Camping & Memorabilia' },
];

const PRODUCT_NICHES: CategoryNiche[] = [
  // Electronics
  { id: 'n_smartphones', name: 'Smartphones & Mobiles', category: 'Electronics & Tech', keywords: ['phone', 'mobile', 'iphone', 'samsung', 'pixel', 'smartphone'] },
  { id: 'n_laptops', name: 'Laptops & MacBooks', category: 'Electronics & Tech', keywords: ['macbook', 'laptop', 'computer', 'dell', 'thinkpad'] },
  { id: 'n_cameras', name: 'Vintage & Mirrorless Cameras', category: 'Electronics & Tech', keywords: ['camera', 'fujifilm', 'leica', 'canon', 'nikon', 'lens', 'photography'] },
  { id: 'n_solar', name: 'Solar Inverters & Power', category: 'Electronics & Tech', keywords: ['solar', 'inverter', 'battery', 'victron', 'generator', 'panel'] },
  { id: 'n_audio', name: 'Audio & High-End Sound', category: 'Electronics & Tech', keywords: ['audio', 'speakers', 'headphones', 'sound', 'amplifier'] },

  // Collectibles & Art
  { id: 'n_art', name: 'Fine Art & Paintings', category: 'Collectibles & Art', keywords: ['art', 'painting', 'canvas', 'sculpture', 'gallery'] },
  { id: 'n_coins', name: 'Rare Coins & Currency', category: 'Collectibles & Art', keywords: ['coin', 'gold', 'currency', 'sovereign', 'krugerrand', 'numismatic'] },
  { id: 'n_comics', name: 'Comics & Trading Cards', category: 'Collectibles & Art', keywords: ['comic', 'card', 'pokemon', 'marvel', 'dc'] },
  
  // Home & Furniture
  { id: 'n_furniture', name: 'Mid-Century & Teak Furniture', category: 'Home & Furniture', keywords: ['chair', 'table', 'furniture', 'teak', 'sofa', 'wood'] },
  { id: 'n_lighting', name: 'Designer & Brass Lighting', category: 'Home & Furniture', keywords: ['light', 'lamp', 'chandelier', 'brass'] },

  // Vintage & Antiques
  { id: 'n_v_watches', name: 'Vintage Pocket & Wristwatches', category: 'Vintage & Antiques', keywords: ['watch', 'pocket watch', 'omega', 'rolex', 'vintage watch', 'seiko'] },
  { id: 'n_vinyl', name: 'Vinyl Records & Gramophones', category: 'Vintage & Antiques', keywords: ['vinyl', 'record', 'gramophone', 'turntable', 'audio'] },

  // Fashion & Luxury
  { id: 'n_luxury_watches', name: 'Swiss Luxury Watches', category: 'Fashion & Luxury', keywords: ['rolex', 'omega', 'patek', 'tag heuer', 'chronograph'] },
  { id: 'n_handbags', name: 'Designer Leather Bags', category: 'Fashion & Luxury', keywords: ['bag', 'handbag', 'louis vuitton', 'gucci', 'leather'] },

  // Vehicles & Motors
  { id: 'n_auto_parts', name: 'Motorcycles & Auto Parts', category: 'Vehicles & Motors', keywords: ['motorcycle', 'car', 'part', 'engine', 'wheel', 'bmw'] },

  // Sports & Outdoors
  { id: 'n_bikes', name: 'Bicycles & E-Bikes', category: 'Sports & Outdoors', keywords: ['bike', 'bicycle', 'e-bike', 'cycling', 'trek'] },
  { id: 'n_gym', name: 'Fitness & Gym Gear', category: 'Sports & Outdoors', keywords: ['gym', 'fitness', 'weights', 'bench', 'treadmill'] },
];

export const CategoryNavBar: React.FC = () => {
  const { theme, filters, setFilters, items } = useApp();
  const [categorySearchQuery, setCategorySearchQuery] = useState('');
  const [selectedNicheId, setSelectedNicheId] = useState<string | null>(null);

  // Compute total counts per category from current items
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: items.length };
    items.forEach(item => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, [items]);

  // Filtered categories based on search input
  const filteredCategories = useMemo(() => {
    if (!categorySearchQuery.trim()) return CATEGORY_MAP;
    const q = categorySearchQuery.toLowerCase();
    return CATEGORY_MAP.filter(cat => 
      cat.name.toLowerCase().includes(q) ||
      cat.description.toLowerCase().includes(q) ||
      PRODUCT_NICHES.some(n => n.category === cat.name && (
        n.name.toLowerCase().includes(q) || 
        n.keywords.some(k => k.includes(q))
      ))
    );
  }, [categorySearchQuery]);

  // Filtered product niches based on selected category & search input
  const availableNiches = useMemo(() => {
    let list = PRODUCT_NICHES;

    // Filter by selected category if not 'All'
    if (filters.category !== 'All') {
      list = list.filter(n => n.category === filters.category);
    }

    // Filter by search query if typed
    if (categorySearchQuery.trim()) {
      const q = categorySearchQuery.toLowerCase();
      list = list.filter(n => 
        n.name.toLowerCase().includes(q) || 
        n.keywords.some(k => k.includes(q)) ||
        n.category.toLowerCase().includes(q)
      );
    }

    return list;
  }, [filters.category, categorySearchQuery]);

  const handleSelectCategory = (categoryName: CategoryType | 'All') => {
    setSelectedNicheId(null);
    setFilters(f => ({ 
      ...f, 
      category: categoryName 
    }));
  };

  const handleSelectNiche = (niche: CategoryNiche) => {
    if (selectedNicheId === niche.id) {
      // Toggle off niche
      setSelectedNicheId(null);
      setFilters(f => ({ ...f, searchQuery: '' }));
    } else {
      setSelectedNicheId(niche.id);
      // Auto set main category and apply primary keyword to search query for seamless grid filtering
      setFilters(f => ({
        ...f,
        category: niche.category,
        searchQuery: niche.keywords[0] || niche.name.split(' ')[0]
      }));
    }
  };

  const handleClearCategorySearch = () => {
    setCategorySearchQuery('');
  };

  return (
    <div className={`border-b py-3 px-4 transition-colors ${
      theme === 'light' ? 'bg-white border-slate-200 text-slate-900' : 'bg-[#121216] border-white/5 text-white'
    }`}>
      <div className="max-w-7xl mx-auto space-y-3">
        
        {/* Header Bar with Category Search Input */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          
          {/* Label */}
          <div className="flex items-center space-x-2 shrink-0">
            <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center justify-center">
              <Layers className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className={`text-xs font-bold tracking-wide block ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Niche Explorer</span>
              <span className={`text-[10px] block ${theme === 'light' ? 'text-slate-500' : 'text-white/40'}`}>Drill down into product categories</span>
            </div>
          </div>

          {/* Quick Category Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${theme === 'light' ? 'text-slate-400' : 'text-white/40'}`} />
            <input
              type="text"
              value={categorySearchQuery}
              onChange={(e) => setCategorySearchQuery(e.target.value)}
              placeholder="Filter categories or niches (e.g., Electronics, Furniture, Cameras...)"
              className={`w-full text-xs pl-8 pr-8 py-1.5 rounded-xl border focus:outline-none transition-all font-medium ${
                theme === 'light'
                  ? 'bg-slate-100 text-slate-900 placeholder-slate-400 border-slate-300 focus:border-amber-500 focus:bg-white'
                  : 'bg-[#1A1A20] text-slate-100 placeholder-white/30 border-white/10 focus:border-amber-500/50'
              }`}
            />
            {categorySearchQuery && (
              <button 
                onClick={handleClearCategorySearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-0.5 rounded-full"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Active Filter State Badge */}
          {(filters.category !== 'All' || selectedNicheId) && (
            <div className="flex items-center space-x-2 shrink-0">
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Active: {filters.category}</span>
                {selectedNicheId && (
                  <span className="text-amber-200 font-mono text-[11px]">
                    ({PRODUCT_NICHES.find(n => n.id === selectedNicheId)?.name})
                  </span>
                )}
              </span>
              <button
                onClick={() => {
                  setSelectedNicheId(null);
                  setFilters(f => ({ ...f, category: 'All', searchQuery: '' }));
                }}
                className="text-[11px] text-slate-400 hover:text-white underline"
              >
                Clear Niche
              </button>
            </div>
          )}

        </div>

        {/* Primary Main Category Pills Bar */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          {/* 'All Categories' Pill */}
          <button
            onClick={() => handleSelectCategory('All')}
            className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap border transition-all flex items-center space-x-1.5 ${
              filters.category === 'All' && !selectedNicheId
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20 font-black'
                : theme === 'light'
                  ? 'bg-slate-100 text-slate-700 hover:text-slate-900 border-slate-300'
                  : 'bg-[#1C1C21] text-white/70 hover:text-white border-white/5 hover:border-white/20'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            <span>All Categories</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
              filters.category === 'All' && !selectedNicheId 
                ? 'bg-slate-950/20 text-slate-950' 
                : theme === 'light' ? 'bg-slate-200 text-slate-600' : 'bg-white/10 text-white/50'
            }`}>
              {categoryCounts['All'] || 0}
            </span>
          </button>

          {/* Individual Category Buttons */}
          {filteredCategories.map(cat => {
            const Icon = cat.icon;
            const isSelected = filters.category === cat.name;
            const count = categoryCounts[cat.name] || 0;

            return (
              <button
                key={cat.name}
                onClick={() => handleSelectCategory(cat.name)}
                className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap border transition-all flex items-center space-x-1.5 ${
                  isSelected
                    ? theme === 'light'
                      ? 'bg-amber-100 text-amber-900 border-amber-400 font-bold shadow-sm'
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold shadow-sm'
                    : theme === 'light'
                      ? 'bg-slate-100 text-slate-700 hover:text-slate-900 border-slate-300'
                      : 'bg-[#1C1C21] text-white/70 hover:text-white border-white/5 hover:border-white/20'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? (theme === 'light' ? 'text-amber-700' : 'text-amber-400') : (theme === 'light' ? 'text-slate-500' : 'text-white/40')}`} />
                <span>{cat.name}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  isSelected 
                    ? (theme === 'light' ? 'bg-amber-200 text-amber-900 font-bold' : 'bg-amber-400/20 text-amber-300 font-bold') 
                    : (theme === 'light' ? 'bg-slate-200 text-slate-600' : 'bg-white/10 text-white/50')
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Subcategory Niche Drill-Down Chips Strip */}
        {availableNiches.length > 0 && (
          <div className="pt-2 border-t border-white/5 flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-[10px] font-black uppercase tracking-widest text-white/30 flex items-center space-x-1 shrink-0">
              <Tag className="w-3 h-3 text-amber-400" />
              <span>Specific Niches:</span>
            </span>

            {availableNiches.map(niche => {
              const isActive = selectedNicheId === niche.id;
              return (
                <button
                  key={niche.id}
                  onClick={() => handleSelectNiche(niche)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap border transition-all flex items-center space-x-1.5 ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 border-amber-400 font-black shadow-md'
                      : 'bg-[#18181D] hover:bg-[#202027] text-white/80 hover:text-white border-white/10'
                  }`}
                >
                  <span>{niche.name}</span>
                  {isActive ? (
                    <X className="w-3 h-3" />
                  ) : (
                    <ChevronRight className="w-3 h-3 opacity-40" />
                  )}
                </button>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
