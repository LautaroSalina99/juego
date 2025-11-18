import React from 'react';
import { GameProvider, useGame } from './context/GameContext';
import GameScreen from './components/GameScreen';
import DialoguePanel from './components/DialoguePanel';
import InventoryPanel from './components/InventoryPanel';
import SimonGame from './components/SimonGame';
import FrequencyPuzzle from './components/puzzles/FrequencyPuzzle';
import LightsPuzzle from './components/puzzles/LightsPuzzle';

const GameContent = () => {
  const { currentNode, activePuzzle, completePuzzle, closePuzzle } = useGame();
  const { background, isMinigame } = currentNode;

  const renderPuzzle = () => {
    switch (activePuzzle) {
      case 'frequency':
        return <FrequencyPuzzle onComplete={() => completePuzzle('frequency')} onCancel={closePuzzle} />;
      case 'lights':
        return <LightsPuzzle onComplete={() => completePuzzle('lights')} onCancel={closePuzzle} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      {/* Pantalla del juego con fondo */}
      <GameScreen background={background}>
        {/* Efectos adicionales si es necesario */}
      </GameScreen>

      {/* Minijuego de Simón Dice (si está activo) */}
      {isMinigame && currentNode.id === 'simon_game' && (
        <SimonGame />
      )}

      {/* Puzzles modales */}
      {activePuzzle && renderPuzzle()}

      {/* Panel de diálogo (no se muestra durante el minijuego o puzzles) */}
      {!isMinigame && !activePuzzle && <DialoguePanel />}

      {/* Panel de inventario (modal lateral) */}
      <InventoryPanel />

      {/* Indicador de nodo (opcional, para debug) */}
      <div className="absolute top-4 right-4 z-20">
        <div className="bg-black/50 border border-electric-blue/50 rounded px-3 py-1">
          <span className="text-xs text-electric-blue font-mono">
            {currentNode.id}
          </span>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
};

export default App;
