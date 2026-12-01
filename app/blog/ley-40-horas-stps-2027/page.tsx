import type { Metadata } from "next"
import Ley40HorasClient from "./Ley40HorasClient"
import ArticleJsonLd from "@/components/ArticleJsonLd"

// El layout agrega " | Nommy" al título mediante el template.
const TITLE = "Ley 40 horas: 30 días para cumplir ante la STPS"
const DESCRIPTION =
  "El 1° de enero de 2027 llega el registro electrónico de jornada y la semana de 46 h. Descarga gratis la guía y evita multas de la STPS."
const URL = "/blog/ley-40-horas-stps-2027"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "ley 40 horas",
    "registro electrónico de jornada",
    "multas STPS 2027",
    "reforma Ley Federal del Trabajo",
    "semana de 46 horas",
    "horas extra dobles y triples",
    "reloj checador digital",
    "control de asistencia",
    "nómina 2027",
    "jornada laboral México",
    "inspección STPS",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "article",
    images: ["/blog/ley-40-horas-portada.jpeg"],
  },
}

export default function Page() {
  return (
    <>
      <ArticleJsonLd
        headline="Tienes 30 días para hacer esto y estar protegido ante la STPS en 2027"
        description={DESCRIPTION}
        url={URL}
        image="/blog/ley-40-horas-portada.jpeg"
        datePublished="2026-12-01"
      />
      <Ley40HorasClient />
    </>
  )
}
