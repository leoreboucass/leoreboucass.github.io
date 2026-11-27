/**
 * Dados que não mudam com o idioma: contatos, imagens e as cores de cada card.
 * Todo o texto do site fica em `src/i18n/pt.ts` e `src/i18n/en.ts`.
 */

import coverBikcraft from './assets/cover-bikcraft.webp'
import coverCkAutoCare from './assets/cover-ck-auto-care.webp'
import coverPulsar from './assets/cover-pulsar.webp'
import iconServiceDs from './assets/icon-service-ds.svg'
import iconServiceUi from './assets/icon-service-ui.svg'
import iconServiceUx from './assets/icon-service-ux.svg'
import logoBikcraft from './assets/logo-bikcraft.svg'
import logoCkAutoCare from './assets/logo-ckautocare.svg'
import logoPulsarBruceLee from './assets/logo-pulsar-brucelee.png'
import logoSmartly from './assets/logo-smartly.webp'
import type { ProjectId, ServiceId } from './i18n/types'

export const EMAIL = 'reboucas.contato1@gmail.com'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/leonardo-reboucas-busato/'

/** Só dígitos, com país e DDD: +55 41 99527-1187. */
export const WHATSAPP = '5541995271187'

/** Texto visível do WhatsApp: +55 (41) 99999-8888 */
export const whatsappDisplay = (n: string) =>
  n.length === 13 ? `+${n.slice(0, 2)} (${n.slice(2, 4)}) ${n.slice(4, 9)}-${n.slice(9)}` : n

/** Caminho do currículo em /public. */
export const CV_URL = '/cv.pdf'

export const BRAND = ['Leonardo', 'Rebouças']

/**
 * A arte de cada card é um gradiente de 153.6° com paradas em 14.286% / 53.571% / 85.714%,
 * exatamente como no Figma.
 */
const gradient = (from: string, via: string, to: string) =>
  `linear-gradient(153.6deg, ${from} 14.286%, ${via} 53.571%, ${to} 85.714%)`

/**
 * Painéis dos estudos de caso. Cada imagem vai para o WebP em dois tamanhos
 * (2000px e 900px) e o Vite resolve os endereços na hora do build.
 */
const caseStudyFiles = import.meta.glob('./assets/projetos/**/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
}) as Record<string, string>

export type ProjectImage = {
  src: string
  srcSet?: string
  width: number
  height: number
}

/**
 * Monta src + srcset a partir do nome base: `<nome>-2000.webp` e `<nome>-900.webp`.
 * As medidas são as da versão de 2000px e servem só para reservar a proporção.
 */
const panel = (project: string, name: string, width: number, height: number): ProjectImage => {
  const url = (size: number) => {
    const path = `./assets/projetos/${project}/${name}-${size}.webp`
    const file = caseStudyFiles[path]
    // Erro na carga do módulo: um nome errado aparece no dev, não numa imagem quebrada.
    if (!file) throw new Error(`Imagem de projeto não encontrada: ${path}`)
    return file
  }

  return { src: url(2000), srcSet: `${url(900)} 900w, ${url(2000)} 2000w`, width, height }
}

/** As chaves são as que o dicionário usa em `blocks[].images[].key`. */
const sobrouImages = {
  capa: panel('sobrou', '01-capa', 2000, 1125),
  resultados: panel('sobrou', '10-resultados', 2000, 904),
  antesDepoisFiado: panel('sobrou', '11-antes-depois-fiado', 2000, 1285),
  antesDepoisInicio: panel('sobrou', '12-antes-depois-inicio', 2000, 1250),
  telasPrimeiroUso: panel('sobrou', '06-telas-primeiro-uso', 2000, 1083),
  telasDiaADia: panel('sobrou', '07-telas-dia-a-dia', 2000, 1083),
  telasAnotar: panel('sobrou', '08-telas-anotar', 2000, 1377),
  telasFiado: panel('sobrou', '09-telas-fiado', 2000, 1377),
  telasCompletas: panel('sobrou', '17-telas-completas', 2000, 827),
  evolucaoVisual: panel('sobrou', '13-evolucao-visual', 2000, 1368),
  designSystem: panel('sobrou', '14-design-system', 2000, 874),
  ilustracoes: panel('sobrou', '15-ilustracoes', 2000, 995),
}

