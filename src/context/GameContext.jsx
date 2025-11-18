import React, { createContext, useContext, useState, useCallback } from 'react';
import { getNode, getAvailableOptions, storyNodes } from '../data/storyNodes';

const GameContext = createContext();

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};

export const GameProvider = ({ children }) => {
  const [currentNodeId, setCurrentNodeId] = useState('start');
  const [inventory, setInventory] = useState([]);
  const [isInventoryOpen, setIsInventoryOpen] = useState(false);
  const [activePuzzle, setActivePuzzle] = useState(null);
  
  // Estado para el minijuego de Simón Dice (versión simplificada)
  const [simonGameState, setSimonGameState] = useState({
    isActive: false,
    sequence: [],
    playerSequence: [],
    isShowingSequence: false,
    currentStep: 0,
    gameStarted: false,
  });

  const currentNode = getNode(currentNodeId);
  const availableOptions = getAvailableOptions(currentNode, { inventory });

  const addToInventory = useCallback((item) => {
    setInventory((prev) => {
      if (prev.find((i) => i.id === item.id)) return prev;
      return [...prev, item];
    });
  }, []);

  const removeFromInventory = useCallback((itemId) => {
    setInventory((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  const hasItem = useCallback((itemId) => {
    return inventory.some((item) => item.id === itemId);
  }, [inventory]);

  // Funciones para el minijuego de Simón Dice (definidas ANTES de navigateToNode)
  const resetSimonGameCompletely = useCallback(() => {
    setSimonGameState({
      isActive: false,
      sequence: [],
      playerSequence: [],
      isShowingSequence: false,
      currentStep: 0,
      gameStarted: false,
    });
  }, []);

  const resetSimonGame = useCallback(() => {
    setSimonGameState({
      isActive: false,
      sequence: [],
      playerSequence: [],
      isShowingSequence: false,
      currentStep: 0,
      gameStarted: false,
    });
  }, []);

  const navigateToNode = useCallback((nodeId, option = null) => {
    // Si la opción tiene una acción, ejecutarla
    if (option && option.action) {
      const gameState = { inventory };
      const updateState = {
        addToInventory,
        removeFromInventory,
      };
      option.action(gameState, updateState);
    }
    
    setCurrentNodeId(nodeId);
    setActivePuzzle(null); // Cerrar cualquier puzzle activo
  }, [inventory, addToInventory, removeFromInventory]);

  const openPuzzle = useCallback((puzzleType) => {
    setActivePuzzle(puzzleType);
  }, []);

  const closePuzzle = useCallback(() => {
    setActivePuzzle(null);
  }, []);

  const completePuzzle = useCallback((puzzleType) => {
    setActivePuzzle(null);
    // Navegar al nodo de éxito correspondiente
    const successNodes = {
      frequency: 'frequency_solved',
      lights: 'lights_solved',
    };
    if (successNodes[puzzleType]) {
      navigateToNode(successNodes[puzzleType]);
    }
  }, [navigateToNode]);

  const selectOption = useCallback((option) => {
    if (option.nextNode) {
      const nextNode = getNode(option.nextNode);
      // Si el siguiente nodo es un puzzle, abrirlo en lugar de navegar
      if (nextNode.isPuzzle) {
        openPuzzle(nextNode.puzzleType);
      } else {
        navigateToNode(option.nextNode, option);
      }
    }
  }, [navigateToNode, openPuzzle]);

  const toggleInventory = useCallback(() => {
    setIsInventoryOpen(prev => !prev);
  }, []);

  // Funciones para el minijuego de Simón Dice
  const startSimonGame = useCallback(() => {
    // Secuencia de 5 pasos para mayor dificultad
    const newSequence = Array.from({ length: 5 }, () => Math.floor(Math.random() * 4) + 1);
    setSimonGameState({
      isActive: true,
      sequence: newSequence,
      playerSequence: [],
      isShowingSequence: false,
      currentStep: -1,
      gameStarted: true,
    });
    return newSequence;
  }, []);

  const handleSimonButtonClick = useCallback((number) => {
    setSimonGameState(prev => {
      if (prev.isShowingSequence || !prev.gameStarted) return prev;
      
      const newPlayerSequence = [...prev.playerSequence, number];
      return {
        ...prev,
        playerSequence: newPlayerSequence,
      };
    });
  }, []);



  const value = {
    currentNodeId,
    currentNode,
    availableOptions,
    inventory,
    addToInventory,
    removeFromInventory,
    hasItem,
    isInventoryOpen,
    toggleInventory,
    selectOption,
    navigateToNode,
    // Minijuego de Simón Dice
    simonGameState,
    startSimonGame,
    handleSimonButtonClick,
    resetSimonGame,
    resetSimonGameCompletely,
    setSimonGameState,
    // Puzzles modales
    activePuzzle,
    openPuzzle,
    closePuzzle,
    completePuzzle,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
