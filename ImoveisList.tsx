'use client'
import { useState } from 'react'
import { Imovel, formatPreco, whatsappLink } from '@/lib/supabase'
import styles from './ImoveisList.module.css'

const BAIRROS = ['Todos', 'Pinheiros', 'Butantã', 'Granja Viana']
const QUARTOS = ['2 quartos', '3 quartos']

export default function ImoveisList({ imoveis }: { imoveis: Imovel[] }) {
  const [filtro, setFiltro] = useState('Todos')

  const filtered = filtro === 'Todos'
    ? imoveis
    : imoveis.filter(i =>
        i.bairro === filtro ||
        (filtro === '2 quartos' && i.quartos === 2) ||
        (filtro === '3 quartos' && i.quartos === 3)
      )

  return (
    <section className={styles.section} id="imoveis">
      <div className={styles.header}>
        <div>
          <div className="eyebrow"><span className="eyebrow-line" />Portfólio</div>
          <h2 className="section-title">
            Apartamentos <em>selecionados</em>
          </h2>
        </div>
        <a
          href={whatsappLink('Olá Roza! Gostaria de ver mais apartamentos disponíveis.')}
          target="_blank"
          className={styles.verTodos}
        >
          Falar sobre outros imóveis →
        </a>
      </div>

      <div className={styles.filters}>
        {[...BAIRROS, ...QUARTOS].map(f => (
          <button
            key={f}
            className={`${styles.fBtn} ${filtro === f ? styles.on : ''}`}
            onClick={() => setFiltro(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className={styles.empty}>Nenhum imóvel com esse filtro no momento.</p>
      ) : (
        <div className={styles.grid}>
          {filtered.map(im => (
            <ImovelCard key={im.id} imovel={im} />
          ))}
        </div>
      )}
    </section>
  )
}

function ImovelCard({ imovel: im }: { imovel: Imovel }) {
  const foto = im.fotos?.[0]
  const msg = `Olá Roza! Vi o imóvel "${im.titulo}" em ${im.bairro} por ${formatPreco(im.preco)} e gostaria de saber mais.`

  return (
    <a
      href={whatsappLink(msg)}
      target="_blank"
      className={styles.card}
    >
      <div className={styles.cardImg}>
        {foto
          ? <img src={foto} alt={im.titulo} />
          : <div className={styles.cardImgPlaceholder}>
              <span>{im.quartos}</span>
            </div>
        }
        {im.destaque && <span className={styles.badge}>Destaque</span>}
      </div>
      <div className={styles.cardBody}>
        <div className={styles.price}>{formatPreco(im.preco)}</div>
        <div className={styles.title}>{im.titulo}</div>
        <div className={styles.bairro}>{im.bairro}</div>
        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <strong>{im.quartos}</strong>
            <span>quartos</span>
          </div>
          {im.area_m2 && (
            <div className={styles.metaItem}>
              <strong>{im.area_m2}m²</strong>
              <span>área</span>
            </div>
          )}
          <div className={styles.metaItem}>
            <strong>{im.vagas}</strong>
            <span>vaga{im.vagas !== 1 ? 's' : ''}</span>
          </div>
        </div>
      </div>
    </a>
  )
}
