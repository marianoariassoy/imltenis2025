import { Container } from "@/components/Container";
import Marquee from "./marquee";

const Nosotros = () => {
  return (
    <Container>
      <Marquee />

      <div className="aspect-4/5 lg:aspect-video overflow-hidden rounded-2xl">
        <img
          src="/images/imltenis-1.webp"
          className="w-full h-full object-cover object-center"
          width={1080}
          height={1080}
          alt="Portada"
        />
      </div>

      <div className="flex flex-col gap-y-4 mt-2">
        <p>
          En Argentina, el deporte ocupa un lugar central en la vida
          comunitaria, y los clubes constituyen una de las instituciones
          sociales más representativas.
        </p>
        <p>
          Un club no se limita a la práctica deportiva: es un{" "}
          <span className="text-primary">
            espacio de encuentro, integración y pertenencia{" "}
          </span>{" "}
          que transmite valores, fortalece vínculos y genera identidad
          colectiva.{" "}
        </p>
        <p>
          En este contexto, el tenis —tradicionalmente concebido como un deporte
          individual— adquiere una nueva dimensión a través de la competencia
          interclubes. Representar a una institución implica no solo competir,
          sino también vivir una experiencia compartida que combina deporte,
          compromiso y sentido de comunidad.
        </p>
        <p>
          <span className="text-primary">IML Tenis</span> se propone promover y
          consolidar estos valores, ofreciendo un marco competitivo que, más
          allá de los resultados deportivos, brinde a cada jugador, capitán y
          equipo una experiencia enriquecedora, sustentada en la pasión, el
          respeto y la pertenencia.
        </p>
      </div>

      <div className="flex flex-col gap-y-4">
        <p>
          <span className="text-primary">IML Tenis </span>es uno de los
          interclubes de tenis amateur más importantes de la zona, con más de{" "}
          <span className="text-primary">200 equipos y 20 categorías</span> que
          abarcan distintos niveles de juego en damas, caballeros y mixtos.
        </p>
        <p>
          En esta competencia vas a compartir una experiencia única junto a tu
          grupo de amigos: representando a tu club o barrio , jugando en tus
          propias canchas y descrubriendo nuevas sedes y rivales cada semana.
        </p>
        <p>
          Todos los resultados, tablas de posiciones, estadísticas y rankings se
          actualizan online y de forma permanente, brindando una experiencia{" "}
          <span className="text-primary">
            transparente, moderna y accesible
          </span>{" "}
          para todos los participantes. Seguí el rendimiento de tu equipo,
          consultá estadísticas individuales y grupales, compará rendimientos y
          accedé a toda la información del torneo en cualquier momento y desde
          cualquier dispositivo.
        </p>
        <p>
          Vas a poder recibir premios, reconocimientos y beneficios exclusivos.
          Podés ser elegido como{" "}
          <span className="text-primary">Jugador Destacado de la Fecha</span>,
          liderar el <span className="text-primary">ranking individual</span> y
          acceder a importantes premios al final de la temporada. Además, cada
          punto que sumes impulsa a tu equipo y a tu club a escalar posiciones
          en el <span>ranking anual de clubes</span>.
        </p>
        <p className="text-primary">
          IML Tenis, donde el tenis se vive, se siente y se convierte en
          historia.
        </p>
      </div>

      <div className="aspect-4/5 lg:aspect-video overflow-hidden rounded-2xl">
        <img
          src="/images/imltenis-5.webp"
          className="w-full h-full object-cover object-center"
          width={1080}
          height={1080}
          alt="Portada"
        />
      </div>
    </Container>
  );
};

export default Nosotros;
