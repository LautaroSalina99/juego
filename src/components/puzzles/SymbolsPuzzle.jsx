import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { Shapes, X, CheckCircle, AlertCircle } from 'lucide-react';

const SymbolsPuzzle = ({ onComplete, onCancel }) => {
  const [sequence, setSequence] = useState([]);
  const [error, setError] = useState('');

  // Símbolos disponibles
  const symbols = [
    { id: 'square', name: 'Cuadrado', icon: '■' },
    { id: 'triangle', name: 'Triángulo', icon: '▲' },
    { id: 'circle', name: 'Círculo', icon: '●' },
    { id: 'cross', name: 'Cruz', icon: '✖' },
  ];

  // Secuencia correcta: Cuadrado, Triángulo, Círculo, Cruz, Cuadrado
  // (basado en "el orden de los reactivos en la pared")
  const correctSequence = ['square', 'triangle', 'circle', 'cross', 'square'];

  const handleSymbolClick = (symbolId) => {
    setError('');
    setSequence(prev => {
      const newSequence = [...prev, symbolId];
      
      // Si completó 5 símbolos, verificar
      if (newSequence.length === 5) {
        const isCorrect = JSON.stringify(newSequence) === JSON.stringify(correctSequence);
        if (isCorrect) {
          setTimeout(() => {
            onComplete();
          }, 500);
        } else {
          setError('Secuencia incorrecta. Inténtalo de nuevo.');
          setTimeout(() => {
            setSequence([]);
            setError('');
          }, 2000);
        }
      }
      
      return newSequence;
    });
  };

  const removeLastSymbol = () => {
    if (sequence.length > 0) {
      setSequence(prev => prev.slice(0, -1));
      setError('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-black/90" onClick={onCancel}></div>

      {/* Panel del puzzle */}
      <div className="relative z-50 bg-black/95 border-2 border-electric-blue rounded-lg p-8 max-w-lg w-full mx-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Shapes className="w-6 h-6 text-electric-blue" />
            <h2 className="text-electric-blue text-2xl font-mono font-bold text-glow">
              INTRODUCCIÓN DE SÍMBOLOS SECUENCIALES
            </h2>
          </div>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Instrucciones */}
        <div className="mb-6">
          <p className="text-white text-sm font-mono mb-2">
            El ascensor requiere una secuencia de 5 símbolos. Recuerda el orden de los reactivos en la pared del laboratorio.
          </p>
          <p className="text-gray-400 text-xs font-mono italic mb-4">
            Pista: Observa el orden de los símbolos en la pared (Cuadrado → Triángulo → Círculo → Cruz → Cuadrado)
          </p>
          {error && (
            <div className="flex items-center gap-2 text-danger-red text-sm font-mono mt-2">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}
          {sequence.length > 0 && (
            <div className="text-gray-400 text-xs font-mono mt-2">
              Secuencia: {sequence.length}/5
            </div>
          )}
        </div>

        {/* Símbolos disponibles */}
        <div className="mb-6">
          <div className="text-xs text-gray-400 font-mono mb-3">Haz clic en los símbolos en el orden correcto:</div>
          <div className="grid grid-cols-4 gap-3">
            {symbols.map((symbol) => (
              <button
                key={symbol.id}
                onClick={() => handleSymbolClick(symbol.id)}
                className="bg-black/50 border-2 border-electric-blue/50 rounded-lg p-4 hover:border-electric-blue hover:scale-105 transition-all cursor-pointer"
              >
                <div className="text-4xl text-electric-blue mb-2">{symbol.icon}</div>
                <div className="text-xs text-gray-400 font-mono">{symbol.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Secuencia ingresada */}
        <div className="mb-6">
          <div className="text-xs text-gray-400 font-mono mb-2">Secuencia ingresada:</div>
          <div className="flex gap-2 min-h-[60px] items-center">
            {sequence.length === 0 ? (
              <div className="text-gray-600 text-sm font-mono italic">Vacía</div>
            ) : (
              sequence.map((symbolId, index) => {
                const symbol = symbols.find(s => s.id === symbolId);
                return (
                  <div
                    key={index}
                    className="text-3xl text-electric-blue border-2 border-electric-blue/50 rounded p-2"
                  >
                    {symbol?.icon}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Botón para borrar último */}
        {sequence.length > 0 && (
          <div className="mb-6">
            <button
              onClick={removeLastSymbol}
              className="px-4 py-2 bg-gray-700 text-white rounded font-mono text-sm hover:bg-gray-600 transition-colors"
            >
              Borrar último
            </button>
          </div>
        )}

        {/* Botones */}
        <div className="flex gap-4 justify-end">
          <button
            onClick={onCancel}
            className="px-6 py-2 bg-gray-700 text-white rounded font-mono hover:bg-gray-600 transition-colors"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
};

export default SymbolsPuzzle;

