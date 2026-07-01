import React from 'react';

function Categoria({ titulo, children }) {
  return (
    <div className="categoria">
      <h2>{titulo}</h2>
      <div className="productos-lista">
        {children}
      </div>
    </div>
  );
}

export default Categoria;