import React, { useState, useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import { Radio, X, CheckCircle } from 'lucide-react';

const FrequencyPuzzle = ({ onComplete, onCancel }) => {
  const { addToInventory } = useGame();
  const [slider1, setSlider1] = useState(50);
  const [slider2, setSlider2] = useState(50);
  const [isAligned, setIsAligned] = useState(false);
  const [tolerance] = useState(5); // Tolerancia de alineación

  // Frecuencias objetivo (aleatorias pero fijas para esta sesión)
  const [target1] = useState(() => Math.floor(Math.random() * 40) + 30); // 30-70
  const [target2] = useState(() => Math.floor(Math.random() * 40) + 30); // 30-70

  useEffect(() => {
    const diff1 = Math.abs(slider1 - target1);
    const diff2 = Math.abs(slider2 - target2);
    
    if (diff1 <= tolerance && diff2 <= tolerance) {
      setIsAligned(true);
    } else {
      setIsAligned(false);
    }
  }, [slider1, slider2, target1, target2, tolerance]);

  const handleComplete = () => {
    if (isAligned) {
      addToInventory({ id: 'hex_hint_1', name: 'Pista Hexadecimal #1' });
      onComplete();
    }
  };

  // Generar onda visual
  const generateWave = (value, isTarget = false) => {
    const frequency = value / 10;
    const amplitude = 30;
    const points = [];
    for (let i = 0; i <= 200; i++) {
      const x = i;
      const y = 50 + Math.sin((i / 200) * Math.PI * 2 * frequency) * amplitude;
      points.push(`${x},${y}`);
    }
    return points.join(' ');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-black/90" onClick={onCancel}></div>

      {/* Panel del puzzle */}
      <div className="relative z-50 bg-black/95 border-2 border-electric-blue rounded-lg p-8 max-w-2xl w-full mx-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Radio className="w-6 h-6 text-electric-blue" />
            <h2 className="text-electric-blue text-2xl font-mono font-bold text-glow">
              SINTONIZACIÓN DE FRECUENCIA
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
            Una señal de interferencia está bloqueando las comunicaciones. Ajusta los dos controles de frecuencia para alinear las ondas y anular el jammer.
          </p>
          {isAligned && (
            <div className="flex items-center gap-2 text-toxic-green text-sm font-mono mt-2">
              <CheckCircle className="w-4 h-4" />
              <span>Frecuencias alineadas</span>
            </div>
          )}
        </div>

        {/* Visualización de ondas */}
        <div className="mb-6 space-y-4">
          {/* Onda 1 */}
          <div className="bg-black/50 border border-electric-blue/50 rounded p-4">
            <div className="text-xs text-gray-400 font-mono mb-2">Frecuencia 1</div>
            <svg width="100%" height="100" className="overflow-visible">
              <polyline
                points={generateWave(slider1)}
                fill="none"
                stroke={isAligned && Math.abs(slider1 - target1) <= tolerance ? "#39FF14" : "#00D9FF"}
                strokeWidth="2"
              />
              <polyline
                points={generateWave(target1, true)}
                fill="none"
                stroke="#FF0040"
                strokeWidth="1"
                strokeDasharray="5,5"
                opacity="0.5"
              />
            </svg>
            <input
              type="range"
              min="0"
              max="100"
              value={slider1}
              onChange={(e) => setSlider1(Number(e.target.value))}
              className="w-full mt-2 accent-electric-blue"
            />
            <div className="text-xs text-gray-400 font-mono mt-1 text-center">
              Valor: {slider1}
            </div>
          </div>

          {/* Onda 2 */}
          <div className="bg-black/50 border border-electric-blue/50 rounded p-4">
            <div className="text-xs text-gray-400 font-mono mb-2">Frecuencia 2</div>
            <svg width="100%" height="100" className="overflow-visible">
              <polyline
                points={generateWave(slider2)}
                fill="none"
                stroke={isAligned && Math.abs(slider2 - target2) <= tolerance ? "#39FF14" : "#00D9FF"}
                strokeWidth="2"
              />
              <polyline
                points={generateWave(target2, true)}
                fill="none"
                stroke="#FF0040"
                strokeWidth="1"
                strokeDasharray="5,5"
                opacity="0.5"
              />
            </svg>
            <input
              type="range"
              min="0"
              max="100"
              value={slider2}
              onChange={(e) => setSlider2(Number(e.target.value))}
              className="w-full mt-2 accent-electric-blue"
            />
            <div className="text-xs text-gray-400 font-mono mt-1 text-center">
              Valor: {slider2}
            </div>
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
          <button
            onClick={handleComplete}
            disabled={!isAligned}
            className={`px-6 py-2 rounded font-mono transition-colors ${
              isAligned
                ? 'bg-electric-blue text-black hover:bg-electric-blue/80'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
};

export default FrequencyPuzzle;

