# Roza Imóveis — Guia de Deploy

## Estrutura do projeto

```
roza-imoveis/
├── src/
│   ├── app/
│   │   ├── page.tsx          ← Página principal do site
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── admin/
│   │   │   └── page.tsx      ← Painel da Roza (rozaimoveis.com/admin)
│   │   └── api/
│   │       └── gerar-descricao/
│   │           └── route.ts  ← IA para gerar descrições
│   ├── components/
│   │   └── site/             ← Nav, Hero, ImoveisList, Sobre, etc.
│   └── lib/
│       └── supabase.ts       ← Cliente do banco de dados
├── supabase-schema.sql       ← Cole isso no Supabase para criar o banco
├── .env.local.example        ← Copie para .env.local e preencha
└── package.json
```

---

## Passo a passo — do zero ao ar

### 1. Supabase (banco de dados)

1. Acesse [supabase.com](https://supabase.com) e crie uma conta gratuita
2. Clique em **New Project**
3. Dê um nome (ex: `roza-imoveis`) e escolha uma senha forte
4. Aguarde criar (~1 min)
5. Vá em **SQL Editor** → cole todo o conteúdo de `supabase-schema.sql` → clique **Run**
6. Vá em **Settings → API** e copie:
   - `Project URL` → vai em `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → vai em `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 2. Anthropic API (IA de descrição)

1. Acesse [console.anthropic.com](https://console.anthropic.com)
2. Crie uma conta e vá em **API Keys**
3. Clique **Create Key** e copie → vai em `ANTHROPIC_API_KEY`
4. Adicione crédito (US$ 5 já dura meses com o uso da Roza)

### 3. Configurar variáveis de ambiente

```bash
# Na raiz do projeto, copie o arquivo de exemplo:
cp .env.local.example .env.local

# Abra .env.local e preencha com seus valores reais
```

### 4. Rodar localmente (teste)

```bash
npm install
npm run dev
# Abra http://localhost:3000
# Painel: http://localhost:3000/admin
```

### 5. GitHub

```bash
git init
git add .
git commit -m "inicial: roza imoveis"
git remote add origin https://github.com/SEU_USUARIO/roza-imoveis.git
git push -u origin main
```

### 6. Vercel (hospedagem gratuita)

1. Acesse [vercel.com](https://vercel.com) e crie conta com GitHub
2. Clique **Add New → Project**
3. Selecione o repositório `roza-imoveis`
4. Em **Environment Variables**, adicione uma por uma:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `ANTHROPIC_API_KEY`
   - `NEXT_PUBLIC_WHATSAPP` (ex: `5511999999999`)
   - `NEXT_PUBLIC_ADMIN_PASS` (senha do painel)
5. Clique **Deploy** → aguarde ~2 min → site no ar!

### 7. Domínio (rozaimoveis.com)

1. Compre o domínio em [registro.br](https://registro.br) (~R$ 40/ano) ou GoDaddy/Namecheap
2. Na Vercel → seu projeto → **Settings → Domains**
3. Adicione `rozaimoveis.com` e siga as instruções de DNS

---

## Usando o painel

- Acesse: `https://rozaimoveis.com/admin`
- Senha: o que você definiu em `NEXT_PUBLIC_ADMIN_PASS`
- Para cada imóvel: preencha título, bairro, preço → clique **Gerar com IA** para descrição → **Publicar**

## Custos mensais estimados

| Serviço | Custo |
|---------|-------|
| Vercel | Gratuito |
| Supabase | Gratuito (até 500MB) |
| Anthropic API | ~R$ 2–10/mês |
| Domínio | ~R$ 3,50/mês (R$ 40/ano) |
| **Total** | **~R$ 5–15/mês** |

---

Dúvidas? Volte ao Claude e descreva onde travou. 🚀
