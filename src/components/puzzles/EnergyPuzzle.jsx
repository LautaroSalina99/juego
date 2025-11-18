import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { Zap, X, RotateCw, CheckCircle } from 'lucide-react';

const EnergyPuzzle = ({ onComplete, onCancel }) => {
  const { addToInventory } = useGame();
  const [grid, setGrid] = useState(() => {
    // Crear una cuadrícula 5x5 con segmentos rotables
    // Cada celda tiene un valor de rotación (0, 90, 180, 270)
    const initialGrid = Array(5).fill(null).map(() => 
      Array(5).fill(null).map(() => ({
        rotation: Math.floor(Math.random() * 4) * 90,
        connections: [1, 1, 1, 1], // top, right, bottom, left - todas conectadas por defecto
      }))
    );
    
    return initialGrid;
  });

  const [startPos] = useState({ row: 0, col: 0 });
  const [endPos] = useState({ row: 4, col: 4 });

  const rotateCell = (row, col) => {
    setGrid(prev => {
      const newGrid = prev.map(r => r.map(c => ({ ...c })));
      newGrid[row][col].rotation = (newGrid[row][col].rotation + 90) % 360;
      return newGrid;
    });
  };

  const getCellConnections = (row, col) => {
    const cell = grid[row][col];
    const rotation = cell.rotation;
    // Rotar las conexiones según la rotación
    const rotated = [...cell.connections];
    const steps = rotation / 90;
    for (let i = 0; i < steps; i++) {
      rotated.push(rotated.shift());
    }
    return rotated;
  };

  const checkPath = () => {
    // BFS simple para verificar si hay un camino de inicio a fin
    // Para simplificar, verificamos que haya al menos una conexión continua
    // desde inicio hasta fin
    const visited = Array(5).fill(null).map(() => Array(5).fill(false));
    const queue = [{ row: startPos.row, col: startPos.col }];
    visited[startPos.row][startPos.col] = true;

    const directions = [
      [-1, 0], // top
      [0, 1],  // right
      [1, 0],  // bottom
      [0, -1], // left
    ];

    while (queue.length > 0) {
      const { row, col } = queue.shift();
      
      if (row === endPos.row && col === endPos.col) {
        return true;
      }

      const connections = getCellConnections(row, col);
      
      connections.forEach((connected, dir) => {
        if (connected) {
          const [dr, dc] = directions[dir];
          const newRow = row + dr;
          const newCol = col + dc;
          
          if (newRow >= 0 && newRow < 5 && newCol >= 0 && newCol < 5 && !visited[newRow][newCol]) {
            // Verificar que la celda vecina también tiene conexión hacia esta
            const neighborConnections = getCellConnections(newRow, newCol);
            const oppositeDir = (dir + 2) % 4;
            if (neighborConnections[oppositeDir]) {
              visited[newRow][newCol] = true;
              queue.push({ row: newRow, col: newCol });
            }
          }
        }
      });
    }
    
    return false;
  };

  const handleComplete = () => {
    if (checkPath()) {
      // Otorgar la Pista Hexadecimal #2
      addToInventory({ id: 'hex_hint_2', name: 'Pista Hexadecimal #2' });
      onComplete();
    }
  };

  const renderCell = (row, col) => {
    const connections = getCellConnections(row, col);
    const isStart = row === startPos.row && col === startPos.col;
    const isEnd = row === endPos.row && col === endPos.col;
    const hasPath = checkPath();

    return (
      <div
        key={`${row}-${col}`}
        className={`relative w-14 h-14 border-2 ${
          isStart ? 'border-toxic-green' : isEnd ? 'border-danger-red' : 'border-electric-blue/50'
        } rounded cursor-pointer hover:border-electric-blue transition-all`}
        onClick={() => rotateCell(row, col)}
      >
        {/* Indicadores de entrada/salida */}
        {isStart && (
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-toxic-green rounded-full"></div>
        )}
        {isEnd && (
          <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-danger-red rounded-full"></div>
        )}

        {/* Conexiones visuales */}
        <svg className="absolute inset-0 w-full h-full">
          {/* Top */}
          {connections[0] && (
            <line x1="32" y1="0" x2="32" y2="16" stroke="#00D9FF" strokeWidth="2" />
          )}
          {/* Right */}
          {connections[1] && (
            <line x1="48" y1="32" x2="64" y2="32" stroke="#00D9FF" strokeWidth="2" />
          )}
          {/* Bottom */}
          {connections[2] && (
            <line x1="32" y1="48" x2="32" y2="64" stroke="#00D9FF" strokeWidth="2" />
          )}
          {/* Left */}
          {connections[3] && (
            <line x1="0" y1="32" x2="16" y2="32" stroke="#00D9FF" strokeWidth="2" />
          )}
        </svg>

        {/* Icono de rotación */}
        <div className="absolute bottom-1 right-1">
          <RotateCw className="w-3 h-3 text-gray-500" />
        </div>
      </div>
    );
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
            <Zap className="w-6 h-6 text-electric-blue" />
            <h2 className="text-electric-blue text-2xl font-mono font-bold text-glow">
              REENRUTAMIENTO DE ENERGÍA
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
            El servidor está bloqueado. Rota los segmentos de la cuadrícula para crear un camino de energía desde la entrada (verde) hasta la salida (roja).
          </p>
          <p className="text-gray-400 text-xs font-mono">
            Click en una celda para rotarla 90 grados.
          </p>
          {checkPath() && (
            <div className="flex items-center gap-2 text-toxic-green text-sm font-mono mt-2">
              <CheckCircle className="w-4 h-4" />
              <span>Camino conectado</span>
            </div>
          )}
        </div>

        {/* Grid */}
        <div className="mb-6 flex justify-center">
          <div className="grid grid-cols-5 gap-2">
            {grid.map((row, rowIdx) =>
              row.map((_, colIdx) => renderCell(rowIdx, colIdx))
            )}
          </div>
        </div>

        {/* Leyenda */}
        <div className="mb-6 flex gap-4 justify-center text-xs font-mono">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-toxic-green rounded-full"></div>
            <span className="text-gray-400">Entrada</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-danger-red rounded-full"></div>
            <span className="text-gray-400">Salida</span>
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
            disabled={!checkPath()}
            className={`px-6 py-2 rounded font-mono transition-colors ${
              checkPath()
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

export default EnergyPuzzle;

