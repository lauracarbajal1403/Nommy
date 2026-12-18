"use client"
import { Calendar, Clock, ArrowLeft, Scale, User, CalendarCheck } from "lucide-react"
import Link from "next/link"
import ScrollAnimation from "@/components/scroll-animation"

const fechas = [
  { tamano: "Grande", personas: "251 o más", fecha: "1 de mayo de 2027" },
  { tamano: "Mediana", personas: "51 a 250", fecha: "1 de enero de 2029" },
  { tamano: "Pequeña", personas: "11 a 50", fecha: "1 de enero de 2030 (no está exenta, tiene prórroga)" },
  { tamano: "Micro", personas: "1 a 10", fecha: "Exenta del registro electrónico" },
]

const datos = [
  { title: "De la jornada:", text: "fecha, hora de inicio y de término, horas ordinarias y extraordinarias, incidencias y descansos." },
  { title: "Del trabajador:", text: "nombre, CURP y puesto." },
  { title: "Del empleador:", text: "razón social y RFC o registro patronal." },
]

const caracteristicas = [
  "Conservarse durante toda la relación laboral y hasta un año después de que termine.",
  "Poder exportarse en JSON, CSV o PDF.",
  "Entregarse a la autoridad cuando haya una inspección.",
  "Contar con un mecanismo alternativo por si falla la luz o la conexión.",
]

const mitos = [
  {
    mito: "Soy pequeña empresa, así que estoy exenta.",
    realidad: "las empresas de 11 a 50 personas no están exentas; tienen prórroga hasta el 1 de enero de 2030.",
  },
  {
    mito: "Tengo que comprar un reloj checador.",
    realidad: "puedes registrar la jornada con el celular, credenciales, códigos o biométricos.",
  },
  {
    mito: "Si no me toca el registro electrónico, ya no me preocupan las horas extra.",
    realidad: "los límites de jornada, las horas extra y los descansos aplican a todas las empresas.",
  },
  {
    mito: "Una hoja de cálculo que ajusto al cierre de la quincena es suficiente.",
    realidad: "cuando te toque cumplir, los registros deben ser inalterables, exportables y estar listos para una inspección.",
  },
]

const pasos = [
  { title: "Ubica tu fecha.", text: "Cuenta a las personas que trabajan contigo y revisa en la tabla cuándo te toca cumplir." },
  {
    title: "Define quién es personal de confianza.",
    text: "Identifica a los directivos con autonomía y al personal de confianza, y documenta por qué lo son.",
  },
  {
    title: "Compara tu método actual con la lista de datos.",
    text: "Revisa si hoy registras fecha, horarios, horas ordinarias y extra, incidencias, descansos y los datos del trabajador y del empleador.",
  },
  {
    title: "Elige una herramienta que cumpla.",
    text: "Busca que los registros sean inalterables, se puedan exportar en JSON, CSV o PDF y que exista un plan alterno ante fallas de luz o conexión.",
  },
  {
    title: "Prueba antes de tu fecha límite.",
    text: "Capacita a tu equipo, genera un reporte de prueba como si llegara una inspección y corrige lo que falte con tiempo.",
  },
]

const faqs = [
  {
    q: "¿Cuándo entran en vigor las reglas del registro electrónico de jornada laboral?",
    a: "Las disposiciones publicadas por la STPS en el DOF el 16 de diciembre de 2026 entran en vigor el 1 de enero de 2027. Sin embargo, la obligación de tener el registro electrónico se escalona: las empresas grandes deben cumplir desde el 1 de mayo de 2027, las medianas desde el 1 de enero de 2029 y las pequeñas desde el 1 de enero de 2030.",
  },
  {
    q: "¿Las microempresas tienen que llevar registro electrónico de jornada?",
    a: "No, las empresas de 1 a 10 personas están exentas del registro electrónico. Aun así, deben respetar los límites de jornada, las horas extra y los días de descanso, porque esas obligaciones aplican a todas las empresas.",
  },
  {
    q: "¿Qué pasa si no tengo controles de asistencia en un juicio laboral?",
    a: "El patrón tiene la carga de probar la jornada, según el artículo 784 de la LFT. Si no presenta los controles de asistencia, se presumen ciertos los hechos que dice el trabajador, salvo prueba en contrario (artículos 804 y 805 de la LFT).",
  },
  {
    q: "¿Cuánto tiempo debo conservar los registros de jornada?",
    a: "Debes conservarlos durante toda la relación laboral y hasta un año después de que termine. Además, deben poder exportarse en JSON, CSV o PDF y entregarse a la autoridad en caso de inspección.",
  },
  {
    q: "¿Puedo registrar la jornada laboral desde el celular?",
    a: "Sí, el registro puede hacerse con el celular, credenciales, códigos o biométricos. No es obligatorio comprar un reloj checador, siempre que el sistema registre los datos que pide la STPS y los conserve de forma inalterable.",
  },
]

