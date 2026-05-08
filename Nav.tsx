'use client'
import { useState, useEffect } from 'react'
import { whatsappLink } from '@/lib/supabase'
import styles from './Nav.module.css'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo}>
        RO<span>·</span>ZA
      </div>
      <div className={styles.links}>
        <a href="#imoveis">Imóveis</a>
        <a href="#sobre">Sobre</a>
        <a href="#processo">Processo</a>
        <a href="#depoimentos">Depoimentos</a>
        <a
          href={whatsappLink('Olá Roza! Vi seu site e gostaria de saber mais sobre os apartamentos.')}
          target="_blank"
          className={styles.cta}
        >
          WhatsApp
        </a>
      </div>
    </nav>
  )
}
