import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { Hash, X, CheckCircle, AlertCircle } from 'lucide-react';

const HexPuzzle = ({ onComplete, onCancel }) => {
  const { hasItem, inventory } = useGame();
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  // El código correcto se construye de las pistas
  // Pista 1: "B2" (del Puzle 4 - Frecuencia)
  // Pista 2: "C4" (del Puzle 5 - Energía)
  // Pista 3: "F7" (encontrada en la terminal)
  // El código completo es: B2C4F7 (5 dígitos según especificación, pero usaremos 6 para mantener consistencia)
  // O si son 5 dígitos: B2C4F (usando las primeras 2 pistas + último de la tercera)
  const getCorrectCode = () => {
    const hexHint1 = inventory.find(item => item.id === 'hex_hint_1');
    const hexHint2 = inventory.find(item => item.id === 'hex_hint_2');
    
    if (hexHint1 && hexHint2) {
      // Combinar las pistas: B2 + C4 + F7 = B2C4F7 (6 dígitos)
      // Pero según especificación son 5 dígitos, así que: B2C4F
      return 'B2C4F';
    }
    // Sin ambas pistas, no puede resolverlo
    return null;
  };

  const correctCode = getCorrectCode();
  const hasHint1 = hasItem('hex_hint_1');
  const hasHint2 = hasItem('hex_hint_2');

  const handleSubmit = () => {
    const upperInput = input.toUpperCase().trim();
    
    if (!hasHint1 || !hasHint2) {
      setError('Necesitas ambas Pistas Hexadecimales (#1 y #2) para resolver este código.');
      return;
    }

    if (upperInput.length !== 5) {
      setError('El código debe tener 5 caracteres hexadecimales.');
      return;
    }

    if (!/^[0-9A-F]{5}$/.test(upperInput)) {
      setError('El código solo puede contener números y letras A-F.');
      return;
    }

    if (upperInput === correctCode) {
      setError('');
      onComplete();
    } else {
      setError('Código incorrecto. Verifica las pistas encontradas.');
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
            <Hash className="w-6 h-6 text-electric-blue" />
            <h2 className="text-electric-blue text-2xl font-mono font-bold text-glow">
              DECODIFICACIÓN HEXADECIMAL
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
          <p className="text-white text-sm font-mono mb-4">
            La terminal requiere un código de destino de 5 dígitos hexadecimales. Combina las pistas encontradas para deducir la secuencia correcta usando una progresión lógica.
          </p>
          
          {/* Pistas disponibles */}
          <div className="bg-black/50 border border-electric-blue/50 rounded p-4 mb-4">
            <div className="text-xs text-gray-400 font-mono mb-2">Pistas disponibles:</div>
            <div className="space-y-2 text-sm font-mono">
              {hasHint1 ? (
                <div className="flex items-center gap-2 text-toxic-green">
                  <CheckCircle className="w-4 h-4" />
                  <span>Pista Hexadecimal #1: B2</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-gray-500">
                  <AlertCircle className="w-4 h-4" />
                  <span>Pista Hexadecimal #1: No encontrada</span>
                </div>
              )}
              {hasHint2 ? (
                <div className="flex items-center gap-2 text-toxic-green">
                  <CheckCircle className="w-4 h-4" />
                  <span>Pista Hexadecimal #2: C4</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-gray-500">
                  <AlertCircle className="w-4 h-4" />
                  <span>Pista Hexadecimal #2: No encontrada</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-electric-blue">
                <span>Pista #3: F7 (encontrada en la terminal)</span>
              </div>
              <div className="text-xs text-gray-400 mt-2 italic">
                Pista: Combina las pistas en orden (#1 + #2 + último dígito de #3)
              </div>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="mb-6">
          <label className="block text-sm font-mono text-gray-400 mb-2">
            Código Hexadecimal (5 caracteres):
          </label>
          <input
            type="text"
            value={input}
            onChange={(e) => {
              const value = e.target.value.toUpperCase().replace(/[^0-9A-F]/g, '').slice(0, 5);
              setInput(value);
              setError('');
            }}
            placeholder="B2C4F"
            className="w-full px-4 py-3 bg-black/50 border border-electric-blue/50 rounded font-mono text-electric-blue text-center text-xl focus:outline-none focus:border-electric-blue"
            maxLength={5}
          />
          {error && (
            <div className="mt-2 flex items-center gap-2 text-danger-red text-sm font-mono">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Botones */}
        <div className="flex gap-4 justify-end">
          <button
            onClick={onCancel}
            className="px-6 py-2 bg-gray-700 text-white rounded font-mono hover:bg-gray-600 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={!hasHint1 || !hasHint2 || input.length !== 5}
            className={`px-6 py-2 rounded font-mono transition-colors ${
              hasHint1 && hasHint2 && input.length === 5
                ? 'bg-electric-blue text-black hover:bg-electric-blue/80'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            Verificar
          </button>
        </div>
      </div>
    </div>
  );
};

export default HexPuzzle;

