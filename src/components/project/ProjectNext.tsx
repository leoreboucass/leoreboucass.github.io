import { Link } from 'react-router-dom'
import { projectById } from '../../content'
import type { ProjectId } from '../../i18n/types'
import { useI18n } from '../../i18n/context'
import { revealDelay } from '../../motion/reveal'
import iconArrowRight from '../../assets/icon-arrow-right.svg'

/** Fim da página de projeto: linha fina e o próximo projeto da sequência. */
export default function ProjectNext({ id }: { id: ProjectId }) {
  const { t } = useI18n()
  const next = projectById(id)
  const nextCopy = t.projects[next.id]

  return (
    <>
      <hr data-reveal className="mt-[70px] border-0 border-t border-line" />

      <div data-reveal style={revealDelay(60)} className="mt-8 flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <p className="text-[13.5px] leading-[1.4] text-muted">{t.projectPage.next}</p>
          <p className="text-[20px] leading-[1.3] font-extrabold tracking-[-0.2px] text-ink">{nextCopy.title}</p>
        </div>
        <Link
          to={`/projetos/${next.slug}`}
          className="text-nav inline-flex items-center gap-2 font-bold text-accent hover:underline"
        >
          {t.projectPage.view}
          <img src={iconArrowRight} alt="" width={13} height={13} className="size-[13px]" />
        </Link>
      </div>
    </>
  )
}
