-- ═══════════════════════════════════════════════
--  ROZA IMÓVEIS — Schema do banco de dados
--  Cole isso no Supabase → SQL Editor → Run
-- ═══════════════════════════════════════════════

create table imoveis (
  id          uuid primary key default gen_random_uuid(),
  titulo      text not null,
  descricao   text,
  bairro      text not null,
  cidade      text default 'São Paulo',
  preco       numeric not null,
  condominio  numeric,
  quartos     int not null,
  banheiros   int default 1,
  area_m2     numeric,
  vagas       int default 1,
  andar       text,
  status      text default 'rascunho' check (status in ('ativo','pausado','rascunho')),
  destaque    boolean default false,
  fotos       text[],          -- array de URLs do Supabase Storage
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- Atualiza updated_at automaticamente
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger imoveis_updated_at
  before update on imoveis
  for each row execute function update_updated_at();

-- Acesso público para leitura (site)
alter table imoveis enable row level security;

create policy "Público pode ver imóveis ativos"
  on imoveis for select
  using (status = 'ativo');

create policy "Admin pode fazer tudo"
  on imoveis for all
  using (true)
  with check (true);

-- Storage bucket para fotos
insert into storage.buckets (id, name, public)
values ('imoveis', 'imoveis', true);

create policy "Público pode ver fotos"
  on storage.objects for select
  using (bucket_id = 'imoveis');

create policy "Admin pode upload"
  on storage.objects for insert
  with check (bucket_id = 'imoveis');

create policy "Admin pode deletar"
  on storage.objects for delete
  using (bucket_id = 'imoveis');

-- Dados de exemplo para começar
insert into imoveis (titulo, descricao, bairro, preco, condominio, quartos, banheiros, area_m2, vagas, status, destaque) values
(
  'Apartamento com varanda e lazer completo',
  'Lindo apartamento em Pinheiros com varanda gourmet e lazer completo. Condomínio organizado com taxa em dia. Documentação impecável. Ideal para famílias que buscam segurança e praticidade.',
  'Pinheiros', 680000, 1200, 2, 2, 78, 1, 'ativo', true
),
(
  'Reformado completo, andar alto com vista',
  'Apartamento totalmente reformado no Butantã, andar alto com ótima vista. Acabamento de qualidade, cozinha planejada, banheiro reformado. Pronto para morar.',
  'Butantã', 520000, 900, 2, 1, 65, 1, 'ativo', false
),
(
  'Cobertura duplex com terraço privativo',
  'Cobertura exclusiva em Granja Viana com terraço amplo, churrasqueira e jacuzzi. Vista panorâmica, dois andares, acabamento premium. Uma raridade no mercado.',
  'Granja Viana', 1250000, 2800, 3, 3, 180, 2, 'ativo', true
),
(
  'Apartamento perto do metrô Butantã',
  'Excelente localização a 3 minutos do metrô Butantã. Condomínio com portaria 24h, academia e salão de festas. Ótimo para quem usa transporte público.',
  'Butantã', 490000, 800, 2, 2, 58, 1, 'ativo', false
),
(
  'Apartamento 3 suítes com lazer completo',
  'Espaçoso apartamento no Butantã com 3 suítes, sendo uma máster com closet. Lazer completo: piscina, academia, playground e salão de festas. Condomínio em excelente estado.',
  'Butantã', 890000, 1800, 3, 3, 120, 2, 'ativo', false
);
