import { useEffect, useRef } from 'react'
import heroImg from './assets/fran capa.jpeg'
import portfolio1 from './assets/portfolio1.jpeg'
import portfolio2 from './assets/portfolio2.jpeg'
import portfolio3 from './assets/portfolio3.jpeg'
import portfolio4 from './assets/portfolio4.jpeg'
import portfolio5 from './assets/portfolio5.jpeg'
import portfolio6 from './assets/portfolio6.jpeg'
import './App.css'

const WHATSAPP_URL = 'https://wa.me/556999943020?text=Olá!%20Gostaria%20de%20agendar%20uma%20maquiagem.'

const portfolioImages = [portfolio1, portfolio2, portfolio3, portfolio4, portfolio5, portfolio6]

function WhatsAppButton() {
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="whatsapp-btn">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      Agende pelo WhatsApp
    </a>
  )
}

export default function App() {
  const fadeRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.15 }
    )
    fadeRefs.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const ref = (i: number) => (el: HTMLElement | null) => { fadeRefs.current[i] = el }

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <img src={heroImg} alt="Foto da profissional" className="hero-img" />
        <div className="hero-overlay" />
        <div className="hero-content fade-in visible">
          <p className="hero-sub">Franciele Antunes</p>
          <h1>Especialista<br />em noivas</h1>
          <p className="hero-desc">A beleza do seu sonho começa aqui</p>
        </div>
      </section>

      {/* CTA 1 */}
      <section className="cta-section fade-in" ref={ref(0) as React.RefCallback<HTMLElement>}>
        <p>Vamos planejar a beleza do seu grande dia?</p>
        <WhatsAppButton />
      </section>

      {/* Portfólio */}
      <section className="portfolio fade-in" ref={ref(1) as React.RefCallback<HTMLElement>}>
        <h2>Portfólio</h2>
        <p className="section-sub">Cada noiva, uma história única</p>
        <div className="portfolio-grid">
          {portfolioImages.map((src, i) => (
            <div key={i} className="portfolio-item fade-in" ref={ref(i + 2) as React.RefCallback<HTMLElement>}>
              <img src={src} alt={`Trabalho ${i + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* Vídeo */}
      <section className="video-section fade-in" ref={ref(8) as React.RefCallback<HTMLElement>}>
        <h2>Transformando cada detalhe</h2>
        <p className="section-sub">em memória afetiva</p>
        <div className="video-wrapper">
          <video controls playsInline>
            <source src="/video.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      {/* CTA 2 */}
      <section className="cta-section cta-final fade-in" ref={ref(9) as React.RefCallback<HTMLElement>}>
        <h2>Vamos criar algo lindo juntas?</h2>
        <p>Solicitar orçamento</p>
        <WhatsAppButton />
      </section>
    </main>
  )
}
