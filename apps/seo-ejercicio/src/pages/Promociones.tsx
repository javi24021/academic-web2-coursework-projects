import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import promocion from "../assets/promocion.jpg";

function Promociones() {
  return (
    <>
      <Helmet>
        <title>Promociones de Temporada | TravelBol</title>
        <meta
          name="description"
          content="Aprovecha las promociones de temporada de TravelBol: Uyuni 3 días y 2 noches, Cusco y Machu Picchu, Río de Janeiro y Cartagena de Indias."
        />
        <meta
          name="keywords"
          content="promociones de viaje, paquetes baratos, Uyuni, Machu Picchu, Río de Janeiro, Cartagena, TravelBol"
        />
        <meta name="author" content="Javier Antezana" />
        <meta name="robots" content="index, follow" />

        {/* etiquetas open graph */}
        <meta property="og:title" content="Promociones de Temporada | TravelBol" />
        <meta
          property="og:description"
          content="Paquetes turísticos en oferta a Uyuni, Cusco, Río de Janeiro y Cartagena de Indias."
        />
        <meta property="og:image" content={promocion} />
        <meta property="og:type" content="website" />
      </Helmet>

      <header className="encabezado">
        <div className="encabezado-contenido">
          <Link to="/" className="marca">
            TravelBol
          </Link>
          <nav className="nav" aria-label="Navegación principal">
            <Link to="/">Inicio</Link>
            <Link to="/destino">Destino destacado</Link>
            <Link to="/promociones">Promociones</Link>
          </nav>
        </div>
      </header>

      <main className="contenedor">
        <article className="tarjeta">
          <h1>Promociones de Temporada</h1>

          <img
            src={promocion}
            alt="Banner de promociones de temporada para viajes turísticos con TravelBol"
            width={1108}
            height={980}
            fetchPriority="high"
            className="imagen-principal"
          />

          <h2>Destinos en oferta</h2>
          <ul className="lista-promos">
            <li>Uyuni 3 días y 2 noches</li>
            <li>Cusco y Machu Picchu</li>
            <li>Río de Janeiro</li>
            <li>Cartagena de Indias</li>
          </ul>

          <p>Promociones válidas hasta fin de mes.</p>

          <div className="acciones">
            <Link to="/" className="boton boton-secundario">
              Volver al inicio
            </Link>
            <Link to="/destino" className="boton">
              Ver destino destacado: Salar de Uyuni
            </Link>
          </div>
        </article>
      </main>

      <footer className="pie">
        <p>© 2026 TravelBol - Agencia de Viajes y Turismo</p>
      </footer>
    </>
  );
}

export default Promociones;
