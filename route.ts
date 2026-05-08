import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { titulo, bairro, quartos, area } = await req.json()

    const prompt = `Você é a Roza, uma corretora de imóveis experiente em São Paulo.
Escreva uma descrição de anúncio para este apartamento:

- Título: ${titulo}
- Bairro: ${bairro || 'São Paulo'}
- Quartos: ${quartos || 2}
- Área: ${area ? area + 'm²' : 'não informada'}

A descrição deve ser:
- 3 a 4 frases curtas e diretas
- Tom consultivo, sem exagero ou urgência falsa
- Destacar segurança, localização e praticidade
- Sem clichês como "imperdível", "oportunidade única", "sonho"
- Linguagem simples, acessível para famílias 40+

Responda APENAS com o texto da descrição, sem título, sem aspas, sem explicação.`

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY!,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 300,
        messages: [{ role: 'user', content: prompt }],
      }),
    })

    const data = await response.json()
    const descricao = data.content?.[0]?.text?.trim() || 'Não foi possível gerar a descrição.'

    return NextResponse.json({ descricao })
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao gerar descrição' }, { status: 500 })
  }
}
