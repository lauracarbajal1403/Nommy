"use client"
import { useState, FormEvent } from "react"
import { Calendar, Clock, ArrowLeft, Scale, Download, AlertTriangle } from "lucide-react"
import Link from "next/link"
import ScrollAnimation from "@/components/scroll-animation"

const GUIA_PDF = "/ebooks/guia-nommy-ley-40-horas.pdf"
const DOF_URL = "https://www.dof.gob.mx/"

const RIESGOS: [string, string][] = [
  ["Multas de $29,327 a $586,550 MXN,", "que pueden imponerse por cada colaborador afectado."],
  ["2 horas por persona, cada semana,", "que se pagan como extra si tus turnos siguen en 48 h."],
  ["Horas extra al doble o al triple:", "cada hora mal clasificada es un pago que te pueden reclamar."],
  ["Lo que no se registra, no se puede demostrar", "en un juicio."],
]

const ROLES = [
  "Dirijo RH",
  "Soy dueño y llevo la nómina",
  "Maquilo nómina",
  "Coordino RH",
]

const COLABORADORES = ["1 a 10", "11 a 50", "51 a 100", "101 a 250", "251 a 500", "Más de 500"]

const linkCls = "text-turquoise font-medium underline hover:text-navy"
const inputCls =
  "w-full bg-white border border-gray-200 rounded-full px-4 py-3 text-sm text-navy placeholder-navy/50 focus:outline-none focus:ring-2 focus:ring-turquoise"

const EMPTY_FORM = { name: "", company: "", email: "", phone: "", employees: "", role: "" }

