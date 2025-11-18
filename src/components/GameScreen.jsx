import React from 'react';

const GameScreen = ({ background, children }) => {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Fondo de la escena con object-fit: cover */}
      <img
        src={background}
        alt="Scene background"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
        style={{
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      />
      
      {/* Overlay oscuro para mejorar legibilidad del texto */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Contenido adicional (para efectos o elementos superpuestos) */}
      {children}
    </div>
  );
};

export default GameScreen;

