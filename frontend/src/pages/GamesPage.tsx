import React, { useState } from 'react';
import { useAppState } from '../contexts/AppStateContext';
import { SeoMeta } from '../components/common/SeoMeta';
import type { GameCategory } from '../types';
import { 
  Gamepad2, 
  Search, 
  ArrowRight, 
  Sparkles 
} from 'lucide-react';

export const GamesPage: React.FC = () => {
  const { games, contentLoading, navigate, openConsultationModal } = useAppState();
  const [selectedCategory, setSelectedCategory] = useState<GameCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: GameCategory[] = [
    'All',
    'Card Games',
    'Board Games',
    'Casual Games',
    'Multiplayer Games',
    'Game Engines'
  ];

  const filteredGames = games.filter((game) => {
    const matchesCat = selectedCategory === 'All' || game.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      game.title.toLowerCase().includes(q) ||
      game.shortDescription.toLowerCase().includes(q) ||
      game.tagline.toLowerCase().includes(q) ||
      (game.externalId || '').toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <SeoMeta
        title="Games We Build — Multiplayer, Card, Board & Custom Engines"
        description="Explore Oreng's production-ready games and custom game engines. Features Multiplayer Ludo, Card & Rummy Engine, Multiplier Curves, and Bespoke Proprietary Titles."
        keywords="Multiplayer Games, Card Games, Board Games, Ludo Game Engine, Rummy Engine, Crash Multiplier, Custom Game Development"
      />

      <div className="pt-28 sm:pt-36 pb-24 min-h-screen bg-[#07090E] text-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          
          {/* Header Banner */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF5B14]/10 border border-[#FF5B14]/30 text-[#FF782D] text-xs font-bold uppercase tracking-wider">
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>GAME ENGINE CATALOG</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
              Games We Build &amp; Deploy.
            </h1>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              Explore our portfolio of high-concurrency multiplayer titles, certified card engines, and customizable board games engineered for platform ownership.
            </p>
          </div>

          {/* Filters & Search Controls */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            {/* Category Pills (Scrollable on mobile) */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-[#FF5B14] to-[#FF782D] text-white shadow-md shadow-[#FF5B14]/25'
                      : 'bg-[#101420] border border-white/10 text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Box */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search games, engines, specs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#101420] border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5B14] transition"
              />
            </div>
          </div>

          {/* Games Grid */}
          {contentLoading && games.length === 0 ? (
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-4 lg:gap-5">
              {Array.from({ length: 12 }).map((_, idx) => (
                <div key={idx} className="aspect-[3/4] rounded-xl sm:rounded-2xl bg-[#121622] border border-white/10 animate-pulse" />
              ))}
            </div>
          ) : filteredGames.length === 0 ? (
            <div className="text-center py-20 bg-[#121622] rounded-2xl border border-white/10">
              <Gamepad2 className="w-12 h-12 text-gray-500 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white">No games found</h3>
              <p className="text-sm text-gray-400 mt-1">Try refining your search query or selected category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-4 lg:gap-5">
              {filteredGames.map((game) => (
                <div
                  key={game.id}
                  className="rounded-xl sm:rounded-2xl bg-[#121622] border border-white/10 overflow-hidden hover:border-[#FF5B14]/50 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col justify-between group"
                >
                  <div
                    onClick={() => navigate('game-detail', game.slug)}
                    className="cursor-pointer"
                  >
                    {/* Thumbnail & Badges */}
                    <div className="relative aspect-square overflow-hidden bg-[#0B0D14] flex items-center justify-center">
                      <img
                        src={game.thumbnail || game.bannerImage || '/assets/ludo_3d_gameplay.jpg'}
                        alt={game.title}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = '/assets/ludo_3d_gameplay.jpg';
                        }}
                        loading="lazy"
                      />

                      <div className="hidden sm:flex absolute top-2 left-2 flex-wrap gap-1">
                        <span className="px-2 py-0.5 rounded-full bg-[#FF5B14] text-white text-[10px] font-mono font-bold shadow">
                          {game.category}
                        </span>
                      </div>

                      {game.currencies && game.currencies.length > 0 && (
                        <div className="hidden sm:flex absolute top-2 right-2">
                          <span className="px-1.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-amber-400/30 text-amber-300 text-[9px] font-mono">
                            {game.currencies.join(', ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-2 sm:p-3 flex items-center gap-1.5 sm:gap-2">
                    <button
                      onClick={() => navigate('game-detail', game.slug)}
                      className="flex-1 py-1.5 sm:py-2 px-2 rounded-lg sm:rounded-xl bg-gradient-to-r from-[#FF5B14] to-[#FF782D] text-white font-semibold text-[10px] sm:text-xs flex items-center justify-center gap-1 shadow-md shadow-[#FF5B14]/20 hover:opacity-95 transition cursor-pointer"
                    >
                      <span className="sm:hidden">View</span>
                      <span className="hidden sm:inline">Specs</span>
                      <ArrowRight className="w-3 h-3 hidden sm:inline" />
                    </button>

                    <button
                      onClick={() => navigate('request-demo')}
                      className="hidden sm:inline-flex py-2 px-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 text-xs font-medium transition cursor-pointer"
                    >
                      Demo
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Custom Concept Box */}
          <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#171C2B] via-[#121622] to-[#171C2B] border border-white/10 text-center relative overflow-hidden">
            <div className="max-w-2xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5B14]/10 text-[#FF782D] text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>BESPOKE GAME ENGINEERING</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                Don't see your desired game mechanic?
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed">
                Oreng develops custom game logic, proprietary rulesets, and mathematical models for completely novel game ideas with 100% client IP ownership.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => openConsultationModal('Custom Proprietary Game Idea')}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF5B14] to-[#FF782D] text-white font-semibold text-sm shadow-xl shadow-[#FF5B14]/30 hover:opacity-95 transition cursor-pointer"
                >
                  Discuss Your Custom Concept
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};
