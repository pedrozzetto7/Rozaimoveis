/* global React, ReactDOM, IMOVEIS, formatPreco */
const { useState: aUseState, useEffect: aUseEffect, useRef: aUseRef, useMemo: aUseMemo } = React;

/* ── Seed admin list from public site data, augmented with admin-only fields */
const seed = IMOVEIS.map((im, i) => ({
  ...im,
  status: i === 4 ? 'rascunho' : i === 3 ? 'pausado' : 'ativo',
  views: [248, 412, 178, 52, 0, 134][i] ?? 0,
  contatos: [12, 18, 7, 2, 0, 5][i] ?? 0,
  atualizado: ['há 2 dias', 'há 5 dias', 'há 1 semana', 'há 3 dias', 'hoje', 'há 2 semanas'][i] ?? 'recente',
}));

function App() {
  const [authed, setAuthed] = aUseState(true); // open by default for prototype
  const [view, setView] = aUseState('dashboard'); // dashboard | novo | editar
  const [imoveis, setImoveis] = aUseState(seed);
  const [editing, setEditing] = aUseState(null);
  const [tab, setTab] = aUseState('todos');
  const [q, setQ] = aUseState('');

  if (!authed) {
    return <Login onSubmit={() => setAuthed(true)} />;
  }

  const open = (im) => { setEditing(im); setView('editar'); };
  const novo = () => { setEditing(null); setView('novo'); };
  const close = () => { setEditing(null); setView('dashboard'); };

  return (
    <div className="adm-shell">
      <Sidebar view={view} setView={setView} novo={novo} />
      <div className="adm-main">
        <Topbar view={view} editing={editing} onNovo={novo} onClose={close} />
        <div className="adm-content">
          {view === 'dashboard' && (
            <Dashboard
              imoveis={imoveis} tab={tab} setTab={setTab} q={q} setQ={setQ}
              onOpen={open} onNovo={novo}
              onDelete={(id) => setImoveis(list => list.filter(i => i.id !== id))}
            />
          )}
          {(view === 'novo' || view === 'editar') && (
            <Form
              editing={editing}
              onCancel={close}
              onSave={(data, status) => {
                if (editing) {
                  setImoveis(list => list.map(i => i.id === editing.id ? { ...i, ...data, status } : i));
                } else {
                  setImoveis(list => [{ ...data, id: String(Date.now()), status, views: 0, contatos: 0, atualizado: 'agora' }, ...list]);
                }
                close();
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Login ── */
function Login({ onSubmit }) {
  const [v, setV] = aUseState('');
  const [err, setErr] = aUseState('');
  return (
    <div className="adm-login">
      <div className="adm-login-box">
        <div className="nav-logo">RO<span className="dot">·</span>ZA</div>
        <div className="adm-login-sub">Painel administrativo</div>
        <input
          className="adm-login-input"
          type="password"
          placeholder="Senha de acesso"
          value={v}
          onChange={e => setV(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              if (v) onSubmit();
              else setErr('Digite a senha');
            }
          }}
        />
        {err && <div className="adm-login-err">{err}</div>}
        <button
          className="adm-btn adm-btn-gold"
          onClick={() => v ? onSubmit() : setErr('Digite a senha')}
        >
          Entrar →
        </button>
        <div className="adm-login-foot">
          Acesso restrito · <a href="Roza Imoveis.html">voltar ao site</a>
        </div>
      </div>
    </div>
  );
}

/* ── Sidebar ── */
function Sidebar({ view, setView, novo }) {
  const items = [
    { v: 'dashboard', label: 'Dashboard', icon: <IcGrid /> },
    { v: 'imoveis', label: 'Meus imóveis', icon: <IcBuilding />, alias: 'dashboard' },
    { v: 'novo', label: 'Novo imóvel', icon: <IcPlus />, click: novo },
  ];
  return (
    <aside className="adm-side">
      <div className="adm-side-logo">
        <div className="nav-logo">RO<span className="dot">·</span>ZA</div>
        <div className="sub">Admin · v1.0</div>
      </div>
      <div className="adm-side-nav">
        <div className="adm-side-section">Geral</div>
        {items.map(it => {
          const active = view === it.v || view === it.alias && it.v === 'imoveis';
          return (
            <button
              key={it.label}
              className={'adm-side-item ' + (active ? 'on' : '')}
              onClick={() => it.click ? it.click() : setView(it.v === 'imoveis' ? 'dashboard' : it.v)}
            >
              {it.icon} {it.label}
            </button>
          );
        })}
        <div className="adm-side-section">Site</div>
        <a className="adm-side-item" href="Roza Imoveis.html" target="_blank" rel="noreferrer">
          <IcExternal /> Ver site público
        </a>
      </div>
      <div className="adm-side-user">
        <div className="adm-side-avatar">R</div>
        <div>
          <div className="adm-side-name">Rozalinda</div>
          <div className="adm-side-role">Corretora</div>
        </div>
      </div>
    </aside>
  );
}

/* ── Top bar ── */
function Topbar({ view, editing, onNovo, onClose }) {
  const title = view === 'dashboard'
    ? 'Meus imóveis'
    : view === 'novo' ? 'Novo imóvel' : `Editar — ${editing?.titulo || ''}`;
  return (
    <div className="adm-top">
      <div className="adm-top-title">{title}</div>
      <div className="adm-top-actions">
        {view === 'dashboard' ? (
          <>
            <a className="adm-btn adm-btn-ghost" href="Roza Imoveis.html" target="_blank" rel="noreferrer">
              <IcExternal /> Ver site
            </a>
            <button className="adm-btn adm-btn-gold" onClick={onNovo}>
              <IcPlus /> Novo imóvel
            </button>
          </>
        ) : (
          <button className="adm-btn adm-btn-ghost" onClick={onClose}>
            ← Voltar
          </button>
        )}
      </div>
    </div>
  );
}

/* ── Dashboard ── */
function Dashboard({ imoveis, tab, setTab, q, setQ, onOpen, onNovo, onDelete }) {
  const ativos = imoveis.filter(i => i.status === 'ativo').length;
  const pausados = imoveis.filter(i => i.status === 'pausado').length;
  const rascunhos = imoveis.filter(i => i.status === 'rascunho').length;
  const totalContatos = imoveis.reduce((s, i) => s + (i.contatos || 0), 0);

  const list = imoveis
    .filter(i => tab === 'todos' || i.status === tab)
    .filter(i => !q || (i.titulo + ' ' + i.bairro).toLowerCase().includes(q.toLowerCase()));

  const statusLabel = { ativo: 'Ativo', pausado: 'Pausado', rascunho: 'Rascunho' };

  return (
    <>
      <div className="adm-stats">
        <div className="adm-stat">
          <div className="adm-stat-val">{imoveis.length}</div>
          <div className="adm-stat-lbl">Total</div>
          <div className="adm-stat-trend">No portfólio</div>
        </div>
        <div className="adm-stat">
          <div className="adm-stat-val"><span className="gold">{ativos}</span></div>
          <div className="adm-stat-lbl">Publicados</div>
          <div className="adm-stat-trend">Aparecendo no site</div>
        </div>
        <div className="adm-stat">
          <div className="adm-stat-val">{pausados}<span style={{ color: 'var(--muted-3)', fontSize: 18 }}> · {rascunhos}</span></div>
          <div className="adm-stat-lbl">Pausados / Rascunhos</div>
          <div className="adm-stat-trend">Não aparecem no site</div>
        </div>
        <div className="adm-stat">
          <div className="adm-stat-val">{totalContatos}</div>
          <div className="adm-stat-lbl">Contatos · 30d</div>
          <div className="adm-stat-trend"><span className="up">↑ 24%</span> vs mês passado</div>
        </div>
      </div>

      <div className="adm-toolbar">
        <div className="adm-search">
          <IcSearch />
          <input
            placeholder="Buscar por título ou bairro..."
            value={q}
            onChange={e => setQ(e.target.value)}
          />
        </div>
        <div className="adm-tabs">
          {[
            ['todos', 'Todos', imoveis.length],
            ['ativo', 'Ativos', ativos],
            ['pausado', 'Pausados', pausados],
            ['rascunho', 'Rascunhos', rascunhos],
          ].map(([k, l, c]) => (
            <button key={k} className={'adm-tab ' + (tab === k ? 'on' : '')} onClick={() => setTab(k)}>
              {l} <span style={{ opacity: 0.5, marginLeft: 4 }}>{c}</span>
            </button>
          ))}
        </div>
      </div>

      <table className="adm-table">
        <thead>
          <tr>
            <th>Imóvel</th>
            <th>Preço</th>
            <th>Detalhes</th>
            <th>Status</th>
            <th>Contatos · 30d</th>
            <th>Atualizado</th>
            <th style={{ textAlign: 'right' }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {list.length === 0 ? (
            <tr><td colSpan={7} style={{ textAlign: 'center', color: 'var(--muted)', padding: '48px 0' }}>Nenhum imóvel encontrado.</td></tr>
          ) : list.map(im => (
            <tr key={im.id}>
              <td>
                <div className="td-imovel">
                  <div className="td-thumb" style={{ backgroundImage: `url(${im.fotos[0]})` }} />
                  <div>
                    <div className="td-title-line">
                      {im.titulo}
                      {im.destaque && <span className="adm-badge destaque-mini">Destaque</span>}
                    </div>
                    <div className="td-bairro-line">{im.bairro} · {im.bairroSub}</div>
                  </div>
                </div>
              </td>
              <td className="td-price">{formatPreco(im.preco)}</td>
              <td className="td-meta">{im.quartos} dorms · {im.area}m² · {im.vagas} {im.vagas === 1 ? 'vaga' : 'vagas'}</td>
              <td>
                <span className={'adm-badge ' + im.status}>
                  <span className="dot" />{statusLabel[im.status]}
                </span>
              </td>
              <td className="td-meta">{im.contatos} contato{im.contatos !== 1 ? 's' : ''} · {im.views} views</td>
              <td className="td-meta">{im.atualizado}</td>
              <td>
                <div className="td-actions">
                  <button className="adm-act" onClick={() => onOpen(im)}>Editar</button>
                  <button className="adm-act del" onClick={() => {
                    if (confirm(`Remover "${im.titulo}"?`)) onDelete(im.id);
                  }}>Remover</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

/* ── Form (new / edit) ── */
function Form({ editing, onCancel, onSave }) {
  const [form, setForm] = aUseState(() => ({
    titulo: editing?.titulo || '',
    bairro: editing?.bairro || 'Pinheiros',
    bairroSub: editing?.bairroSub || '',
    preco: editing?.preco || '',
    condominio: editing?.condominio || '',
    iptu: editing?.iptu || '',
    quartos: editing?.quartos || 2,
    suites: editing?.suites || 0,
    banheiros: editing?.banheiros || 1,
    area: editing?.area || '',
    vagas: editing?.vagas || 1,
    andar: editing?.andar || '',
    descricao: editing?.descricao || '',
    features: editing?.features || [],
    fotos: editing?.fotos || [],
    destaque: editing?.destaque || false,
  }));

  const up = (k, v) => setForm(f => ({ ...f, [k]: v }));

  /* ── AI typing effect ── */
  const [aiText, setAiText] = aUseState('');
  const [aiTyping, setAiTyping] = aUseState(false);
  const aiRef = aUseRef(null);

  const generateAI = () => {
    if (!form.titulo || !form.bairro) {
      alert('Preencha título e bairro antes de gerar a descrição.');
      return;
    }
    const tpl = composeAIDescription(form);
    setAiText('');
    setAiTyping(true);
    if (aiRef.current) clearInterval(aiRef.current);
    let i = 0;
    aiRef.current = setInterval(() => {
      i += Math.max(2, Math.round(Math.random() * 5));
      if (i >= tpl.length) {
        setAiText(tpl);
        setAiTyping(false);
        clearInterval(aiRef.current);
      } else {
        setAiText(tpl.slice(0, i));
      }
    }, 22);
  };

  aUseEffect(() => () => aiRef.current && clearInterval(aiRef.current), []);

  return (
    <div className="adm-form">
      <div>
        <div className="adm-card">
          <h3>{editing ? 'Editar imóvel' : 'Novo imóvel'}</h3>
          <div className="adm-card-sub">Os campos com título, bairro e preço são obrigatórios para publicar.</div>

          <div className="adm-section-label">Informações básicas</div>
          <div className="adm-grid">
            <div className="adm-field full">
              <label>Título do anúncio</label>
              <input value={form.titulo} onChange={e => up('titulo', e.target.value)}
                placeholder="Ex: Apartamento 3 dormitórios com varanda integrada" />
            </div>
            <div className="adm-field">
              <label>Bairro</label>
              <select value={form.bairro} onChange={e => up('bairro', e.target.value)}>
                <option>Pinheiros</option>
                <option>Butantã</option>
                <option>Granja Viana</option>
                <option>Vila Madalena</option>
                <option>Outro</option>
              </select>
            </div>
            <div className="adm-field">
              <label>Sub-localização</label>
              <input value={form.bairroSub} onChange={e => up('bairroSub', e.target.value)}
                placeholder="Ex: Rua dos Pinheiros" />
            </div>
            <div className="adm-field">
              <label>Preço</label>
              <div className="adm-prefix">
                <span>R$</span>
                <input type="number" value={form.preco} onChange={e => up('preco', e.target.value)} placeholder="1.290.000" />
              </div>
            </div>
            <div className="adm-field">
              <label>Condomínio · /mês</label>
              <div className="adm-prefix">
                <span>R$</span>
                <input type="number" value={form.condominio} onChange={e => up('condominio', e.target.value)} placeholder="1.180" />
              </div>
            </div>
            <div className="adm-field">
              <label>IPTU · /mês</label>
              <div className="adm-prefix">
                <span>R$</span>
                <input type="number" value={form.iptu} onChange={e => up('iptu', e.target.value)} placeholder="320" />
              </div>
            </div>
            <div className="adm-field">
              <label>Andar</label>
              <input value={form.andar} onChange={e => up('andar', e.target.value)} placeholder="Ex: 12º andar" />
            </div>
          </div>

          <div className="adm-section-label">Detalhes</div>
          <div className="adm-grid">
            <div className="adm-field">
              <label>Dormitórios</label>
              <select value={form.quartos} onChange={e => up('quartos', Number(e.target.value))}>
                {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className="adm-field">
              <label>Suítes</label>
              <select value={form.suites} onChange={e => up('suites', Number(e.target.value))}>
                {[0,1,2,3,4].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className="adm-field">
              <label>Banheiros</label>
              <select value={form.banheiros} onChange={e => up('banheiros', Number(e.target.value))}>
                {[1,2,3,4].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className="adm-field">
              <label>Vagas</label>
              <select value={form.vagas} onChange={e => up('vagas', Number(e.target.value))}>
                {[0,1,2,3,4].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className="adm-field">
              <label>Área útil (m²)</label>
              <input type="number" value={form.area} onChange={e => up('area', e.target.value)} placeholder="92" />
            </div>
          </div>

          <div className="adm-section-label">Descrição</div>
          <div className="adm-grid">
            <div className="adm-field full">
              <label>Texto do anúncio</label>
              <textarea
                value={form.descricao}
                onChange={e => up('descricao', e.target.value)}
                placeholder="Conte sobre o imóvel: planta, diferenciais, prédio, vizinhança..."
              />
              <div className="hint">Dica: descreva o que outros corretores não falam — vizinhança, ventilação, vagas demarcadas, manutenção do prédio.</div>
            </div>
          </div>

          <div className="adm-ai">
            <div className="adm-ai-head">
              <div className="adm-ai-title">
                <span className="pulse" />
                Descrição com IA
              </div>
              <div className="adm-ai-hint">A IA escreve no seu tom — direto, sem clichê — usando título, bairro e métricas.</div>
            </div>
            <div className="adm-ai-output">
              {aiText ? (
                <span className={aiTyping ? 'adm-ai-typing' : ''}>{aiText}</span>
              ) : (
                <span className="placeholder">Clique em "Gerar com IA" para receber uma sugestão de texto baseada nos campos preenchidos acima.</span>
              )}
            </div>
            <div className="adm-ai-actions">
              <button className="adm-btn adm-btn-gold adm-btn-sm" onClick={generateAI} disabled={aiTyping}>
                {aiTyping ? <><IcLoader /> Gerando...</> : <><IcSparkle /> {aiText ? 'Gerar nova versão' : 'Gerar com IA'}</>}
              </button>
              {aiText && !aiTyping && (
                <>
                  <button className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => { up('descricao', aiText); setAiText(''); }}>
                    Usar esse texto
                  </button>
                  <button className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => { up('descricao', (form.descricao ? form.descricao + '\n\n' : '') + aiText); setAiText(''); }}>
                    Adicionar à descrição
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="adm-section-label">Fotos</div>
          <UploadGrid fotos={form.fotos} onChange={(fotos) => up('fotos', fotos)} />
        </div>
      </div>

      <div className="adm-side-card">
        <div className="adm-prev">
          <div className="adm-prev-img" style={form.fotos[0] ? { backgroundImage: `url(${form.fotos[0]})` } : null}>
            {!form.fotos[0] && <div className="empty">R</div>}
          </div>
          <div className="adm-prev-body">
            <div className="adm-prev-bairro">{form.bairro}{form.bairroSub ? ` · ${form.bairroSub}` : ''}</div>
            <div className="adm-prev-title">{form.titulo || 'Título do anúncio aparece aqui'}</div>
            <div className="adm-prev-meta">
              {form.quartos || '—'} dorm · {form.area || '—'}m² · {form.vagas} {form.vagas === 1 ? 'vaga' : 'vagas'}
            </div>
            <div className="adm-prev-price">
              {form.preco ? formatPreco(Number(form.preco)) : 'R$ —'}
            </div>
          </div>
        </div>

        <div className="adm-publish">
          <h4>Publicação</h4>
          <button className="adm-toggle" onClick={() => up('destaque', !form.destaque)} type="button">
            <span>Destacar na home</span>
            <span className={'adm-switch ' + (form.destaque ? 'on' : '')} />
          </button>
          <div className="adm-actions-row">
            <button className="adm-btn adm-btn-gold" onClick={() => onSave(form, 'ativo')}>
              Publicar imóvel →
            </button>
            <button className="adm-btn adm-btn-ghost" onClick={() => onSave(form, 'rascunho')}>
              Salvar como rascunho
            </button>
            <button className="adm-btn adm-btn-ghost" onClick={onCancel}>
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Upload Grid ── */
function UploadGrid({ fotos, onChange }) {
  const stockRef = aUseRef([
    'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&auto=format&fit=crop',
  ]);
  const add = () => {
    const next = stockRef.current[fotos.length % stockRef.current.length];
    onChange([...fotos, next]);
  };
  const remove = (i) => onChange(fotos.filter((_, j) => j !== i));

  return (
    <div className="adm-uploads">
      {fotos.map((f, i) => (
        <div key={i} className="adm-upload-tile" style={{ backgroundImage: `url(${f})` }}>
          {i === 0 && <span className="adm-upload-cover-tag">Capa</span>}
          <button className="adm-upload-rm" onClick={() => remove(i)} title="Remover">
            <IcX />
          </button>
        </div>
      ))}
      <button className="adm-upload-tile empty" onClick={add}>
        <IcUpload />
        Adicionar foto
      </button>
    </div>
  );
}

/* ── AI description composer (fake but plausible) ── */
function composeAIDescription(f) {
  const bairroPhrase = {
    Pinheiros: 'em rua tranquila de Pinheiros, próximo ao Largo da Batata',
    Butantã: 'em região consolidada do Butantã, com fácil acesso à Marginal',
    'Granja Viana': 'em condomínio fechado da Granja Viana, com infraestrutura completa',
    'Vila Madalena': 'no coração da Vila Madalena, a poucos minutos do metrô',
  }[f.bairro] || `em ${f.bairro}`;

  const m2 = f.area ? `${f.area}m² ` : '';
  const dorms = f.quartos ? `${f.quartos} dormitório${f.quartos > 1 ? 's' : ''}` : 'dormitórios';
  const suite = f.suites > 0 ? ` sendo ${f.suites === 1 ? 'um suíte' : `${f.suites} suítes`}` : '';
  const vagas = f.vagas ? `${f.vagas} ${f.vagas === 1 ? 'vaga' : 'vagas'} de garagem` : '';
  const andar = f.andar ? ` · ${f.andar}` : '';

  return `Apartamento de planta inteligente ${bairroPhrase}. ${m2}distribuídos com ${dorms}${suite}, sala ampla com varanda integrada e cozinha funcional${andar}. ${vagas ? vagas + '. ' : ''}Edifício com manutenção exemplar e poucos vizinhos por andar — pronto para morar.

Diferenciais: ventilação cruzada, andar alto, condomínio enxuto e localização que facilita a rotina sem abrir mão da tranquilidade.`;
}

/* ── Icons ── */
function IcGrid()      { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>; }
function IcBuilding()  { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="4" y="3" width="16" height="18"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/></svg>; }
function IcPlus()      { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 5v14M5 12h14"/></svg>; }
function IcExternal()  { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 5h5v5M19 5l-9 9M19 14v5H5V5h5"/></svg>; }
function IcSearch()    { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>; }
function IcSparkle()   { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M12 4v4M12 16v4M4 12h4M16 12h4M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/></svg>; }
function IcLoader()    { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ animation: 'spin 1s linear infinite' }}><path d="M12 4v4M12 16v4M4 12h4M16 12h4"/></svg>; }
function IcUpload()    { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M12 16V4M7 9l5-5 5 5M4 18v2h16v-2"/></svg>; }
function IcX()         { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="12" height="12"><path d="M5 5l14 14M19 5L5 19"/></svg>; }

const _spinKeyframes = document.createElement('style');
_spinKeyframes.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(_spinKeyframes);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
