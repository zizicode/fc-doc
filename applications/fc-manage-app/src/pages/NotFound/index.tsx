import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h1>404 - Página no encontrada</h1>
      <p>La ruta que estás intentando acceder no existe o no tienes permiso.</p>
      <Link to="/">
        <button style={{ padding: '0.5rem 1rem', marginTop: '1rem' }}>
          Volver al inicio
        </button>
      </Link>
    </div>
  );
};

export default NotFound;
