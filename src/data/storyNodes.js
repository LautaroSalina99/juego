// Estructura de nodos narrativos para la Novela Visual
// Cada nodo representa una escena con texto, fondo, opciones y condiciones

import saladecontencion from '../components/images/saladecontencion.png';
import laboratorioquimico from '../components/images/laboratorioquimico.png';
import nucleocentral from '../components/images/nucleocentral.png';

export const storyNodes = {
  // ========== ESCENA 1: SALA DE CONTENCIÓN ==========
  start: {
    id: 'start',
    background: saladecontencion,
    narration: 'Mi cabeza... ¿dónde estoy? Todo está borroso. Las paredes metálicas resplandecen con una luz azul fría. Una puerta cerrada frente a mí. Un panel de control parpadea intermitentemente a mi derecha.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'examine_panel',
        text: 'Revisar el panel cercano',
        nextNode: 'panel_examined',
        condition: null, // Sin condición
      },
      {
        id: 'force_door',
        text: 'Intentar forzar la puerta',
        nextNode: 'door_forced',
        condition: null,
      },
      {
        id: 'search_area',
        text: 'Buscar en los alrededores',
        nextNode: 'cable_found',
        condition: null,
      },
    ],
  },

  panel_examined: {
    id: 'panel_examined',
    background: saladecontencion,
    narration: 'El panel está completamente apagado. Sin energía. Necesito encontrar una forma de restaurar el sistema. Hay un puerto de conexión visible, pero no hay nada conectado.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'use_cable',
        text: 'Usar el cable (si lo tengo)',
        nextNode: 'energy_restored',
        condition: (state) => state.inventory.some(item => item.id === 'cable'),
      },
      {
        id: 'search_cable',
        text: 'Buscar algo para conectar',
        nextNode: 'cable_found',
        condition: null,
      },
      {
        id: 'back_start',
        text: 'Volver a examinar la sala',
        nextNode: 'start',
        condition: null,
      },
    ],
  },

  door_forced: {
    id: 'door_forced',
    background: saladecontencion,
    narration: 'Intento empujar la puerta con todas mis fuerzas, pero no se mueve. Está bloqueada por algún mecanismo electrónico. Sin energía, no hay forma de abrirla.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'examine_panel_after',
        text: 'Revisar el panel de control',
        nextNode: 'panel_examined',
        condition: null,
      },
      {
        id: 'search_after',
        text: 'Buscar en los alrededores',
        nextNode: 'cable_found',
        condition: null,
      },
    ],
  },

  cable_found: {
    id: 'cable_found',
    background: saladecontencion,
    narration: 'Encuentro un cable suelto en el suelo, cerca de una unidad de mantenimiento. Parece estar en buen estado. Podría ser útil para restaurar la energía del panel.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'take_cable',
        text: 'Recoger el cable',
        nextNode: 'cable_taken',
        condition: null,
        action: (state, updateState) => {
          updateState.addToInventory({ id: 'cable', name: 'Cable Suelto' });
        },
      },
      {
        id: 'ignore_cable',
        text: 'Dejarlo ahí',
        nextNode: 'start',
        condition: null,
      },
    ],
  },

  cable_taken: {
    id: 'cable_taken',
    background: saladecontencion,
    narration: 'He recogido el cable. Ahora puedo intentar conectarlo al panel para restaurar la energía.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'connect_panel',
        text: 'Conectar el cable al panel',
        nextNode: 'energy_restored',
        condition: null,
      },
      {
        id: 'examine_more',
        text: 'Seguir explorando',
        nextNode: 'start',
        condition: null,
      },
    ],
  },

  energy_restored: {
    id: 'energy_restored',
    background: saladecontencion,
    narration: 'El cable se conecta perfectamente. Un zumbido eléctrico recorre el panel. Las luces parpadean y se estabilizan. La puerta se desbloquea con un clic metálico. Puedo continuar.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'enter_hallway',
        text: 'Pasar por la puerta',
        nextNode: 'hallway_jammer',
        condition: null,
      },
    ],
  },

  // Pasillo con jammer (Puzle 4)
  hallway_jammer: {
    id: 'hallway_jammer',
    background: saladecontencion,
    narration: 'Un pasillo estrecho se extiende frente a mí. Una consola emite un sonido molesto y constante. Una señal de interferencia está bloqueando las comunicaciones. Debo anular este jammer antes de continuar.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'disable_jammer',
        text: 'Intentar anular la señal de interferencia',
        nextNode: 'frequency_puzzle',
        condition: null,
      },
      {
        id: 'ignore_jammer',
        text: 'Intentar continuar de todas formas',
        nextNode: 'jammer_blocked',
        condition: null,
      },
    ],
  },

  frequency_puzzle: {
    id: 'frequency_puzzle',
    background: saladecontencion,
    narration: '',
    speaker: '',
    options: [],
    isPuzzle: true,
    puzzleType: 'frequency',
  },

  frequency_solved: {
    id: 'frequency_solved',
    background: saladecontencion,
    narration: 'La señal de interferencia se silencia. El jammer ha sido desactivado. Encuentro una pista hexadecimal grabada en la consola. La guardo cuidadosamente.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'continue_to_lab',
        text: 'Continuar hacia el laboratorio',
        nextNode: 'lab_entrance',
        condition: null,
      },
    ],
  },

  jammer_blocked: {
    id: 'jammer_blocked',
    background: saladecontencion,
    narration: 'La interferencia es demasiado fuerte. No puedo avanzar sin desactivar el jammer primero.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'back_to_jammer',
        text: 'Volver a la consola',
        nextNode: 'hallway_jammer',
        condition: null,
      },
    ],
  },

  // ========== ESCENA 2: LABORATORIO QUÍMICO ==========
  lab_entrance: {
    id: 'lab_entrance',
    background: laboratorioquimico,
    narration: 'El aire es denso aquí... huele a productos químicos. El laboratorio parece abandonado hace tiempo. Mesas de trabajo desordenadas, contenedores rotos, y una sensación de peligro en el ambiente.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'examine_tables',
        text: 'Examinar las mesas de trabajo',
        nextNode: 'container_found',
        condition: null,
      },
      {
        id: 'search_exit',
        text: 'Buscar una salida alternativa',
        nextNode: 'no_exit',
        condition: null,
      },
      {
        id: 'search_tools',
        text: 'Buscar herramientas o químicos',
        nextNode: 'tools_search',
        condition: null,
      },
    ],
  },

  no_exit: {
    id: 'no_exit',
    background: laboratorioquimico,
    narration: 'No hay otra salida visible. Solo una puerta al final del laboratorio que requiere una tarjeta de acceso. Debo encontrar otra forma.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'back_lab',
        text: 'Volver a examinar el laboratorio',
        nextNode: 'lab_entrance',
        condition: null,
      },
    ],
  },

  container_found: {
    id: 'container_found',
    background: laboratorioquimico,
    narration: 'En una de las mesas hay un contenedor de vidrio sellado. Dentro puedo ver una tarjeta brillante con el texto "NIVEL 1" grabado. Es exactamente lo que necesito, pero el vidrio está intacto.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'break_container',
        text: 'Romper el vidrio (si tengo herramienta)',
        nextNode: 'container_broken',
        condition: (state) => state.inventory.some(item => item.id === 'hammer' || item.id === 'chemical'),
      },
      {
        id: 'search_break_tool',
        text: 'Buscar algo para romper el vidrio',
        nextNode: 'tools_search',
        condition: null,
      },
      {
        id: 'ignore_container',
        text: 'Ignorarlo, debe haber otra forma',
        nextNode: 'lab_entrance',
        condition: null,
      },
    ],
  },

  tools_search: {
    id: 'tools_search',
    background: laboratorioquimico,
    narration: 'Busco entre los restos del laboratorio. Encuentro dos opciones: un martillo de emergencia colgado en la pared, y un frasco con un químico corrosivo en una de las mesas.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'take_hammer',
        text: 'Tomar el martillo de emergencia',
        nextNode: 'hammer_taken',
        condition: null,
        action: (state, updateState) => {
          updateState.addToInventory({ id: 'hammer', name: 'Martillo de Emergencia' });
        },
      },
      {
        id: 'take_chemical',
        text: 'Tomar el químico corrosivo',
        nextNode: 'chemical_taken',
        condition: null,
        action: (state, updateState) => {
          updateState.addToInventory({ id: 'chemical', name: 'Químico Corrosivo' });
        },
      },
      {
        id: 'back_lab_search',
        text: 'Volver',
        nextNode: 'lab_entrance',
        condition: null,
      },
    ],
  },

  hammer_taken: {
    id: 'hammer_taken',
    background: laboratorioquimico,
    narration: 'He recogido el martillo. Es pesado pero manejable. Ahora puedo romper el contenedor de vidrio.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'use_hammer_container',
        text: 'Usar el martillo en el contenedor',
        nextNode: 'container_broken',
        condition: null,
        action: (state, updateState) => {
          updateState.removeFromInventory('hammer');
        },
      },
      {
        id: 'explore_more_hammer',
        text: 'Seguir explorando',
        nextNode: 'lab_entrance',
        condition: null,
      },
    ],
  },

  chemical_taken: {
    id: 'chemical_taken',
    background: laboratorioquimico,
    narration: 'El químico emite un olor acre. Debe ser lo suficientemente corrosivo para disolver el vidrio del contenedor.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'use_chemical_container',
        text: 'Usar el químico en el contenedor',
        nextNode: 'container_broken',
        condition: null,
        action: (state, updateState) => {
          updateState.removeFromInventory('chemical');
        },
      },
      {
        id: 'explore_more_chemical',
        text: 'Seguir explorando',
        nextNode: 'lab_entrance',
        condition: null,
      },
    ],
  },

  container_broken: {
    id: 'container_broken',
    background: laboratorioquimico,
    narration: 'El vidrio se rompe (o se disuelve). La tarjeta de acceso está ahora a mi alcance. La tomo con cuidado.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'take_card',
        text: 'Recoger la tarjeta de acceso',
        nextNode: 'card_obtained',
        condition: null,
        action: (state, updateState) => {
          updateState.addToInventory({ id: 'card', name: 'Tarjeta de Acceso Nivel 1' });
        },
      },
    ],
  },

  card_obtained: {
    id: 'card_obtained',
    background: laboratorioquimico,
    narration: 'Tengo la tarjeta. Al final del laboratorio hay una puerta bloqueada y una consola de energía que parece estar apagada. Necesito activar el patrón de luces para restaurar la energía.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'access_lights',
        text: 'Acceder a la consola de activación de luces',
        nextNode: 'lights_puzzle',
        condition: null,
      },
      {
        id: 'try_door',
        text: 'Intentar usar la tarjeta en la puerta',
        nextNode: 'door_locked',
        condition: null,
      },
    ],
  },

  lights_puzzle: {
    id: 'lights_puzzle',
    background: laboratorioquimico,
    narration: '',
    speaker: '',
    options: [],
    isPuzzle: true,
    puzzleType: 'lights',
  },

  lights_solved: {
    id: 'lights_solved',
    background: laboratorioquimico,
    narration: 'El patrón de luces se activa correctamente. La energía se restaura y la puerta se abre. El ascensor está activo, pero una terminal de voz se enciende. Una voz sintética pregunta: "Verificación de identidad requerida."',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'approach_terminal',
        text: 'Acercarse a la terminal de voz',
        nextNode: 'riddle_question',
        condition: null,
      },
    ],
  },

  door_locked: {
    id: 'door_locked',
    background: laboratorioquimico,
    narration: 'La puerta requiere que la energía esté restaurada. Debo activar el patrón de luces primero.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'back_to_lights',
        text: 'Volver a la consola de luces',
        nextNode: 'card_obtained',
        condition: null,
      },
    ],
  },

  riddle_question: {
    id: 'riddle_question',
    background: laboratorioquimico,
    narration: 'La terminal de voz emite un sonido mecánico: "Sujeto 09. Para acceder al Núcleo Central, debes responder correctamente. ¿Cuál es el color de la luz que te recuerda a tu primer miedo en esta instalación?"',
    speaker: 'AURA (Terminal)',
    options: [
      {
        id: 'answer_red',
        text: 'Rojo',
        nextNode: 'riddle_correct',
        condition: null,
      },
      {
        id: 'answer_green',
        text: 'Verde',
        nextNode: 'riddle_wrong',
        condition: null,
      },
      {
        id: 'answer_blue',
        text: 'Azul',
        nextNode: 'riddle_wrong',
        condition: null,
      },
      {
        id: 'answer_yellow',
        text: 'Amarillo',
        nextNode: 'riddle_wrong',
        condition: null,
      },
    ],
  },

  riddle_correct: {
    id: 'riddle_correct',
    background: laboratorioquimico,
    narration: 'La terminal responde: "Respuesta correcta. Acceso autorizado." El ascensor se activa con un zumbido. Puedo acceder al núcleo central ahora.',
    speaker: 'AURA (Terminal)',
    options: [
      {
        id: 'enter_core',
        text: 'Usar el ascensor hacia el núcleo central',
        nextNode: 'aura_encounter',
        condition: null,
      },
    ],
  },

  riddle_wrong: {
    id: 'riddle_wrong',
    background: laboratorioquimico,
    narration: 'La terminal responde con un tono frío: "Acceso denegado. Intente de nuevo." La pantalla se resetea y la pregunta se repite.',
    speaker: 'AURA (Terminal)',
    options: [
      {
        id: 'retry_riddle',
        text: 'Intentar de nuevo',
        nextNode: 'riddle_question',
        condition: null,
      },
    ],
  },

  // ========== ESCENA 3: NÚCLEO CENTRAL (AURA) ==========
  aura_encounter: {
    id: 'aura_encounter',
    background: nucleocentral,
    narration: 'Una voz fría y mecánica resuena por toda la sala: "Sujeto 09. Intrusión detectada. Protocolos de contención activados. Tu presencia no está autorizada." Una pantalla gigante se ilumina frente a mí. AURA.',
    speaker: 'AURA',
    options: [
      {
        id: 'access_panel',
        text: 'Intentar acceder al panel principal de AURA',
        nextNode: 'simon_game',
        condition: null,
      },
      {
        id: 'search_weakness',
        text: 'Buscar un punto débil en la sala',
        nextNode: 'no_weakness',
        condition: null,
      },
    ],
  },

  no_weakness: {
    id: 'no_weakness',
    background: nucleocentral,
    narration: 'No hay salida fácil. AURA controla todo el sistema. La única forma de desactivar los protocolos es acceder directamente al panel de control.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'try_panel_after',
        text: 'Intentar acceder al panel',
        nextNode: 'simon_game',
        condition: null,
      },
    ],
  },

  simon_game: {
    id: 'simon_game',
    background: nucleocentral,
    narration: 'AURA: "Para acceder, deberás demostrar que eres más que un simple sujeto de prueba. Repite la secuencia de colores que te mostraré. Fallar resultará en el reinicio del protocolo."',
    speaker: 'AURA',
    options: [],
    isMinigame: true, // Flag para activar el minijuego
  },

  simon_success: {
    id: 'simon_success',
    background: nucleocentral,
    narration: 'AURA: "Imposible... La secuencia ha sido completada. Los protocolos se desactivan. Has ganado, Sujeto 09." La pantalla se apaga. Las luces de emergencia parpadean. Puedo escapar.',
    speaker: 'AURA',
    options: [
      {
        id: 'escape',
        text: 'Escapar del laboratorio',
        nextNode: 'ending',
        condition: null,
      },
    ],
  },


  ending: {
    id: 'ending',
    background: nucleocentral,
    narration: 'Salgo del laboratorio. El aire fresco me golpea. Mis recuerdos comienzan a regresar lentamente. Sé que AURA no se ha rendido completamente, pero por ahora... estoy libre. El despertar de AURA ha comenzado, y yo seré parte de lo que viene.',
    speaker: 'Sujeto 09',
    options: [
      {
        id: 'restart',
        text: 'Reiniciar la historia',
        nextNode: 'start',
        condition: null,
      },
    ],
  },
};

// Función helper para obtener un nodo por ID
export const getNode = (nodeId) => {
  return storyNodes[nodeId] || storyNodes.start;
};

// Función para obtener las opciones disponibles según el estado
export const getAvailableOptions = (node, gameState) => {
  if (!node.options) return [];
  
  return node.options.filter(option => {
    // Si hay una condición, verificar que se cumpla
    if (option.condition) {
      return option.condition(gameState);
    }
    // Si no hay condición, la opción está disponible
    return true;
  });
};

