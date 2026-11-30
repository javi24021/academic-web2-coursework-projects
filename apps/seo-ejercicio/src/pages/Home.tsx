import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import travel from "../assets/travel.jpg";

function Home() {
  return (
    <>
      <Helmet>
        <title>TravelBol | Agencia de Viajes y Turismo en Bolivia</title>
        <meta
          name="description"
          content="Descubre destinos turísticos nacionales e internacionales con TravelBol. Paquetes turísticos, hospedaje y asesoramiento personalizado para tus vacaciones."
        />
        <meta
          name="keywords"
          content="TravelBol, agencia de viajes Bolivia, paquetes turísticos, Salar de Uyuni, vacaciones, turismo"
        />
        <meta name="author" content="Javier Antezana" />
        <meta name="robots" content="index, follow" />

        {/* etiquetas open graph para redes sociales */}
        <meta property="og:title" content="TravelBol | Agencia de Viajes y Turismo" />
        <meta
          property="og:description"
          content="Paquetes turísticos nacionales e internacionales, hospedaje y asesoramiento para tus vacaciones."
        />
        <meta property="og:image" content={travel} />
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
          <h1>TravelBol: Tu Agencia de Viajes en Bolivia</h1>

          <img
            src={travel}
            alt="Viajeros disfrutando de destinos turísticos con TravelBol"
            width={845}
            height={549}
            fetchPriority="high"
            className="imagen-principal"
          />

          <p>
            Descubre destinos turísticos nacionales e internacionales pensados para cada tipo de viajero.
          </p>

          <p>
            Nuestra agencia ofrece paquetes turísticos completos, hospedaje seleccionado y
            asesoramiento personalizado para tus próximas vacaciones.
          </p>

          <div className="acciones">
            <Link to="/destino" className="boton">
              Ver destino destacado: Salar de Uyuni
            </Link>
            <Link to="/promociones" className="boton boton-secundario">
              Ver promociones de temporada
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

export default Home;
