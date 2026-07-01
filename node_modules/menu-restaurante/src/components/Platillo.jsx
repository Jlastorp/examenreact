import React from 'react';

export function Platillo({ nombre, descripcion, precio, disponible = true }) {
  return (
    <div className="producto-card">
      <h2>{nombre}</h2>
      <p>{descripcion}</p>
      {disponible ? <p>${precio}</p> : <p>Agotado</p>}
    </div>
  );
}

export default Platillo;