export type ProjectVisual = {
  id: ProjectId
  /** Endereço da página do projeto: /projetos/<slug> */
  slug: string
  year: string
  /** Projeto sugerido no rodapé da página de detalhe. */
  next: ProjectId
  /** Fundo da arte do card: gradiente ou cor chapada. */
  background: string
  /** Arte do card na home: o fundo com o logo por cima. */
  art: ProjectImage & {
    /** Imagem que preenche o card inteiro, em vez de um logo centralizado. */
    fill?: boolean
  }
  /** Imagem grande da página do projeto. Sem ela, a página reusa a arte do card. */
  cover?: ProjectImage
  /** Protótipo navegável; sem link, o botão "Ver protótipo" não aparece. */
  prototypeUrl?: string
  /** Painéis dos blocos, achados pela chave que o dicionário cita. */
  images?: Record<string, ProjectImage>
}

/** A ordem aqui é a ordem em que os cards aparecem na home. */
export const projectVisuals: ProjectVisual[] = [
  {
    id: 'sobrou',
    slug: 'sobrou',
    year: '2026',
    next: 'bikcraft',
    // Azul do próprio painel da capa: as faixas do card somem dentro dele.
    background: '#2340d6',
    art: { ...sobrouImages.capa, fill: true },
    cover: sobrouImages.capa,
    prototypeUrl:
      'https://www.figma.com/proto/6doqsPRYbCMCzZGv1Vdot8/App-financeiro-para-autonomos?node-id=103-4331&p=f&viewport=531%2C233%2C0.17&t=8KQ3wJEEHCK2dbOk-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=103%3A4331&show-proto-sidebar=1&page-id=103%3A4330',
    images: sobrouImages,
  },
  {
    id: 'bikcraft',
    slug: 'bikcraft',
    year: '2023',
    next: 'ckAutoCare',
    background: gradient('#eab255', '#c9762c', '#9c4f1c'),
    art: { src: logoBikcraft, width: 136, height: 32 },
    cover: { src: coverBikcraft, width: 1000, height: 620 },
  },
  {
    id: 'pulsar',
    slug: 'pulsar-x2-bruce-lee',
    year: '2025',
    next: 'smartly',
    background: gradient('#37373d', '#1c1c20', '#101013'),
    art: { src: logoPulsarBruceLee, width: 300, height: 32 },
    cover: { src: coverPulsar, width: 1000, height: 620 },
  },
  {
    id: 'ckAutoCare',
    slug: 'ck-auto-care',
    year: '2025',
    next: 'pulsar',
    background: gradient('#4a4d55', '#2b2d33', '#16171a'),
    art: { src: logoCkAutoCare, width: 125, height: 79 },
    cover: { src: coverCkAutoCare, width: 1000, height: 620 },
  },
  {
    id: 'smartly',
    slug: 'smartly-brasil',
    year: '2026',
    next: 'sobrou',
    // Único card com fundo chapado: o logo é escuro e pede superfície clara.
    background: '#f1f1f1',
    art: { src: logoSmartly, width: 400, height: 197 },
  },
]

export const projectBySlug = (slug: string) => projectVisuals.find((p) => p.slug === slug)
export const projectById = (id: ProjectId) => projectVisuals.find((p) => p.id === id)!

export type ServiceVisual = {
  id: ServiceId
  icon: string
  featured?: boolean
}

export const serviceVisuals: ServiceVisual[] = [
  { id: 'ux', icon: iconServiceUx },
  { id: 'ui', icon: iconServiceUi, featured: true },
  { id: 'designSystem', icon: iconServiceDs },
]
