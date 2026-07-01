import React from 'react';
import Platillo from './components/Platillo';
import Encabezado from './components/Encabezado'; 
import Categoria from './components/Categoria'; 
import { PieDePagina } from './components/PieDePagina';
import './App.css'; 

const App = () => {
  return (
    <div>
      <Encabezado 
        nombreRestaurante="La Cocina de React" 
        eslogan="Componentes frescos, props de calidad" 
      />

      <div className="menu-contenedor">
    
        <div className="menu-seccion">
          <h2 className="menu-titulo">Entradas</h2>
          <div className="menu-grid">
            <Platillo 
              nombre="Nachos Supremos" 
              descripcion="Con queso, jalapeños y guacamole" 
              precio={85} 
            />
            <Platillo 
              nombre="Sopa del día" 
              descripcion="Preparación especial del chef" 
              precio={65} 
              disponible={true} 
            />
          </div>
        </div>

        <div className="menu-seccion">
          <h2 className="menu-titulo">Platos Fuertes</h2>
          <div className="menu-grid">
            <Platillo 
              nombre="Hamburguesa Clásica" 
              descripcion="Carne angus con papas" 
              precio={120} 
            />
            <Platillo 
              nombre="Tacos al Pastor" 
              descripcion="Orden de 5 tacos con piña" 
              precio={95} 
            />
            <Platillo 
              nombre="Ensalada César" 
              descripcion="Con pollo a la parrilla" 
              precio={110} 
            />
          </div>
        </div>

      </div>

      <div className='pie'>
        <PieDePagina />
      </div>
    </div>
  );
};

export default App;