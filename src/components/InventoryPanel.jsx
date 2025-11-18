import React from 'react';
import { X, Cable, CreditCard, Hammer, FlaskConical, Hash } from 'lucide-react';
import { useGame } from '../context/GameContext';

const InventoryPanel = () => {
  const { inventory, isInventoryOpen, toggleInventory } = useGame();

  const getItemIcon = (itemId) => {
    const iconMap = {
      cable: Cable,
      card: CreditCard,
      hammer: Hammer,
      chemical: FlaskConical,
      hex_hint_1: Hash,
      hex_hint_2: Hash,
    };
    const Icon = iconMap[itemId] || Cable;
    return <Icon className="w-6 h-6" />;
  };

  if (!isInventoryOpen) return null;

  return (
    <>
      {/* Overlay oscuro */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity duration-300"
        onClick={toggleInventory}
      ></div>

      {/* Panel lateral */}
      <div className="fixed right-0 top-0 h-full w-80 bg-gradient-to-l from-black/95 via-black/90 to-black/95 border-l-2 border-electric-blue z-50 transform transition-transform duration-300 ease-in-out">
        <div className="p-6 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-electric-blue text-xl font-mono font-bold text-glow">
              INVENTARIO
            </h2>
            <button
              onClick={toggleInventory}
              className="text-electric-blue hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Inventario items */}
          <div className="flex-1 overflow-y-auto">
            {inventory.length === 0 ? (
              <div className="text-gray-500 text-center py-8 font-mono">
                <p className="text-sm">El inventario está vacío</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {inventory.map((item) => (
                  <div
                    key={item.id}
                    className="bg-black/60 border border-electric-blue/50 rounded-lg p-4 hover:border-electric-blue transition-all cursor-pointer group"
                  >
                    <div className="flex flex-col items-center">
                      <div className="text-electric-blue mb-2 group-hover:scale-110 transition-transform">
                        {getItemIcon(item.id)}
                      </div>
                      <div className="text-xs text-gray-300 text-center font-mono">
                        {item.name}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="mt-4 pt-4 border-t border-electric-blue/30">
            <p className="text-xs text-gray-500 font-mono text-center">
              Sujeto 09 - Sistema de Almacenamiento
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default InventoryPanel;