export default function Ley40HorasClient() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-navy/5 border-b border-navy/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/resources" className="inline-flex items-center text-navy hover:text-turquoise transition-colors font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver a Recursos
          </Link>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ScrollAnimation>
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-6">
              <span className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full font-medium">
                <Scale className="w-4 h-4" />
                Cumplimiento laboral | Nómina
              </span>
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />1 Diciembre 2026</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />2 min de lectura</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-navy mb-6 leading-tight">
              <span className="text-red-500">Tienes 30 días</span> para hacer esto y estar protegido ante{" "}
              <span className="text-turquoise">la STPS en 2027</span>
            </h1>
          </div>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            El 1° de enero de 2027 no es una fecha más. Ese día entran en vigor las reglas del{" "}
            <strong className="text-navy">registro electrónico de jornada</strong> y la semana laboral máxima{" "}
            <strong className="text-navy">baja de 48 a 46 horas</strong>. Si tu empresa sigue operando igual, el problema
            empieza con tu primera quincena del año.
          </p>
          <img
            src="/blog/ley-40-horas-portada.jpeg"
            alt="Gerente de RH revisa de noche listas de asistencia en papel antes de la ley 40 horas y el registro de jornada 2027"
            className="w-full rounded-xl shadow-lg mb-8"
          />
        </ScrollAnimation>

        <ScrollAnimation>
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-navy mb-4">Lo que está en juego</h2>
            <ul className="space-y-3 mb-6">
              {RIESGOS.map(([b, t]) => (
                <li key={b} className="flex items-start gap-3 text-gray-700 text-lg">
                  <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                  <span><strong className="text-navy">{b}</strong> {t}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4 text-lg">
              Las listas en papel, el Excel llenado a mano y el checador que no cubre sucursales ni home office{" "}
              <strong className="text-navy">ya no te protegen</strong>. Un{" "}
              <Link href="/reloj-checador" className={linkCls}>control de asistencia con app y kiosko</Link>{" "}
              conectado a tu{" "}
              <Link href="/nomina" className={linkCls}>nómina con timbrado ilimitado</Link>{" "}
              es lo que te permite demostrar cada hora. Y esperar a que la STPS publique sus lineamientos para empezar es
              la apuesta más cara de todas.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              <strong className="text-navy">¿Por qué 30 días?</strong> Entre posadas, vacaciones y cierre de año, tu
              última nómina de diciembre es tu último margen real para prepararte. Si prefieres verlo funcionando,{" "}
              <Link href="/demo" className={linkCls}>agenda tu demo de 15 minutos</Link>.
            </p>
          </section>
        </ScrollAnimation>

        <ScrollAnimation>
          <GuiaForm />
        </ScrollAnimation>

        <p className="text-xs text-gray-500 leading-relaxed mt-8">
          Con base en el{" "}
          <a href={DOF_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-navy">
            decreto de reforma a la LFT publicado en el DOF
          </a>{" "}
          el 1 de mayo de 2026 (art. 994 fracc. IV Bis y art. 992; UMA 2026). No sustituye asesoría legal.
        </p>
      </article>
    </div>
  )
}

function GuiaForm() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [done, setDone] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    try {
      const res = await fetch("/api/ebook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, ebook: "guia-ley-40-horas" }),
      })
      if (!res.ok) throw new Error("Error al registrar el lead")
      downloadGuia()
      setDone(true)
      setForm(EMPTY_FORM)
    } catch (err) {
      console.log("Error al enviar:", err)
      setError("Error al enviar. Por favor intenta de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="guia" className="bg-gray-50 border border-gray-100 rounded-2xl shadow-md overflow-hidden">
      <img
        src="/blog/ley-40-horas-cocina.jpeg"
        alt="Lista de asistencia en papel en la cocina de un restaurante, sin registro electrónico de jornada"
        className="w-full h-56 sm:h-72 object-cover"
      />
      <div className="p-6 sm:p-8 lg:p-10">
        <h2 className="text-2xl lg:text-3xl font-bold text-navy mb-3">
          Descarga gratis <span className="bg-navy text-turquoise px-2 rounded">la Guía Nommy</span>: Ley de 40 horas
        </h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          Incluye los 4 cambios que van directo a tu nómina, explicados sin tecnicismos, y un{" "}
          <strong className="text-navy">diagnóstico de 3 minutos</strong> para saber si tu empresa está en{" "}
          <em>zona de riesgo</em> o en <em>alerta</em>.
        </p>

        {done ? (
          <div className="bg-turquoise/10 border border-turquoise/30 rounded-xl p-6 text-navy">
            <p className="font-bold mb-2">¡Listo! Tu guía se está descargando.</p>
            <p className="text-sm text-gray-700">
              Si no inició la descarga,{" "}
              <button type="button" onClick={downloadGuia} className={linkCls}>haz clic aquí</button>. ¿Quieres ver cómo
              queda tu nómina para el 1° de enero?{" "}
              <Link href="/demo" className={linkCls}>Agenda tu demo de 15 minutos</Link>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-3">
              <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Nombre*" required autoComplete="name" className={inputCls} />
              <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="Empresa*" required autoComplete="organization" className={inputCls} />
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Correo*" required autoComplete="email" className={inputCls} />
              <input
                type="tel" name="phone" value={form.phone} onChange={handleChange}
                placeholder="WhatsApp (10 dígitos)*" required autoComplete="tel"
                pattern="[0-9+ ()-]{10,}" title="Ingresa al menos 10 dígitos"
                className={inputCls}
              />
              <select name="employees" value={form.employees} onChange={handleChange} required className={inputCls} aria-label="Número de colaboradores">
                <option value="" disabled>Número de colaboradores*</option>
                {COLABORADORES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <select name="role" value={form.role} onChange={handleChange} required className={inputCls} aria-label="Tu rol">
                <option value="" disabled>Tu rol*</option>
                {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <button
              type="submit" disabled={isLoading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-turquoise hover:bg-navy text-white font-bold px-8 py-3 rounded-full text-base transition-colors duration-200 disabled:opacity-60"
            >
              <Download className="w-5 h-5" />
              {isLoading ? "Enviando..." : "Descargar guía gratis"}
            </button>
            <p className="text-xs text-gray-500">
              Al enviar aceptas nuestro <Link href="/aviso" className="underline hover:text-navy">aviso de privacidad</Link>.
            </p>
          </form>
        )}
      </div>
    </section>
  )
}

// Crea un <a> temporal con atributo download para forzar la descarga del PDF.
function downloadGuia() {
  const link = document.createElement("a")
  link.href = GUIA_PDF
  link.download = "Guia-Nommy-Ley-40-horas.pdf"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
