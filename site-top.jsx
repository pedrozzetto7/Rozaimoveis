/* global React, IMOVEIS, formatPreco, waLink */

/* ── Nav ── */
function Nav({ onWa }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const h = () => setScrolled(window.scrollY > 32);
    h();
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <nav className={'nav ' + (scrolled ? 'scrolled' : '')}>
      <a href="#top" className="nav-logo" aria-label="Roza Imóveis">
        RO<span className="dot">·</span>ZA
      </a>
      <div className="nav-links">
        <a href="#imoveis">Imóveis</a>
        <a href="#sobre">Sobre</a>
        <a href="#processo">Processo</a>
        <a href="#depoimentos">Depoimentos</a>
        <a className="nav-cta" onClick={onWa} href={waLink('Olá Roza! Vi seu site e gostaria de conhecer melhor seu trabalho.')} target="_blank" rel="noreferrer">
          <WhatsAppIcon />WhatsApp
        </a>
      </div>
      <button className="nav-burger" aria-label="Menu" onClick={() => setOpen(o => !o)}><span /></button>
    </nav>
  );
}

/* ── Hero ── */
function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-left">
        <div className="eyebrow">Corretora de imóveis · São Paulo</div>
        <h1>
          Troca de imóvel<br />
          com <em>segurança</em><br />
          e clareza
        </h1>
        <p className="hero-sub">
          Do primeiro contato à entrega das chaves — sem pressão, sem enrolação. Você decide com tranquilidade. Eu resolvo o resto.
        </p>
        <div className="hero-actions">
          <a href="#imoveis" className="btn-gold">Ver apartamentos<ArrowIcon /></a>
          <a href="#processo" className="btn-ghost">Como funciona</a>
        </div>
        <div className="hero-meta">
          <span className="creci">CRECI 158.342-F</span>
          <span className="dot" />
          <span>Pinheiros · Butantã · Granja Viana</span>
        </div>
      </div>
      <div className="hero-right">
        <div
          className="hero-photo"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1600&auto=format&fit=crop)' }}
        />
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="num">16</div>
            <div className="label">Anos</div>
          </div>
          <div className="hero-stat">
            <div className="num">340<span style={{ fontSize: '18px' }}>+</span></div>
            <div className="label">Famílias</div>
          </div>
          <div className="hero-stat">
            <div className="num">3</div>
            <div className="label">Regiões</div>
          </div>
        </div>
        <div className="hero-quote">
          <p className="hero-quote-text">
            "Eu não empurro imóvel.<br />
            Eu <span>oriento decisões.</span>"
          </p>
          <p className="hero-quote-author">— <strong>Roza</strong> · 16 anos de mercado</p>
        </div>
      </div>
    </section>
  );
}

/* ── Listings + Filters ── */
function Imoveis({ onOpen }) {
  const [filtro, setFiltro] = React.useState('Todos');
  const counts = {
    Todos: IMOVEIS.length,
    Pinheiros: IMOVEIS.filter(i => i.bairro === 'Pinheiros').length,
    Butantã: IMOVEIS.filter(i => i.bairro === 'Butantã').length,
    'Granja Viana': IMOVEIS.filter(i => i.bairro === 'Granja Viana').length,
    '2 quartos': IMOVEIS.filter(i => i.quartos === 2).length,
    '3 quartos': IMOVEIS.filter(i => i.quartos === 3).length,
    '4+ quartos': IMOVEIS.filter(i => i.quartos >= 4).length,
  };
  const list = IMOVEIS.filter(i => {
    if (filtro === 'Todos') return true;
    if (filtro === '2 quartos') return i.quartos === 2;
    if (filtro === '3 quartos') return i.quartos === 3;
    if (filtro === '4+ quartos') return i.quartos >= 4;
    return i.bairro === filtro;
  });

  return (
    <section className="section bordered" id="imoveis">
      <div className="shell">
        <div className="section-head">
          <div className="section-intro">
            <div className="eyebrow">Portfólio · {IMOVEIS.length} imóveis</div>
            <h2 className="section-title">
              Apartamentos <em>selecionados</em><br />
              com cuidado
            </h2>
          </div>
          <a href={waLink('Olá Roza! Gostaria de ver mais apartamentos disponíveis.')} target="_blank" rel="noreferrer" className="link-arrow">
            Falar sobre outros imóveis →
          </a>
        </div>
        <div className="filters">
          {['Todos', 'Pinheiros', 'Butantã', 'Granja Viana'].map((f) => (
            <button key={f} className={'filter-btn ' + (filtro === f ? 'on' : '')} onClick={() => setFiltro(f)}>
              {f} <span className="count">({counts[f]})</span>
            </button>
          ))}
          <div className="filter-divider" />
          {['2 quartos', '3 quartos', '4+ quartos'].map((f) => (
            <button key={f} className={'filter-btn ' + (filtro === f ? 'on' : '')} onClick={() => setFiltro(f)}>
              {f} <span className="count">({counts[f]})</span>
            </button>
          ))}
        </div>
        {list.length === 0 ? (
          <p style={{ color: 'var(--muted)', padding: '64px 0', textAlign: 'center' }}>
            Nenhum imóvel encontrado com esse filtro.
          </p>
        ) : (
          <div className="imoveis-grid">
            {list.map(im => <Card key={im.id} im={im} onOpen={() => onOpen(im)} />)}
          </div>
        )}
      </div>
    </section>
  );
}

