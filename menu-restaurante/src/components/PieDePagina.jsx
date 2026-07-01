import React from 'react';

export function PieDePagina({ año = 2026 }) {
  return (
    <footer>
      <p>© {año} — Todos los derechos reservados</p>
    </footer>
  );
}