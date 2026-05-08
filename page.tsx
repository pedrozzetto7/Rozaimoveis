'use client'
import { useState, useEffect } from 'react'
import { supabase, Imovel, formatPreco } from '@/lib/supabase'
import styles from './admin.module.css'

type View = 'dashboard' | 'novo' | 'editar'

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [view, setView] = useState<View>('dashboard')
  const [imoveis, setImoveis] = useState<Imovel[]>([])
  const [editando, setEditando] = useState<Imovel | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (authed) fetchImoveis()
  }, [authed])

  async function fetchImoveis() {
    const { data } = await supabase
      .from('imoveis')
      .select('*')
      .order('created_at', { ascending: false })
    setImoveis(data || [])
  }

  function login() {
    if (senha === (process.env.NEXT_PUBLIC_ADMIN_PASS || 'roza2025')) {
      setAuthed(true)
    } else {
      setErro('Senha incorreta')
    }
  }

  function editarImovel(im: Imovel) {
    setEditando(im)
    setView('editar')
  }

  async function deletarImovel(id: string) {
    if (!confirm('Remover este imóvel?')) return
    await supabase.from('imoveis').delete().eq('id', id)
    fetchImoveis()
  }

  if (!authed) return <LoginScreen senha={senha} setSenha={setSenha} login={login} erro={erro} />

  const ativos = imoveis.filter(i => i.status === 'ativo').length
  const rascunhos = imoveis.filter(i => i.status === 'rascunho').length

  return (
    <div className={styles.shell}>
      <Sidebar view={view} setView={setView} setEditando={setEditando} />
      <div className={styles.main}>
        <div className={styles.topbar}>
          <span className={styles.topbarTitle}>
            {view === 'dashboard' ? 'Dashboard' : view === 'novo' ? 'Novo imóvel' : 'Editar imóvel'}
          </span>
          <div className={styles.topbarActions}>
            <button className={styles.btnOutline} onClick={() => { setView('dashboard'); fetchImoveis() }}>Ver imóveis</button>
            <button className={styles.btnGold} onClick={() => { setEditando(null); setView('novo') }}>+ Novo imóvel</button>
          </div>
        </div>

        <div className={styles.content}>
          {view === 'dashboard' && (
            <Dashboard
              imoveis={imoveis}
              ativos={ativos}
              rascunhos={rascunhos}
              onEditar={editarImovel}
              onDeletar={deletarImovel}
              onNovo={() => { setEditando(null); setView('novo') }}
            />
          )}
          {(view === 'novo' || view === 'editar') && (
            <ImovelForm
              inicial={editando}
              onSalvo={() => { fetchImoveis(); setView('dashboard') }}
              onCancelar={() => setView('dashboard')}
            />
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Login ── */
function LoginScreen({ senha, setSenha, login, erro }: any) {
  return (
    <div className={styles.loginWrap}>
      <div className={styles.loginBox}>
        <div className={styles.loginLogo}>RO<span>·</span>ZA</div>
        <div className={styles.loginSub}>Painel administrativo</div>
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={e => setSenha(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && login()}
          className={styles.loginInput}
        />
        {erro && <p className={styles.loginErro}>{erro}</p>}
        <button className={styles.btnGold} style={{ width: '100%' }} onClick={login}>
          Entrar
        </button>
      </div>
    </div>
  )
}

/* ── Sidebar ── */
function Sidebar({ view, setView, setEditando }: any) {
  return (
    <div className={styles.sidebar}>
      <div className={styles.sbLogo}>
        <div className={styles.sbLogoText}>RO<span>·</span>ZA</div>
        <div className={styles.sbSub}>Admin panel</div>
      </div>
      <div className={styles.sbMenu}>
        <div className={styles.sbSection}>Main</div>
        {[
          { label: 'Dashboard', v: 'dashboard' },
          { label: 'Meus imóveis', v: 'dashboard' },
          { label: 'Novo imóvel', v: 'novo' },
        ].map(item => (
          <div
            key={item.label}
            className={`${styles.sbItem} ${view === item.v && item.label !== 'Dashboard' || (view === 'dashboard' && item.label === 'Dashboard') ? styles.sbActive : ''}`}
            onClick={() => { setEditando(null); setView(item.v) }}
          >
            {item.label}
          </div>
        ))}
        <div className={styles.sbSection}>Site</div>
        <a href="/" target="_blank" className={styles.sbItem}>Ver site ↗</a>
      </div>
      <div className={styles.sbUser}>
        <div className={styles.sbAvatar}>R</div>
        <div>
          <div className={styles.sbName}>Roza</div>
          <div className={styles.sbRole}>Corretora</div>
        </div>
      </div>
    </div>
  )
}

/* ── Dashboard / Lista ── */
function Dashboard({ imoveis, ativos, rascunhos, onEditar, onDeletar, onNovo }: any) {
  const statusLabel: Record<string, string> = { ativo: 'Ativo', pausado: 'Pausado', rascunho: 'Rascunho' }
  const statusClass: Record<string, string> = { ativo: 'ativo', pausado: 'pausado', rascunho: 'rascunho' }

  return (
    <>
      <div className={styles.statsRow}>
        {[
          { val: imoveis.length, label: 'Total de imóveis' },
          { val: ativos, label: 'Imóveis ativos' },
          { val: imoveis.length - ativos - rascunhos, label: 'Pausados' },
          { val: rascunhos, label: 'Rascunhos' },
        ].map(s => (
          <div key={s.label} className={styles.scard}>
            <div className={styles.scardVal}>{s.val}</div>
            <div className={styles.scardLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Imóvel</th>
            <th>Bairro</th>
            <th>Preço</th>
            <th>Quartos</th>
            <th>Status</th>
            <th style={{ textAlign: 'right' }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {imoveis.map((im: Imovel) => (
            <tr key={im.id}>
              <td className={styles.tdTitle}>{im.titulo}</td>
              <td>{im.bairro}</td>
              <td className={styles.tdPrice}>{formatPreco(im.preco)}</td>
              <td>{im.quartos} quartos</td>
              <td>
                <span className={`${styles.badge} ${styles[statusClass[im.status]]}`}>
                  {statusLabel[im.status]}
                </span>
              </td>
              <td>
                <div className={styles.tdActions}>
                  <button className={styles.actBtn} onClick={() => onEditar(im)}>Editar</button>
                  <button className={`${styles.actBtn} ${styles.actDel}`} onClick={() => onDeletar(im.id)}>Remover</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

/* ── Formulário ── */
function ImovelForm({ inicial, onSalvo, onCancelar }: { inicial: Imovel | null, onSalvo: () => void, onCancelar: () => void }) {
  const [form, setForm] = useState({
    titulo: inicial?.titulo || '',
    bairro: inicial?.bairro || '',
    preco: inicial?.preco?.toString() || '',
    condominio: inicial?.condominio?.toString() || '',
    quartos: inicial?.quartos?.toString() || '2',
    banheiros: inicial?.banheiros?.toString() || '1',
    area_m2: inicial?.area_m2?.toString() || '',
    vagas: inicial?.vagas?.toString() || '1',
    andar: inicial?.andar || '',
    descricao: inicial?.descricao || '',
    status: inicial?.status || 'rascunho',
    destaque: inicial?.destaque || false,
  })
  const [iaTexto, setIaTexto] = useState('')
  const [iaLoading, setIaLoading] = useState(false)
  const [salvando, setSalvando] = useState(false)

  function up(field: string, val: any) {
    setForm(f => ({ ...f, [field]: val }))
  }

  async function gerarDescricaoIA() {
    if (!form.titulo) return alert('Preencha o título primeiro')
    setIaLoading(true)
    try {
      const res = await fetch('/api/gerar-descricao', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo: form.titulo, bairro: form.bairro, quartos: form.quartos, area: form.area_m2 }),
      })
      const data = await res.json()
      setIaTexto(data.descricao)
    } catch {
      alert('Erro ao gerar. Tente novamente.')
    }
    setIaLoading(false)
  }

  async function salvar(status: string) {
    if (!form.titulo || !form.bairro || !form.preco) return alert('Preencha título, bairro e preço.')
    setSalvando(true)
    const payload = {
      ...form,
      preco: parseFloat(form.preco.replace(/\D/g, '')),
      condominio: form.condominio ? parseFloat(form.condominio.replace(/\D/g, '')) : null,
      quartos: parseInt(form.quartos),
      banheiros: parseInt(form.banheiros),
      area_m2: form.area_m2 ? parseFloat(form.area_m2) : null,
      vagas: parseInt(form.vagas),
      status,
      descricao: form.descricao || iaTexto || null,
    }
    if (inicial?.id) {
      await supabase.from('imoveis').update(payload).eq('id', inicial.id)
    } else {
      await supabase.from('imoveis').insert(payload)
    }
    setSalvando(false)
    onSalvo()
  }

  return (
    <div className={styles.formPanel}>
      <div className={styles.formTitle}>{inicial ? 'Editar imóvel' : 'Cadastrar novo imóvel'}</div>

      <div className={styles.formSection}>Informações básicas</div>
      <div className={styles.formGrid}>
        <Field label="Título do anúncio" span={2}>
          <input value={form.titulo} onChange={e => up('titulo', e.target.value)} placeholder="Ex: Apartamento 2 quartos com varanda" />
        </Field>
        <Field label="Bairro / Região">
          <select value={form.bairro} onChange={e => up('bairro', e.target.value)}>
            <option value="">Selecione...</option>
            <option>Pinheiros</option><option>Butantã</option><option>Granja Viana</option><option>Outro</option>
          </select>
        </Field>
        <Field label="Preço (R$)">
          <input value={form.preco} onChange={e => up('preco', e.target.value)} placeholder="Ex: 680000" />
        </Field>
        <Field label="Condomínio / mês (R$)">
          <input value={form.condominio} onChange={e => up('condominio', e.target.value)} placeholder="Ex: 1200" />
        </Field>
        <Field label="Destaque na home">
          <select value={form.destaque ? 'sim' : 'nao'} onChange={e => up('destaque', e.target.value === 'sim')}>
            <option value="nao">Não</option><option value="sim">Sim — aparece primeiro</option>
          </select>
        </Field>
      </div>

      <div className={styles.formSection}>Detalhes</div>
      <div className={styles.formGrid}>
        <Field label="Quartos">
          <select value={form.quartos} onChange={e => up('quartos', e.target.value)}>
            <option value="1">1 quarto</option><option value="2">2 quartos</option>
            <option value="3">3 quartos</option><option value="4">4+ quartos</option>
          </select>
        </Field>
        <Field label="Banheiros">
          <select value={form.banheiros} onChange={e => up('banheiros', e.target.value)}>
            <option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4+</option>
          </select>
        </Field>
        <Field label="Área (m²)">
          <input value={form.area_m2} onChange={e => up('area_m2', e.target.value)} placeholder="Ex: 78" />
        </Field>
        <Field label="Vagas de garagem">
          <select value={form.vagas} onChange={e => up('vagas', e.target.value)}>
            <option value="0">Sem vaga</option><option value="1">1 vaga</option>
            <option value="2">2 vagas</option><option value="3">3+</option>
          </select>
        </Field>
        <Field label="Andar">
          <input value={form.andar} onChange={e => up('andar', e.target.value)} placeholder="Ex: 8º andar" />
        </Field>
        <Field label="Status">
          <select value={form.status} onChange={e => up('status', e.target.value)}>
            <option value="ativo">Ativo — publicado</option>
            <option value="pausado">Pausado</option>
            <option value="rascunho">Rascunho</option>
          </select>
        </Field>
      </div>

      <div className={styles.formSection}>Descrição</div>
      <Field label="Texto do anúncio" span={2}>
        <textarea
          value={form.descricao}
          onChange={e => up('descricao', e.target.value)}
          placeholder="Descreva o imóvel, diferenciais, condomínio, localização..."
          style={{ height: '100px' }}
        />
      </Field>

      <div className={styles.iaRow}>
        <button className={styles.iaBtn} onClick={gerarDescricaoIA} disabled={iaLoading}>
          <div className={styles.pulse} />
          {iaLoading ? 'Gerando...' : 'Gerar com IA'}
        </button>
        <span className={styles.iaHint}>A IA escreve o texto com base no título e bairro</span>
      </div>
      {iaTexto && (
        <div className={styles.iaResult}>
          <div className={styles.iaResultLabel}>Sugestão da IA</div>
          <p className={styles.iaResultText}>{iaTexto}</p>
          <button className={styles.btnGoldSm} onClick={() => { up('descricao', iaTexto); setIaTexto('') }}>
            Usar esse texto
          </button>
        </div>
      )}

      <div className={styles.formSection}>Fotos</div>
      <div className={styles.uploadArea}>
        <div className={styles.uploadIcon}>+</div>
        <div className={styles.uploadTxt}>Clique para adicionar fotos</div>
        <div className={styles.uploadSub}>JPG, PNG até 10MB — upload vai direto para o Supabase Storage</div>
      </div>

      <div className={styles.formActions}>
        <button className={styles.btnOutline} onClick={onCancelar}>Cancelar</button>
        <button className={styles.btnOutline} onClick={() => salvar('rascunho')} disabled={salvando}>
          {salvando ? 'Salvando...' : 'Salvar rascunho'}
        </button>
        <button className={styles.btnGold} onClick={() => salvar('ativo')} disabled={salvando}>
          {salvando ? 'Publicando...' : 'Publicar imóvel'}
        </button>
      </div>
    </div>
  )
}

function Field({ label, children, span }: { label: string, children: React.ReactNode, span?: number }) {
  return (
    <div style={{ gridColumn: span === 2 ? '1 / -1' : undefined, display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 400 }}>
        {label}
      </label>
      {children}
    </div>
  )
}