function Card({ im, onOpen }) {
  return (
    <button className="card" onClick={onOpen}>
      <div className="card-img">
        <img src={im.fotos[0]} alt={im.titulo} loading="lazy" />
        {im.destaque && <span className="badge">Destaque</span>}
        <span className="photo-count">
          <CameraIcon />{im.fotos.length} fotos
        </span>
      </div>
      <div>
        <div className="card-bairro">{im.bairro} · {im.bairroSub}</div>
        <div className="card-title">{im.titulo}</div>
        <div className="card-meta">
          <span>{im.quartos} {im.quartos === 1 ? 'dorm' : 'dorms'}</span>
          <span className="sep">·</span>
          <span>{im.area}m²</span>
          <span className="sep">·</span>
          <span>{im.vagas} {im.vagas === 1 ? 'vaga' : 'vagas'}</span>
          <span className="sep">·</span>
          <span>{im.andar}</span>
        </div>
        <div className="card-foot">
          <div>
            <div className="card-price">{formatPreco(im.preco)}</div>
            <div className="card-price-sub">Cond. R$ {im.condominio}/mês</div>
          </div>
          <span className="card-cta">Ver detalhes <ArrowIcon /></span>
        </div>
      </div>
    </button>
  );
}

/* ── Modal Property Detail ── */
function PropertyModal({ im, onClose }) {
  const [idx, setIdx] = React.useState(0);
  React.useEffect(() => {
    const h = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIdx(i => (i + 1) % im.fotos.length);
      if (e.key === 'ArrowLeft') setIdx(i => (i - 1 + im.fotos.length) % im.fotos.length);
    };
    document.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', h);
      document.body.style.overflow = '';
    };
  }, [im, onClose]);

  const msg = `Olá Roza! Tenho interesse no imóvel "${im.titulo}" em ${im.bairro} (${formatPreco(im.preco)}). Pode me passar mais informações?`;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Fechar">
          <CloseIcon />
        </button>
        <div className="modal-gallery">
          {im.destaque && <span className="badge">Destaque</span>}
          <div
            className="modal-gallery-main"
            style={{ backgroundImage: `url(${im.fotos[idx]})` }}
          />
          {im.fotos.length > 1 && (
            <>
              <button className="modal-gallery-arrow prev" onClick={() => setIdx(i => (i - 1 + im.fotos.length) % im.fotos.length)} aria-label="Anterior">
                <ChevronIcon dir="left" />
              </button>
              <button className="modal-gallery-arrow next" onClick={() => setIdx(i => (i + 1) % im.fotos.length)} aria-label="Próxima">
                <ChevronIcon dir="right" />
              </button>
            </>
          )}
          <div className="modal-gallery-thumbs">
            {im.fotos.map((f, i) => (
              <button
                key={i}
                className={'modal-gallery-thumb ' + (i === idx ? 'active' : '')}
                style={{ backgroundImage: `url(${f})` }}
                onClick={() => setIdx(i)}
                aria-label={`Foto ${i+1}`}
              />
            ))}
          </div>
        </div>
        <div className="modal-body">
          <div className="modal-head">
            <div className="modal-bairro">{im.bairro} · {im.bairroSub}</div>
            <h3 className="modal-title">{im.titulo}</h3>
            <div className="modal-price-row">
              <div className="modal-price">{formatPreco(im.preco)}</div>
              <div className="modal-cond">
                Condomínio R$ {im.condominio} · IPTU R$ {im.iptu}/mês
              </div>
            </div>
          </div>
          <div className="modal-specs">
            <div className="modal-spec">
              <div className="modal-spec-val">{im.quartos}</div>
              <div className="modal-spec-lbl">{im.quartos === 1 ? 'Dormitório' : 'Dormitórios'}</div>
            </div>
            <div className="modal-spec">
              <div className="modal-spec-val">{im.area}<span style={{ fontSize: '16px' }}>m²</span></div>
              <div className="modal-spec-lbl">Área útil</div>
            </div>
            <div className="modal-spec">
              <div className="modal-spec-val">{im.banheiros}</div>
              <div className="modal-spec-lbl">{im.banheiros === 1 ? 'Banheiro' : 'Banheiros'}</div>
            </div>
            <div className="modal-spec">
              <div className="modal-spec-val">{im.vagas}</div>
              <div className="modal-spec-lbl">{im.vagas === 1 ? 'Vaga' : 'Vagas'}</div>
            </div>
          </div>
          <p className="modal-desc">{im.descricao}</p>
          <ul className="modal-features">
            {im.features.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
          <div className="modal-actions">
            <a className="btn-gold" href={waLink(msg)} target="_blank" rel="noreferrer">
              <WhatsAppIcon /> Falar sobre este imóvel
            </a>
            <button className="btn-ghost" onClick={onClose}>Ver outros</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Icons ── */
function WhatsAppIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
function ArrowIcon() {
  return <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>;
}
function CameraIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 7h3l2-2h8l2 2h3v12H3z" /><circle cx="12" cy="13" r="4" /></svg>;
}
function CloseIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 5l14 14M19 5L5 19" /></svg>;
}
function ChevronIcon({ dir }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      {dir === 'left' ? <path d="M15 6l-6 6 6 6" /> : <path d="M9 6l6 6-6 6" />}
    </svg>
  );
}

Object.assign(window, { Nav, Hero, Imoveis, PropertyModal });
