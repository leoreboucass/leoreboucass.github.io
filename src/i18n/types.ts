export type Locale = 'pt' | 'en'

export const LOCALES: Locale[] = ['pt', 'en']

export type ProjectId = 'bikcraft' | 'pulsar' | 'ckAutoCare' | 'smartly' | 'sobrou'

export type ServiceId = 'ux' | 'ui' | 'designSystem'

export type ProjectCopy = {
  tag: string
  title: string
  description: string
  artAlt: string
}

export type ServiceCopy = {
  title: string
  description: string
}

/** Um cartão de processo: "01 · Pesquisa e concorrentes". */
export type ProjectStep = {
  title: string
  description: string
}

/** Um cartão de número: "72 → 16 s" com a descrição embaixo. */
export type ProjectStat = {
  value: string
  label: string
}

/** Parágrafo com a primeira frase em negrito, usado em Decisões e Aprendizados. */
export type ProjectLeadIn = {
  lead: string
  rest: string
}

/**
 * Uma imagem de bloco. `key` aponta para `images` do projeto em `content.ts`:
 * o texto fica no dicionário, o arquivo fica junto dos outros dados visuais.
 */
export type ProjectBlockImage = {
  key: string
  alt: string
  caption?: string
}

/**
 * Um bloco de conteúdo da página de projeto. Só o rótulo e o título são
 * obrigatórios; cada bloco liga as peças de que precisa, e a ordem de leitura é
 * sempre a mesma: parágrafos, cartões de processo, parágrafos com abertura em
 * negrito, imagens, cartões de número e, por último, a nota em letra menor.
 */
export type ProjectBlock = {
  /** Vem com a barra dupla, como os outros olhos-mágicos: "// Pesquisa". */
  label: string
  title: string
  paragraphs?: string[]
  steps?: ProjectStep[]
  leadIns?: ProjectLeadIn[]
  images?: ProjectBlockImage[]
  /** 2 monta a grade de duas colunas; o padrão é uma imagem por linha. */
  imageColumns?: 1 | 2
  stats?: ProjectStat[]
  footnote?: string
}

/** Texto da página de detalhe de cada projeto. */
export type ProjectPageCopy = {
  description: string[]
  category: string
  role: string
  /** Descreve a imagem grande da página — não confundir com o logo do card. */
  coverAlt: string
  /** Aviso opcional sob a imagem (só o Pulsar tem). */
  imageCaption?: string
  /**
   * Blocos do template novo. Quem não tem ainda cai na página antiga (voltar,
   * título, introdução, ficha, imagem e próximo projeto) — é por aqui que os
   * outros projetos vão migrar.
   */
  blocks?: ProjectBlock[]
}

/** Um cargo na linha do tempo da seção Experiência. */
export type ExperienceEntry = {
  period: string
  /** Vínculo e cidade, em maiúsculas: "CLT · CURITIBA, PR". */
  mode: string
  role: string
  /** O card de freelancer não tem empresa. */
  company?: string
  description: string
  tags: string[]
  /** O cargo atual ganha o card azul. */
  featured?: boolean
}

export type EducationEntry = {
  course: string
  period: string
  /** Certificado em /public/certificados. Sem ele, a linha não vira link. */
  certificate?: string
}
