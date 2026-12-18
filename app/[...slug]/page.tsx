import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AlfasSite } from '@/components/alfas-site'

const pages = new Set([
  'areas', 'areas/sono', 'workshops', 'workshops/dormir-bem', 'biblioteca', 'noticias',
  'entrar', 'criar-conta', 'recuperar', 'painel', 'perfil', 'definicoes', 'questionario',
  'consentimento', 'pendente', 'resultado-diagnostico', 'resultado-final', 'certificado',
  'conteudo', 'sobre', 'erro', 'admin',
])

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params
  const route = slug.join('/')
  const title = route.split('/').at(-1)?.replaceAll('-', ' ') ?? 'ALFAS'
  return { title: `${title.charAt(0).toUpperCase()}${title.slice(1)} | ALFAS`, description: 'Literacia em Saúde para Jovens — aprende ao teu ritmo com a ALFAS.' }
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const route = slug.join('/')
  if (!pages.has(route)) notFound()
  return <AlfasSite slug={route} />
}
