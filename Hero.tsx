import { whatsappLink } from '@/lib/supabase'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <div className="eyebrow">
          <span className="eyebrow-line" />
          Corretora de imóveis · São Paulo
        </div>
        <h1 className={styles.h1}>
          Troca de imóvel<br />
          com <em>segurança</em><br />
          e clareza
        </h1>
        <p className={styles.sub}>
          Do primeiro contato à entrega das chaves — sem pressão, sem enrolação.
          Você decide com tranquilidade. Eu resolvo o resto.
        </p>
        <div className={styles.btns}>
          <a href="#imoveis" className="btn-gold">Ver apartamentos</a>
          <a href="#processo" className="btn-ghost">Como funciona</a>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.quoteBox}>
          <p className={styles.quote}>
            "Eu não empurro imóvel.<br />
            Eu <span>oriento decisões.</span>"
          </p>
          <p className={styles.quoteAuthor}>— Roza, 16 anos de mercado</p>
        </div>
        <div className={styles.statsRow}>
          <div className={styles.stat}>
            <span className={styles.statNum}>16</span>
            <span className={styles.statLabel}>Anos de mercado</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>340+</span>
            <span className={styles.statLabel}>Famílias atendidas</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>3</span>
            <span className={styles.statLabel}>Regiões de atuação</span>
          </div>
        </div>
      </div>
    </section>
  )
}
