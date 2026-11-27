import { Link, useParams } from 'react-router-dom'
import Container from '../components/Container'
import ContactChannels from '../components/ContactChannels'
import ProjectBlock from '../components/project/ProjectBlock'
import ProjectIntro from '../components/project/ProjectIntro'
import ProjectNext from '../components/project/ProjectNext'
import { projectBySlug } from '../content'
import { useI18n } from '../i18n/context'

function NotFound() {
  const { t } = useI18n()
  return (
    <Container className="py-[120px]">
      <h1 className="text-h2 text-ink">{t.projectPage.notFound.title}</h1>
      <p className="text-lead mt-4 max-w-[520px] text-muted">{t.projectPage.notFound.lead}</p>
      <Link to="/" className="text-nav mt-8 inline-flex items-center gap-2 font-bold text-accent hover:underline">
        {t.projectPage.notFound.back}
      </Link>
    </Container>
  )
}

/**
 * Template de página de projeto: topo (ProjectIntro), os blocos que o projeto
 * tiver no dicionário e o próximo projeto. Projeto sem blocos continua com a
 * página curta de antes — é por `blocks` que os outros vão migrar para cá.
 */
export default function ProjectPage() {
  const { slug } = useParams()
  const { t } = useI18n()
  const visual = slug ? projectBySlug(slug) : undefined

  if (!visual) return <NotFound />

  const page = t.projectPages[visual.id]

  return (
    <>
      <Container className="pt-16 pb-[70px] lg:pb-[90px]">
        {/* A coluna de conteúdo é mais estreita que a barra de navegação, como no design. */}
        <div className="mx-auto w-full max-w-[1000px]">
          <ProjectIntro visual={visual} />

          {page.blocks?.map((block) => <ProjectBlock key={block.label} block={block} images={visual.images} />)}

          <ProjectNext id={visual.next} />
        </div>
      </Container>

      {/* O "Fale comigo" fecha as páginas já no template novo. */}
      {page.blocks && <ContactChannels />}
    </>
  )
}
