import React, { useState, useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import { Lightbulb, X, CheckCircle } from 'lucide-react';

const LightsPuzzle = ({ onComplete, onCancel }) => {
  const [pattern, setPattern] = useState([]);
  const [playerSequence, setPlayerSequence] = useState([]);
  const [isShowingPattern, setIsShowingPattern] = useState(true);
  const [error, setError] = useState('');

  // Generar patrón aleatorio de 9 posiciones (algunas se iluminan)
  useEffect(() => {
    // Patrón correcto: posiciones 1, 5, 9, 7, 3 (1-indexed, convertido a 0-indexed)
    const correctPattern = [0, 4, 8, 6, 2]; // L1, L5, L9, L7, L3
    setPattern(correctPattern);
    
    // Mostrar el patrón por 3 segundos
    const timer = setTimeout(() => {
      setIsShowingPattern(false);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);

  const handleButtonClick = (index) => {
    if (isShowingPattern) return;
    
    setPlayerSequence(prev => {
      const newSequence = [...prev, index];
      
      // Si completó 5 clics, verificar el orden exacto
      if (newSequence.length === 5) {
        const isCorrect = JSON.stringify(newSequence) === JSON.stringify(pattern);
        if (isCorrect) {
          setTimeout(() => {
            onComplete();
          }, 500);
        } else {
          setError('Patrón incorrecto. Reiniciando...');
          setTimeout(() => {
            setPlayerSequence([]);
            setError('');
            setIsShowingPattern(true);
            setTimeout(() => {
              setIsShowingPattern(false);
            }, 3000);
          }, 1500);
        }
      }
      
      return newSequence;
    });
  };

  const isButtonActive = (index) => {
    if (isShowingPattern) {
      return pattern.includes(index);
    }
    return playerSequence.includes(index);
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
            <Lightbulb className="w-6 h-6 text-electric-blue" />
            <h2 className="text-electric-blue text-2xl font-mono font-bold text-glow">
              ACTIVACIÓN DE PATRÓN DE LUCES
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
            {isShowingPattern 
              ? 'Observa el patrón de luces que se muestra...' 
              : 'Repite el patrón de luces haciendo clic en los botones en el orden correcto.'}
          </p>
          {error && (
            <div className="text-danger-red text-sm font-mono mt-2">{error}</div>
          )}
          {!isShowingPattern && playerSequence.length > 0 && (
            <div className="text-gray-400 text-xs font-mono mt-2">
              Secuencia: {playerSequence.length}/5
            </div>
          )}
        </div>

        {/* Grid de luces 3x3 */}
        <div className="mb-6 flex justify-center">
          <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 9 }, (_, i) => (
              <button
                key={i}
                onClick={() => handleButtonClick(i)}
                disabled={isShowingPattern}
                className={`w-20 h-20 rounded-lg border-2 transition-all duration-200 ${
                  isButtonActive(i)
                    ? 'bg-electric-blue border-electric-blue scale-110 shadow-lg shadow-electric-blue/50'
                    : 'bg-gray-800 border-gray-600 hover:border-electric-blue/50'
                } ${
                  isShowingPattern ? 'cursor-default' : 'cursor-pointer hover:scale-105'
                }`}
              >
                <div className="text-xs font-mono text-white">L{i + 1}</div>
              </button>
            ))}
          </div>
        </div>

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

export default LightsPuzzle;

