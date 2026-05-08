import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

export type Imovel = {
  id: string
  titulo: string
  descricao: string | null
  bairro: string
  cidade: string
  preco: number
  condominio: number | null
  quartos: number
  banheiros: number
  area_m2: number | null
  vagas: number
  andar: string | null
  status: 'ativo' | 'pausado' | 'rascunho'
  destaque: boolean
  fotos: string[] | null
  created_at: string
  updated_at: string
}

export function formatPreco(valor: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
  }).format(valor)
}

export function whatsappLink(msg: string) {
  const num = process.env.NEXT_PUBLIC_WHATSAPP || '5511999999999'
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`
}
