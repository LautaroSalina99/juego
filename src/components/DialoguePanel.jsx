import React from 'react';
import { useGame } from '../context/GameContext';
import { Package } from 'lucide-react';

const DialoguePanel = () => {
  const { 
    currentNode, 
    availableOptions, 
    selectOption, 
    toggleInventory,
    isInventoryOpen 
  } = useGame();

  const { narration, speaker, options, isMinigame } = currentNode;

  // Si es un minijuego, no mostrar el panel de diálogo normal
  if (isMinigame) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40">
      <div className="bg-gradient-to-t from-black/95 via-black/90 to-black/80 border-t-2 border-electric-blue/50 p-6">
        {/* Speaker name */}
        {speaker && (
          <div className="mb-3">
            <span className="text-electric-blue text-sm font-mono font-bold text-glow">
              {speaker}
            </span>
          </div>
        )}

        {/* Narration text */}
        <div className="mb-4">
          <p className="text-white text-base leading-relaxed font-mono">
            {narration}
          </p>
        </div>

        {/* Options */}
        {availableOptions.length > 0 && (
          <div className="flex flex-col gap-2 mb-4">
            {availableOptions.map((option, index) => (
              <button
                key={option.id || index}
                onClick={() => selectOption(option)}
                className="text-left px-4 py-3 bg-black/60 border border-electric-blue/50 rounded-lg hover:bg-black/80 hover:border-electric-blue hover:scale-[1.02] transition-all duration-200 font-mono text-sm text-white"
              >
                <span className="text-electric-blue mr-2">▶</span>
                {option.text}
              </button>
            ))}
          </div>
        )}

        {/* Botón de inventario */}
        <div className="flex justify-end">
          <button
            onClick={toggleInventory}
            className={`px-4 py-2 rounded-lg font-mono text-sm transition-all duration-200 flex items-center gap-2 ${
              isInventoryOpen
                ? 'bg-electric-blue text-black'
                : 'bg-black/60 border border-electric-blue/50 text-electric-blue hover:bg-black/80'
            }`}
          >
            <Package className="w-4 h-4" />
            Inventario
          </button>
        </div>
      </div>
    </div>
  );
};

export default DialoguePanel;

