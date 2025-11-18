import React, { useEffect, useRef, useState } from 'react';
import { useGame } from '../context/GameContext';
import { Eye } from 'lucide-react';

const SimonGame = () => {
  const {
    currentNode,
    navigateToNode,
    simonGameState,
    startSimonGame,
    handleSimonButtonClick,
    setSimonGameState,
  } = useGame();

  const { sequence, playerSequence, isShowingSequence, currentStep, gameStarted } = simonGameState;
  const [isPlayingSequence, setIsPlayingSequence] = useState(false);
  const [error, setError] = useState(false);
  const sequenceIntervalRef = useRef(null);
  const playSequenceTimeoutRef = useRef(null);

  // Limpiar intervalos al desmontar o cambiar de nodo
  useEffect(() => {
    return () => {
      if (sequenceIntervalRef.current) {
        clearInterval(sequenceIntervalRef.current);
      }
      if (playSequenceTimeoutRef.current) {
        clearTimeout(playSequenceTimeoutRef.current);
      }
    };
  }, [currentNode.id]);

  // Verificar si el jugador completó la secuencia
  useEffect(() => {
    if (playerSequence.length === sequence.length && sequence.length === 5 && !isShowingSequence && gameStarted) {
      const isCorrect = JSON.stringify(playerSequence) === JSON.stringify(sequence);
      if (isCorrect) {
        // ¡Victoria! Avanzar al desenlace
        setTimeout(() => {
          navigateToNode('simon_success');
        }, 800);
      } else {
        // Error - mostrar error visual y reiniciar
        setError(true);
        setTimeout(() => {
          setError(false);
          setSimonGameState(prev => ({
            ...prev,
            playerSequence: [],
            gameStarted: false,
          }));
          // Reiniciar el juego automáticamente
          navigateToNode('simon_game');
        }, 1500);
      }
    }
  }, [playerSequence, sequence, navigateToNode, isShowingSequence, gameStarted, setSimonGameState]);

  const getButtonColor = (number) => {
    const colors = {
      1: { bg: 'bg-danger-red', hover: 'hover:bg-red-600', glow: 'shadow-danger-red/50' },
      2: { bg: 'bg-electric-blue', hover: 'hover:bg-blue-500', glow: 'shadow-electric-blue/50' },
      3: { bg: 'bg-toxic-green', hover: 'hover:bg-green-500', glow: 'shadow-toxic-green/50' },
      4: { bg: 'bg-yellow-500', hover: 'hover:bg-yellow-400', glow: 'shadow-yellow-500/50' },
    };
    return colors[number] || colors[1];
  };

  const getButtonLabel = (number) => {
    const labels = {
      1: 'Rojo',
      2: 'Azul',
      3: 'Verde',
      4: 'Amarillo',
    };
    return labels[number] || '';
  };

  const isButtonActive = (number) => {
    return isShowingSequence && currentStep >= 0 && sequence[currentStep] === number;
  };

  const handleButtonClick = (number) => {
    if (!isShowingSequence && gameStarted && !isPlayingSequence) {
      handleSimonButtonClick(number);
    }
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center">
      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-black/90"></div>

      {/* Contenido del minijuego */}
      <div className="relative z-40 w-full max-w-3xl px-4">
        {/* Header con AURA */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <Eye className="w-12 h-12 text-electric-blue animate-pulse mr-3" />
            <h2 className="text-electric-blue text-3xl font-mono font-bold text-glow">
              AURA - PROTOCOLO DE SEGURIDAD
            </h2>
          </div>
          <p className="text-white text-lg font-mono mb-2">
            {isShowingSequence 
              ? 'Memoriza la secuencia de colores...' 
              : gameStarted 
                ? 'Repite la secuencia mostrada' 
                : 'Presiona "Iniciar Secuencia" para comenzar'}
          </p>
          {gameStarted && !isShowingSequence && (
            <p className="text-gray-400 text-sm font-mono">
              Secuencia: {playerSequence.length}/5
            </p>
          )}
          {error && (
            <p className="text-danger-red text-lg font-mono mt-2 animate-pulse">
              ✖ Error - Reiniciando...
            </p>
          )}
        </div>

        {/* Botón para iniciar */}
        {!gameStarted && (
          <div className="text-center mb-8">
            <button
              onClick={() => {
                // Limpiar cualquier intervalo anterior
                if (sequenceIntervalRef.current) {
                  clearInterval(sequenceIntervalRef.current);
                }
                if (playSequenceTimeoutRef.current) {
                  clearTimeout(playSequenceTimeoutRef.current);
                }

                const newSequence = startSimonGame();
                
                // Mostrar la secuencia después de un breve delay
                playSequenceTimeoutRef.current = setTimeout(() => {
                  setIsPlayingSequence(true);
                  setSimonGameState(prev => ({
                    ...prev,
                    isShowingSequence: true,
                    currentStep: 0,
                  }));

                  let step = 0;
                  sequenceIntervalRef.current = setInterval(() => {
                    setSimonGameState(prev => ({
                      ...prev,
                      currentStep: step,
                    }));
                    step++;
                    if (step >= newSequence.length) {
                      clearInterval(sequenceIntervalRef.current);
                      setSimonGameState(prev => ({
                        ...prev,
                        isShowingSequence: false,
                        currentStep: -1,
                      }));
                      setIsPlayingSequence(false);
                    }
                  }, 800);
                }, 1000);
              }}
              className="px-8 py-4 bg-electric-blue text-black font-mono font-bold text-xl rounded-lg hover:bg-electric-blue/80 transition-colors border-2 border-electric-blue border-glow shadow-lg shadow-electric-blue/50"
            >
              Iniciar Secuencia
            </button>
          </div>
        )}

        {/* Grid de botones de colores */}
        <div className="grid grid-cols-2 gap-6 mb-8 max-w-md mx-auto">
          {[1, 2, 3, 4].map((num) => {
            const color = getButtonColor(num);
            const isActive = isButtonActive(num);
            const hasError = error;
            
            return (
              <button
                key={num}
                onClick={() => handleButtonClick(num)}
                disabled={isShowingSequence || isPlayingSequence}
                className={`${color.bg} h-32 rounded-lg font-mono text-xl font-bold transition-all duration-300 border-2 ${
                  isActive
                    ? 'scale-110 brightness-150 ring-4 ring-white shadow-2xl'
                    : hasError && num === playerSequence[playerSequence.length - 1]
                    ? 'scale-95 brightness-75 ring-4 ring-danger-red animate-pulse'
                    : ''
                } ${
                  isShowingSequence || isPlayingSequence
                    ? 'opacity-50 cursor-not-allowed'
                    : `${color.hover} cursor-pointer active:scale-95`
                } ${color.glow} shadow-lg`}
              >
                <div className="text-white drop-shadow-lg">
                  {getButtonLabel(num)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Indicadores visuales */}
        {gameStarted && !isShowingSequence && !error && (
          <div className="text-center">
            <div className="inline-flex items-center gap-2 text-gray-400 text-sm font-mono">
              <div className="w-2 h-2 bg-electric-blue rounded-full animate-pulse"></div>
              <span>Tu turno - Repite la secuencia</span>
            </div>
          </div>
        )}

        {/* Instrucciones */}
        {!gameStarted && !error && (
          <div className="text-center">
            <p className="text-gray-400 text-sm font-mono">
              Deberás memorizar y repetir una secuencia de 5 colores
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SimonGame;
