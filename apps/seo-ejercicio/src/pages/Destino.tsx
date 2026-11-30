import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import uyuni from "../assets/uyuni.jpg";

function Destino() {
  return (
    <>
      <Helmet>
        <title>Salar de Uyuni | Destino Destacado - TravelBol</title>
        <meta
          name="description"
          content="Conoce el Salar de Uyuni, el desierto de sal más grande del mundo en Bolivia. Paquetes con transporte, hospedaje y guía turístico incluido."
        />
        <meta
          name="keywords"
          content="Salar de Uyuni, turismo Bolivia, efecto espejo, tour Uyuni, TravelBol"
        />
        <meta name="author" content="Javier Antezana" />
        <meta name="robots" content="index, follow" />

        {/* etiquetas open graph */}
        <meta property="og:title" content="Salar de Uyuni | TravelBol" />
        <meta
          property="og:description"
          content="Explora el desierto de sal más grande del mundo con transporte, hospedaje y guía turístico."
        />
        <meta property="og:image" content={uyuni} />
        <meta property="og:type" content="article" />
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
          <h1>Salar de Uyuni</h1>

          <img
            src={uyuni}
            alt="Paisaje del Salar de Uyuni en Bolivia con su horizonte de sal"
            width={360}
            height={140}
            fetchPriority="high"
            className="imagen-principal"
          />

          <p>
            El Salar de Uyuni es el desierto de sal más grande del mundo y uno de los principales
            atractivos turísticos de Bolivia.
          </p>

          <p>
            Durante la temporada de lluvias se produce un espectacular efecto espejo que atrae
            visitantes de todo el mundo.
          </p>

          <h2>Qué incluye el paquete</h2>
          <p>Incluye transporte, hospedaje y guía turístico especializado.</p>

          <div className="acciones">
            <Link to="/" className="boton boton-secundario">
              Volver al inicio
            </Link>
            <Link to="/promociones" className="boton">
              Ver promociones disponibles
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

export default Destino;