export default function RegistroJornadaClient() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <div className="bg-navy/5 border-b border-navy/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/resources"
            className="inline-flex items-center text-navy hover:text-turquoise transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver a Bloggy
          </Link>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Header */}
        <ScrollAnimation>
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-6">
              <span className="inline-flex items-center gap-1.5 bg-turquoise/10 text-turquoise px-3 py-1.5 rounded-full font-medium">
                <Scale className="w-4 h-4" />
                Compliance | Jornada laboral
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                18 Diciembre 2026
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />6 min de lectura
              </span>
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                Equipo Nommy
              </span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-bold text-navy mb-6 leading-tight">
              Registro electrónico de jornada laboral: qué publicó la <span className="text-turquoise">STPS</span> y
              cuándo te toca <span className="text-[#e73b4d]">cumplir</span>
            </h1>

            <img
              src="/registro-jornada-portada.jpg"
              alt="Responsable de recursos humanos con una tableta mientras tres colaboradores salen de la empresa registrando su jornada desde el celular"
              className="w-full h-80 object-cover rounded-2xl shadow-xl"
            />
          </div>
        </ScrollAnimation>

        {/* Introducción */}
        <ScrollAnimation>
          <div className="prose prose-lg max-w-none mb-12 text-justify">
            <p className="text-lg text-gray-700 leading-relaxed">
              Si tienes una empresa o llevas Recursos Humanos en México, este cambio te toca de cerca. La STPS ya dijo
              cómo debe registrarse la jornada de tu equipo por medios electrónicos, y las fechas dependen del tamaño
              de tu empresa. Aquí te explicamos, sin tecnicismos, qué cambia, cuándo te aplica y cómo prepararte con
              calma.
            </p>
          </div>
        </ScrollAnimation>

        {/* Qué publicó */}
        <ScrollAnimation>
          <section className="mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-6">
              ¿Qué publicó la STPS en el DOF sobre el <span className="text-turquoise">registro de jornada</span>?
            </h2>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed text-justify">
              <p>
                La STPS publicó el <strong>16 de diciembre de 2026</strong> en el Diario Oficial de la Federación las
                disposiciones que definen cómo deben registrar las empresas la jornada laboral de su personal por
                medios electrónicos. Estas reglas entran en vigor el <strong>1 de enero de 2027</strong>.
              </p>
              <p>
                Ojo: que entren en vigor en enero no significa que todas las empresas deban tener su sistema
                funcionando ese día. La obligación se escalona según cuántas personas trabajan contigo.
              </p>
            </div>
          </section>
        </ScrollAnimation>

        {/* Fechas */}
        <ScrollAnimation>
          <section className="mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-6">
              ¿Desde <span className="text-turquoise">cuándo</span> es obligatorio el registro electrónico para mi
              empresa?
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6 text-justify">
              Depende de tu tamaño: las empresas grandes deben cumplir desde el 1 de mayo de 2027 y las demás tienen
              fechas posteriores.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-navy/10 mb-8">
              <table className="w-full text-left text-lg">
                <thead className="bg-navy text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Tamaño de empresa</th>
                    <th className="px-4 py-3 font-semibold">Número de personas</th>
                    <th className="px-4 py-3 font-semibold">¿Desde cuándo es obligatorio?</th>
                  </tr>
                </thead>
                <tbody>
                  {fechas.map((row, i) => (
                    <tr key={row.tamano} className={i % 2 === 0 ? "bg-white" : "bg-navy/5"}>
                      <td className="px-4 py-3 font-semibold text-navy align-top">{row.tamano}</td>
                      <td className="px-4 py-3 text-gray-700 align-top">{row.personas}</td>
                      <td className="px-4 py-3 text-gray-700 align-top">{row.fecha}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-2xl font-bold text-navy mb-3">¿Quién no está obligado a registrar su jornada?</h3>
            <p className="text-lg text-gray-700 leading-relaxed text-justify">
              El personal de confianza y los directivos con autonomía no están obligados al registro. Pero cuidado: la
              excepción es solo del registro electrónico. Los límites de jornada, las horas extra y los días de
              descanso siguen vigentes para todas las empresas, sin importar su tamaño.
            </p>
          </section>
        </ScrollAnimation>

        {/* Datos y características */}
        <ScrollAnimation>
          <section className="mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-6">
              ¿Qué datos debe registrar tu <span className="text-turquoise">sistema de control de jornada</span>?
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6 text-justify">
              Tu sistema debe guardar datos de la jornada, del trabajador y del empleador. En concreto:
            </p>
            <img
              src="/registro-jornada-celular.jpg"
              alt="Trabajador de una planta registrando su jornada desde el celular junto a un torniquete de acceso"
              className="w-full h-80 object-cover rounded-2xl shadow-xl mb-8"
            />
            <ul className="space-y-3 mb-10">
              {datos.map((d) => (
                <li key={d.title} className="flex gap-3 text-lg text-gray-700 leading-relaxed">
                  <span className="mt-2.5 h-2 w-2 flex-shrink-0 rounded-full bg-turquoise" />
                  <span>
                    <strong className="text-navy">{d.title}</strong> {d.text}
                  </span>
                </li>
              ))}
            </ul>

            <h3 className="text-2xl font-bold text-navy mb-3">¿Qué características deben tener los registros?</h3>
            <p className="text-lg text-gray-700 leading-relaxed mb-4 text-justify">
              Los registros deben ser <strong>inalterables</strong>, es decir, no se pueden editar después. Además,
              deben:
            </p>
            <ul className="space-y-3">
              {caracteristicas.map((c) => (
                <li key={c} className="flex gap-3 text-lg text-gray-700 leading-relaxed">
                  <span className="mt-2.5 h-2 w-2 flex-shrink-0 rounded-full bg-turquoise" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </section>
        </ScrollAnimation>

        {/* Reloj checador */}
        <ScrollAnimation>
          <section className="mb-16">
            <div className="bg-gradient-to-br from-navy/5 to-turquoise/5 p-8 rounded-2xl border border-navy/10">
              <h2 className="text-3xl font-bold text-navy mb-4">
                ¿Necesito comprar un <span className="text-turquoise">reloj checador</span> para cumplir?
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed text-justify">
                No, comprar un reloj checador no es obligatorio. Puedes usar el celular, credenciales, códigos o
                biométricos. Lo importante no es el aparato, sino que el registro cumpla con los datos y las
                características que pide la STPS.
              </p>
            </div>
          </section>
        </ScrollAnimation>

        {/* Mitos y realidades */}
        <ScrollAnimation>
          <section className="mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-6">
              Mitos y realidades: ¿qué es cierto del <span className="text-turquoise">registro electrónico</span> de
              jornada?
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6 text-justify">
              Lo cierto es que casi todas las empresas tendrán que hacer algo, aunque no al mismo tiempo. Estos son
              los mitos que más escuchamos:
            </p>
            <div className="space-y-4">
              {mitos.map((m, i) => (
                <div key={m.mito} className="bg-navy/5 border border-navy/10 rounded-2xl p-6">
                  <p className="text-lg font-bold text-navy mb-2">
                    Mito {i + 1}: &ldquo;{m.mito}&rdquo;
                  </p>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    <strong className="text-turquoise">Realidad:</strong> {m.realidad}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </ScrollAnimation>

        {/* Micro */}
        <ScrollAnimation>
          <section className="mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-6">
              Si eres micro: ¿exento significa <span className="text-[#e73b4d]">protegido</span>?
            </h2>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed text-justify mb-8">
              <p>
                No: estar exento del registro electrónico no te protege si un trabajador te demanda. En un juicio
                laboral, el patrón tiene la carga de probar la jornada (artículo 784 de la Ley Federal del Trabajo). Es
                decir, eres tú quien tiene que demostrar cuántas horas trabajó la persona, no al revés.
              </p>
            </div>
            <img
              src="/registro-jornada-panaderia.jpg"
              alt="Dueño de una panadería revisando a mano una libreta de registros en su negocio"
              className="w-full h-80 object-cover rounded-2xl shadow-xl mb-8"
            />
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed text-justify">
              <p>
                Y si no presentas tus controles de asistencia, se presumen ciertos los hechos que dice el trabajador,
                salvo prueba en contrario (artículos 804 y 805 de la LFT). En la práctica, si el trabajador afirma que
                trabajaba horas extra y tú no tienes cómo demostrar lo contrario, partes en desventaja.
              </p>
              <p>
                Por eso, aunque la ley no te obligue al registro electrónico, llevar un control claro y ordenado de la
                jornada es una de las mejores formas de cuidar a tu negocio.
              </p>
            </div>
          </section>
        </ScrollAnimation>

        {/* Checklist */}
        <ScrollAnimation>
          <section className="mb-16">
            <div className="bg-gradient-to-br from-navy to-turquoise p-8 rounded-2xl text-white">
              <h2 className="text-2xl lg:text-3xl font-bold mb-4">¿Cómo preparar a tu empresa? Checklist de 5 pasos</h2>
              <p className="text-lg mb-6">
                Prepararte empieza por saber tu fecha y revisar cómo registras hoy la jornada. Sigue estos pasos:
              </p>
              <ol className="space-y-4">
                {pasos.map((p, i) => (
                  <li key={p.title} className="flex gap-3 text-lg leading-relaxed">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold">
                      {i + 1}
                    </span>
                    <span>
                      <strong>{p.title}</strong> {p.text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </ScrollAnimation>

        {/* Nommy */}
        <ScrollAnimation>
          <section className="mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-6">
              ¿Cómo te ayuda <span className="text-turquoise">Nommy</span> a registrar la jornada?
            </h2>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed text-justify">
              <p>
                Nommy ya permite registrar la jornada desde el celular, con reportes listos para descargar y un equipo
                de soporte que te acompaña en la implementación. Tu equipo checa su entrada y salida desde su
                smartphone, las incidencias se integran directo a tu nómina y tú ves la asistencia en tiempo real, sin
                papeles ni capturas manuales. Conoce más sobre el{" "}
                <Link href="/control_hora" className="text-turquoise font-semibold hover:underline">
                  control de horarios
                </Link>
                , el{" "}
                <Link href="/reloj-checador" className="text-turquoise font-semibold hover:underline">
                  checador desde el celular
                </Link>{" "}
                y cómo preparar tu empresa para la{" "}
                <Link href="/jornada" className="text-turquoise font-semibold hover:underline">
                  jornada de 40 horas
                </Link>
                .
              </p>
              <p>La implementación toma menos de 30 días y tienes soporte 24/7 para resolver dudas en el camino.</p>
            </div>
          </section>
        </ScrollAnimation>

        {/* Preguntas frecuentes */}
        <ScrollAnimation>
          <section className="mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-6">Preguntas frecuentes (FAQ)</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="bg-navy/5 border border-navy/10 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-navy mb-2">{f.q}</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        </ScrollAnimation>

        {/* CTA */}
        <ScrollAnimation>
          <div className="bg-gradient-to-br from-turquoise via-turquoise to-navy p-8 rounded-2xl text-white text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">¿Quieres ver cómo funcionaría en tu empresa?</h2>
            <p className="text-xl mb-6">Agenda una demo de Nommy y empieza a prepararte con tiempo.</p>
            <Link
              href="/demo"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#e73b4d] text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 inline-flex items-center gap-2"
            >
              <CalendarCheck className="w-5 h-5" />
              ¡Agenda tu DEMO!
            </Link>
          </div>
          <p className="text-sm text-gray-500 italic text-justify">
            Nota: este artículo es una guía práctica para ayudarte a entender las nuevas reglas. Como cada empresa
            tiene su propia operación, te recomendamos revisar tu caso con tu asesor laboral de confianza antes de
            tomar decisiones.
          </p>
        </ScrollAnimation>
      </article>
    </div>
  )
}
