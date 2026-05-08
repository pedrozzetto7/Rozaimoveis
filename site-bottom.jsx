/* global React, waLink */
/* ── Sobre / About Roza ── */
function Sobre() {
  const valores = [
    ['01', 'Verdade', 'Sem promessas exageradas, sem urgência fabricada.'],
    ['02', 'Clareza', 'Cada etapa explicada em linguagem simples.'],
    ['03', 'Agilidade', 'Resposta em até 2 horas em dias úteis.'],
    ['04', 'Compromisso', 'Do primeiro contato até a chave na mão.'],
  ];
  return (
    <section className="section bordered alt" id="sobre">
      <div className="shell">
        <div className="sobre">
          <div className="sobre-photo">
            <img
              src="assets/roza.png"
              alt="Rozalinda — corretora de imóveis"
            />
            <div className="sobre-photo-tag">
              <div className="sobre-photo-name">Rozalinda Souza</div>
              <div className="sobre-photo-creci">CRECI 158.342-F · Corretora</div>
            </div>
          </div>
          <div className="sobre-body">
            <div className="eyebrow">Sobre a Roza</div>
            <h2 className="section-title">
              A corretora que resolve<br />com <em>verdade</em>
            </h2>
            <p>
              Sou corretora há <strong>16 anos</strong> e construí minha trajetória pela prática. Vivi fases boas, fases difíceis e recomeços — e isso me ensinou a entender o que está em jogo quando uma família troca de imóvel.
            </p>
            <p>
              Trabalho com <strong>famílias que querem decidir com clareza</strong>, sem medo de errar. Não empurro imóvel — oriento decisões. Com transparência, respeito ao tempo de cada cliente e atenção aos detalhes que outros corretores não olham.
            </p>
            <div className="sobre-pull">
              <p>"Apartamento é decisão de vida.<br />E decisão precisa ser segura."</p>
            </div>
            <div className="sobre-values">
              {valores.map(([n, t, d]) => (
                <div key={n}>
                  <div className="value-num">{n}</div>
                  <div className="value-name">{t}</div>
                  <div className="value-desc">{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Processo ── */
function Processo() {
  const passos = [
    ['01', 'Primeiro contato', 'Você me conta o que precisa — sem pressa. Entendo sua situação, momento e objetivos reais antes de qualquer coisa.'],
    ['02', 'Curadoria', 'Seleciono apartamentos alinhados ao seu perfil, rotina e orçamento. Nada de catálogo sem alma.'],
    ['03', 'Visitas e análise', 'Acompanho cada visita e ajudo a analisar o que importa: condomínio, documentação, localização e rotina.'],
    ['04', 'Fechamento', 'Cuido de toda a burocracia: financiamento, documentação, cartório. Você decide — eu resolvo o resto.'],
  ];
  return (
    <section className="section bordered" id="processo">
      <div className="shell">
        <div className="section-head">
          <div className="section-intro">
            <div className="eyebrow">Como funciona</div>
            <h2 className="section-title">
              O processo, <em>do início</em><br />ao fim
            </h2>
          </div>
          <p style={{ maxWidth: '320px', fontSize: '14px', color: 'var(--muted-2)', lineHeight: 1.7, fontWeight: 300 }}>
            Quatro etapas. Sem termos jurídicos confusos, sem surpresas no fim do mês.
          </p>
        </div>
        <div className="processo">
          {passos.map(([n, t, d]) => (
            <div key={n} className="passo">
              <div className="passo-num">{n}</div>
              <div className="passo-name">{t}</div>
              <div className="passo-desc">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Depoimentos ── */
function Depoimentos() {
  const depos = [
    {
      texto: 'A Roza foi fundamental pra gente. Explicou tudo com calma, sem nenhuma pressão. Nos sentimos seguros em cada passo do processo, mesmo sendo a primeira vez que comprávamos um apartamento.',
      autor: 'Marcos e Ana Faria',
      detalhe: 'Troca casa → apto · Pinheiros · 2024',
    },
    {
      texto: 'Tinha muito medo de errar na troca. A Roza organizou tudo, explicou cada etapa e fez eu entender o processo do zero. Nunca me senti pressionada a fechar nada.',
      autor: 'Carla Mendes',
      detalhe: 'Apartamento novo · Butantã · 2023',
    },
    {
      texto: 'Ela resolve de verdade. Da primeira visita até a entrega das chaves, foi presente em tudo: documentação, financiamento, vistorias. Profissionalismo e cuidado de quem realmente se importa.',
      autor: 'Roberto e Cláudia Lemos',
      detalhe: 'Cobertura duplex · Granja Viana · 2024',
    },
  ];
  return (
    <section className="section bordered alt" id="depoimentos">
      <div className="shell">
        <div className="section-head">
          <div className="section-intro">
            <div className="eyebrow">Depoimentos</div>
            <h2 className="section-title">
              O que dizem <em>quem já</em><br />fechou comigo
            </h2>
          </div>
        </div>
        <div className="depos">
          {depos.map((d, i) => (
            <div key={i} className="depo">
              <div className="depo-mark">"</div>
              <p className="depo-text">{d.texto}</p>
              <div className="depo-author">
                <div className="depo-author-name">{d.autor}</div>
                <div className="depo-author-info">{d.detalhe}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA Final ── */
function CtaFinal() {
  return (
    <section className="cta-final">
      <div
        className="cta-final-bg"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&auto=format&fit=crop)' }}
      />
      <div className="cta-final-content">
        <div className="eyebrow center">Vamos conversar</div>
        <h2>Pronto para decidir<br />com <em>segurança?</em></h2>
        <p>
          Sem pressa. Sem pressão. Me conta o que você precisa e eu te oriento com clareza — do primeiro contato até a chave na mão.
        </p>
        <div className="cta-final-actions">
          <a
            href={waLink('Olá Roza! Quero trocar de imóvel com segurança. Pode me ajudar?')}
            target="_blank"
            rel="noreferrer"
            className="btn-gold"
          >
            <WAIcon /> Falar com a Roza no WhatsApp
          </a>
          <span className="cta-final-resp">
            <span className="ok" />Resposta em até 2h em dias úteis
          </span>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="nav-logo">RO<span className="dot">·</span>ZA</div>
            <p className="footer-tag">
              Corretora de imóveis especializada em troca de casa por apartamento e curadoria de imóveis residenciais em São Paulo.
            </p>
          </div>
          <div className="footer-col">
            <h4>Navegação</h4>
            <ul>
              <li><a href="#imoveis">Imóveis</a></li>
              <li><a href="#sobre">Sobre a Roza</a></li>
              <li><a href="#processo">Como funciona</a></li>
              <li><a href="#depoimentos">Depoimentos</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Regiões</h4>
            <ul>
              <li>Pinheiros</li>
              <li>Butantã</li>
              <li>Granja Viana</li>
              <li>Cotia</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contato</h4>
            <ul>
              <li><a href={waLink('Olá Roza!')} target="_blank" rel="noreferrer">WhatsApp · (11) 99999-8888</a></li>
              <li><a href="mailto:contato@rozaimoveis.com">contato@rozaimoveis.com</a></li>
              <li>CRECI 158.342-F</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Rozalinda Souza · rozaimoveis.com · <a href="Roza Admin.html" style={{ color: 'var(--muted-3)', borderBottom: '1px solid var(--border)' }}>admin</a></span>
          <span style={{ color: 'var(--muted-3)', letterSpacing: '0.16em', textTransform: 'uppercase', fontSize: '10px' }}>
            Todos os direitos reservados
          </span>
        </div>
      </div>
    </footer>
  );
}

function WAIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

Object.assign(window, { Sobre, Processo, Depoimentos, CtaFinal, Footer });
