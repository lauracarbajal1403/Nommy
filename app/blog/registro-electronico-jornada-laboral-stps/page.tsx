import type { Metadata } from "next"
import RegistroJornadaClient from "./RegistroJornadaClient"
import ArticleJsonLd from "@/components/ArticleJsonLd"

const TITLE = "Registro electrónico de jornada laboral: reglas STPS 2027"
const HEADLINE = "Registro electrónico de jornada laboral: qué publicó la STPS y cuándo te toca cumplir"
const DESCRIPTION =
  "La STPS publicó en el DOF las reglas del registro electrónico de jornada. Conoce tu fecha según el tamaño de tu empresa y qué debes registrar."
const URL = "/blog/registro-electronico-jornada-laboral-stps"
const IMAGE = "/registro-jornada-portada.jpg"
const DATE_PUBLISHED = "2026-12-18"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "registro electrónico de jornada laboral",
    "control de asistencia electrónico",
    "checador desde el celular",
    "registro de jornada STPS DOF",
    "carga de la prueba jornada laboral",
    "nommy",
  ],
  authors: [{ name: "Equipo Nommy" }],
  alternates: {
    canonical: URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "article",
    publishedTime: DATE_PUBLISHED,
    authors: ["Equipo Nommy"],
    section: "Compliance",
    tags: ["nommy", "STPS", "DOF", "jornada laboral", "control de asistencia", "checador desde el celular"],
    images: [IMAGE],
  },
}

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: "https://www.nommy.mx/" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.nommy.mx/resources" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Registro electrónico de jornada laboral",
      item: `https://www.nommy.mx${URL}`,
    },
  ],
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Cuándo entran en vigor las reglas del registro electrónico de jornada laboral?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Las disposiciones publicadas por la STPS en el DOF el 16 de diciembre de 2026 entran en vigor el 1 de enero de 2027. Sin embargo, la obligación de tener el registro electrónico se escalona: las empresas grandes deben cumplir desde el 1 de mayo de 2027, las medianas desde el 1 de enero de 2029 y las pequeñas desde el 1 de enero de 2030.",
      },
    },
    {
      "@type": "Question",
      name: "¿Las microempresas tienen que llevar registro electrónico de jornada?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No, las empresas de 1 a 10 personas están exentas del registro electrónico. Aun así, deben respetar los límites de jornada, las horas extra y los días de descanso, porque esas obligaciones aplican a todas las empresas.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué pasa si no tengo controles de asistencia en un juicio laboral?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El patrón tiene la carga de probar la jornada, según el artículo 784 de la LFT. Si no presenta los controles de asistencia, se presumen ciertos los hechos que dice el trabajador, salvo prueba en contrario (artículos 804 y 805 de la LFT).",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto tiempo debo conservar los registros de jornada?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Debes conservarlos durante toda la relación laboral y hasta un año después de que termine. Además, deben poder exportarse en JSON, CSV o PDF y entregarse a la autoridad en caso de inspección.",
      },
    },
    {
      "@type": "Question",
      name: "¿Puedo registrar la jornada laboral desde el celular?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, el registro puede hacerse con el celular, credenciales, códigos o biométricos. No es obligatorio comprar un reloj checador, siempre que el sistema registre los datos que pide la STPS y los conserve de forma inalterable.",
      },
    },
  ],
}

export default function Page() {
  return (
    <>
      <ArticleJsonLd
        headline={HEADLINE}
        description={DESCRIPTION}
        url={URL}
        image={IMAGE}
        datePublished={DATE_PUBLISHED}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <RegistroJornadaClient />
    </>
  )
}
