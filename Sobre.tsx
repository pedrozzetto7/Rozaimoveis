// src/components/site/Sobre.tsx
import { whatsappLink } from '@/lib/supabase'

export function Sobre() {
  return (
    <section id="sobre" style={{
      display: 'grid', gridTemplateColumns: '1fr 1.2fr',
      background: 'var(--card)', borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)'
    }}>
      <div style={{ borderRight: '1px solid var(--border)', padding: '64px 48px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{
          width: '100%', aspectRatio: '3/4', maxHeight: '360px',
          background: 'var(--card2)', border: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative', overflow: 'hidden'
        }}>
          <span style={{ fontFamily: 'var(--serif)', fontSize: '120px', fontWeight: 400, color: 'rgba(200,169,106,0.07)' }}>R</span>
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: 'rgba(13,16,24,0.92)', borderTop: '1px solid rgba(200,169,106,0.2)',
            padding: '16px 20px'
          }}>
            <div style={{ fontFamily: 'var(--serif)', fontSize: '18px', fontWeight: 400 }}>Rozalinda — Roza</div>
            <div style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', marginTop: '4px' }}>Corretora de Imóveis · CRECI</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'var(--border)' }}>
          {[['16', 'Anos'], ['340+', 'Famílias']].map(([n, l]) => (
            <div key={l} style={{ background: 'var(--card)', padding: '20px', textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '28px', color: 'var(--gold)' }}>{n}</div>
              <div style={{ fontSize: '9px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--muted)', marginTop: '4px' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: '64px 52px' }}>
        <div className="eyebrow"><span className="eyebrow-line" />Sobre a Roza</div>
        <h2 className="section-title" style={{ marginBottom: '28px' }}>
          A corretora que resolve<br />com <em>verdade</em>
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--muted2)', lineHeight: 1.85, marginBottom: '16px', fontWeight: 300 }}>
          Sou corretora há <strong style={{ color: 'var(--text)', fontWeight: 400 }}>16 anos</strong> e construí minha trajetória pela prática. Vivei fases boas, difíceis e recomeços. Hoje amo o que faço porque vejo o impacto real de uma decisão bem tomada.
        </p>
        <p style={{ fontSize: '15px', color: 'var(--muted2)', lineHeight: 1.85, marginBottom: '28px', fontWeight: 300 }}>
          Trabalho com <strong style={{ color: 'var(--text)', fontWeight: 400 }}>famílias que querem decidir com clareza</strong>, sem medo de errar. Não empurro imóvel — oriento decisões, com transparência e respeito ao tempo de cada cliente.
        </p>
        <div style={{ borderLeft: '2px solid var(--gold)', paddingLeft: '20px', marginBottom: '36px' }}>
          <p style={{ fontFamily: 'var(--serif)', fontSize: '20px', fontStyle: 'italic', color: 'var(--text)', lineHeight: 1.5 }}>
            "Apartamento é decisão de vida. E decisão precisa ser segura."
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {[
            ['01', 'Verdade', 'Sem promessas exageradas ou urgência falsa'],
            ['02', 'Clareza', 'Processo explicado em linguagem simples'],
            ['03', 'Agilidade', 'Resposta rápida em cada etapa'],
            ['04', 'Compromisso', 'Do contato à chave na mão'],
          ].map(([n, t, d]) => (
            <div key={n} style={{ borderTop: '1px solid var(--border)', paddingTop: '14px' }}>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '22px', color: 'var(--gold)', opacity: 0.35 }}>{n}</div>
              <div style={{ fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text)', fontWeight: 400, marginTop: '6px' }}>{t}</div>
              <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px', lineHeight: 1.6 }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Processo() {
  const passos = [
    ['01', 'Primeiro contato', 'Você me conta o que precisa — sem pressa. Entendo sua situação, seu momento e seus objetivos reais.'],
    ['02', 'Curadoria', 'Seleciono apartamentos alinhados ao seu perfil, rotina e orçamento. Nada de catálogo sem alma.'],
    ['03', 'Visitas e análise', 'Acompanho cada visita e ajudo a analisar o que importa: condomínio, documentação, localização e rotina.'],
    ['04', 'Fechamento', 'Cuido de toda a burocracia: financiamento, documentação, cartório. Você decide — eu resolvo o resto.'],
  ]
  return (
    <section id="processo" style={{ padding: '72px 52px', background: 'var(--dark)', borderTop: '1px solid var(--border)' }}>
      <div className="eyebrow"><span className="eyebrow-line" />Como funciona</div>
      <h2 className="section-title" style={{ marginBottom: '48px' }}>
        O processo <em>do início ao fim</em>
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', border: '1px solid var(--border)' }}>
        {passos.map(([n, t, d], i) => (
          <div key={n} style={{ padding: '32px 28px', borderRight: i < 3 ? '1px solid var(--border)' : 'none' }}>
            <div style={{ fontFamily: 'var(--serif)', fontSize: '44px', color: 'rgba(200,169,106,0.12)', lineHeight: 1, marginBottom: '16px' }}>{n}</div>
            <div style={{ fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '10px', fontWeight: 400 }}>{t}</div>
            <div style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.7, fontWeight: 300 }}>{d}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Depoimentos() {
  const depos = [
    { texto: 'A Roza foi fundamental pra gente. Explicou tudo com calma, sem nenhuma pressão. Nos sentimos seguros em cada passo do processo.', autor: 'Marcos e Ana', detalhe: 'Troca casa → apartamento · Pinheiros' },
    { texto: 'Tinha muito medo de errar na troca. A Roza organizou tudo, explicou cada etapa e fez eu entender o processo do zero. Nunca me senti pressionada.', autor: 'Carla Mendes', detalhe: 'Apartamento novo · Butantã' },
    { texto: 'Ela resolve de verdade. Desde a documentação até a entrega das chaves, a Roza estava presente em tudo. Profissionalismo e cuidado total.', autor: 'Roberto e Cláudia', detalhe: 'Cobertura duplex · Granja Viana' },
  ]
  return (
    <section id="depoimentos" style={{ padding: '72px 52px', background: 'var(--card)', borderTop: '1px solid var(--border)' }}>
      <div className="eyebrow"><span className="eyebrow-line" />Depoimentos</div>
      <h2 className="section-title" style={{ marginBottom: '48px' }}>
        O que dizem <em>nossos clientes</em>
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2px' }}>
        {depos.map((d, i) => (
          <div key={i} style={{ background: 'var(--dark)', border: '1px solid var(--border)', padding: '36px 28px' }}>
            <div style={{ fontFamily: 'var(--serif)', fontSize: '56px', color: 'var(--gold)', opacity: 0.25, lineHeight: 0.7, marginBottom: '20px' }}>"</div>
            <p style={{ fontFamily: 'var(--serif)', fontSize: '17px', fontStyle: 'italic', color: 'var(--text)', lineHeight: 1.65, marginBottom: '24px' }}>{d.texto}</p>
            <div style={{ fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 400 }}>{d.autor}</div>
            <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '4px' }}>{d.detalhe}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function CtaFinal() {
  const link = whatsappLink('Olá Roza! Quero trocar casa por apartamento com segurança. Pode me ajudar?')
  return (
    <section style={{ background: 'var(--dark)', borderTop: '1px solid var(--border)', padding: '96px 52px', textAlign: 'center' }}>
      <div className="eyebrow" style={{ justifyContent: 'center' }}>
        <span className="eyebrow-line" />Vamos conversar
        <span className="eyebrow-line" />
      </div>
      <h2 style={{ fontFamily: 'var(--serif)', fontSize: '54px', fontWeight: 400, lineHeight: 1.1, marginBottom: '16px', marginTop: '12px' }}>
        Pronto para decidir<br />com <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>segurança?</em>
      </h2>
      <p style={{ fontSize: '15px', color: 'var(--muted2)', marginBottom: '44px', lineHeight: 1.8, fontWeight: 300 }}>
        Sem pressa. Sem pressão. Me conta o que você precisa<br />e eu te oriento com clareza — do primeiro contato até a chave na mão.
      </p>
      <a href={link} target="_blank" className="btn-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', fontSize: '11px', letterSpacing: '2px', padding: '18px 48px' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        Falar com a Roza no WhatsApp
      </a>
    </section>
  )
}

export function Footer() {
  return (
    <footer style={{
      background: 'var(--dark)', borderTop: '1px solid var(--border)',
      padding: '36px 52px',
      display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '24px'
    }}>
      <div>
        <div style={{ fontFamily: 'var(--serif)', fontSize: '18px', letterSpacing: '4px', textTransform: 'uppercase' }}>
          RO<span style={{ color: 'var(--gold)' }}>·</span>ZA
        </div>
        <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.2)', marginTop: '4px', letterSpacing: '1px' }}>CRECI · Corretora de Imóveis</div>
      </div>
      <div style={{ textAlign: 'center', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)' }}>
        Butantã · Pinheiros · Granja Viana
      </div>
      <div style={{ textAlign: 'right', fontSize: '11px', color: 'var(--muted)' }}>
        © 2025 rozaimoveis.com<br />
        <span style={{ color: 'rgba(255,255,255,0.15)' }}>Todos os direitos reservados</span>
      </div>
    </footer>
  )
}

export default Sobre
