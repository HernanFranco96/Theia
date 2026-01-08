import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import {
  MessageCircle,
  InstagramIcon,
  LinkedinIcon,
  XIcon
} from "lucide-react"


const sections = [
  {
    id: "hero",
    title: "Impulsá tu marca",
    highlight: "Marketing Digital Estratégico",
    text: "Ayudo a marcas y emprendedores a crecer en redes sociales y convertir seguidores en clientes.",
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "about",
    title: "Sobre mí",
    text: "Especialista en marketing digital, publicidad y community management.",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "services",
    title: "Servicios",
    text: "Community Management · Publicidad Digital · Estrategia de Marca",
    img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: "cta",
    title: "¿Listo para crecer?",
    text: "Armemos una estrategia digital a medida para tu marca.",
    img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1920&q=80"
  }
]

export default function App() {
  const [active, setActive] = useState("hero")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { threshold: 0.6 }
    )

    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const SocialButton = ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="
        flex items-center justify-center
        w-11 h-11 rounded-full
        bg-white/10 backdrop-blur
        hover:bg-white/20 transition
      "
    >
      {children}
    </a>
  )

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <div className="
          flex gap-8 px-8 py-4 rounded-full
          bg-white/10 backdrop-blur-md
          border border-white/20
          text-white text-sm
        ">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`transition ${
                active === s.id ? "text-indigo-400" : "hover:text-indigo-300"
              }`}
            >
              {s.title}
            </a>
          ))}
        </div>
      </nav>
      
      {/* BOTON WHATSAPP */}
      <a
        href="https://wa.me/5491141878056"
        target="_blank"
        rel="noopener noreferrer"
        className="
          fixed bottom-6 right-6 z-50
          flex items-center gap-3
          px-5 py-4 rounded-full
          bg-green-500 text-white
          shadow-lg hover:scale-105 transition
        "
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:block font-medium">
          WhatsApp
        </span>
      </a>

      {/* INDICADOR LATERAL */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 space-y-3">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`
              block w-3 h-3 rounded-full transition
              ${active === s.id ? "bg-white scale-125" : "bg-white/40"}
            `}
          />
        ))}
      </div>

      {/* BOTONES REDES SOCIALES */}
      <div className="hidden md:flex flex-col fixed left-6 top-1/2 -translate-y-1/2 z-50 space-y-4 ">
        <SocialButton href="https://instagram.com/theia.agencia">
          <InstagramIcon size={20} className="text-white hover:text-pink-500" />
        </SocialButton>

        <SocialButton href="https://www.linkedin.com/in/aylen-moreno-028438162/">
          <LinkedinIcon size={20} className="text-white hover:text-sky-500" />
        </SocialButton>
      </div>

      {/* SECCIONES */}
      <main className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
        {sections.map((section) => (
          <section
            id={section.id}
            key={section.id}
            className="relative h-screen w-full snap-start overflow-hidden"
          >
            {/* Fondo */}
            <img
              src={section.img}
              alt=""
              className="absolute inset-0 w-full h-full object-cover scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

            {/* Contenido */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className={`
                relative z-20 h-full max-w-7xl mx-auto px-8
                flex flex-col
                ${section.id === "hero"
                  ? "items-center justify-center text-center"
                  : "items-start justify-end pb-32 text-left"}
              `}
            >
              <div className="max-w-2xl text-white space-y-6">
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight">
                  {section.title}
                  {section.highlight && (
                    <span className="block text-indigo-400">
                      {section.highlight}
                    </span>
                  )}
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-slate-200">
                  {section.text}
                </p>

                {(section.id === "hero" || section.id === "cta") && (
                  <Button
                    size="lg"
                    className="rounded-full px-10 py-6 text-lg bg-white text-black hover:bg-white/90"
                  >
                    Trabajemos juntos
                  </Button>
                )}
              </div>
            </motion.div>
          </section>
        ))}
      </main>
    </>
  )
}
