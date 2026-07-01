import React from 'react';

function Encabezado({ nombreRestaurante, eslogan }) {
  return (
    <header>
      <h1>{nombreRestaurante}</h1>
      <p>{eslogan}</p>
    </header>
  );
}

export default Encabezado;
