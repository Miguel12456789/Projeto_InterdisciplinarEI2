import type { Metadata } from 'next'
import { AlfasHome } from '@/components/alfas-site'

export const metadata: Metadata = {
  title: 'ALFAS — Percebe a tua saúde. Decide com confiança.',
  description: 'Webinars e workshops de literacia em saúde para jovens. Aprende ao teu ritmo e acompanha a tua evolução.',
}

export default function Page() {
  return <AlfasHome />
}
