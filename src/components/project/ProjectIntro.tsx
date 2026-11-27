import { Link } from 'react-router-dom'
import { CONTENT_SIZES } from './constants'
import type { ProjectVisual } from '../../content'
import { useI18n } from '../../i18n/context'
import { revealDelay } from '../../motion/reveal'
import iconEye from '../../assets/icon-eye.svg'

/**
 * Topo da página de projeto: voltar, título, introdução, ficha com o botão do
 * protótipo e a imagem principal. Vale para qualquer projeto — o botão só
 * aparece quando o projeto tem `prototypeUrl`, e a imagem cai na arte do card
 * quando ainda não existe captura própria.
 */
export default function ProjectIntro({ visual }: { visual: ProjectVisual }) {
  const { t } = useI18n()
  const copy = t.projects[visual.id]
  const page = t.projectPages[visual.id]

  const meta = [
    { label: t.projectPage.category, value: page.category },
    { label: t.projectPage.role, value: page.role },
    { label: t.projectPage.year, value: visual.year },
  ]

  return (
    <>
      <Link
        to="/"
        data-reveal
        className="inline-flex items-center gap-2 text-[14.5px] leading-[1.4] text-body transition-colors hover:text-ink"
      >
        <span aria-hidden="true" className="text-[17px] leading-none">
          &lsaquo;
        </span>
        {t.projectPage.back}
      </Link>

      {/* Caixa alta só nas páginas já no template novo, para não mexer nas outras. */}
      <h1
        data-reveal
        style={revealDelay(60)}
        className={`text-project mt-5 text-ink ${page.blocks ? 'uppercase' : ''}`}
      >
        {copy.title}
      </h1>

      {/* Sem vão entre os parágrafos: nas imagens de referência eles correm seguidos. */}
      <div className="mt-7 flex flex-col">
        {page.description.map((paragraph, index) => (
          <p
            key={paragraph.slice(0, 24)}
            data-reveal
            style={revealDelay(120 + index * 60)}
            className="text-[15.4px] leading-[1.72] text-body"
          >
            {paragraph}
          </p>
        ))}
      </div>

      <div
        data-reveal
        style={revealDelay(120)}
        className="mt-11 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between sm:gap-8"
      >
        <dl className="flex flex-wrap items-end gap-x-6 gap-y-4">
          {meta.map((item, index) => (
            <div key={item.label} className="flex items-end gap-6">
              {index > 0 && (
                <span aria-hidden="true" className="text-[18px] leading-[1.6] text-line">
                  /
                </span>
              )}
              <div className="flex flex-col gap-1.5">
                <dt className="text-[13px] leading-[1.4] text-muted">{item.label}</dt>
                <dd className="text-[16px] leading-[1.4] font-medium text-ink">{item.value}</dd>
              </div>
            </div>
          ))}
        </dl>

        {visual.prototypeUrl && (
          <a
            href={visual.prototypeUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="text-nav inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-pill bg-ink px-[26px] py-3 font-semibold text-white transition-opacity hover:opacity-85 sm:w-auto"
          >
            {t.projectPage.prototype}
            <img src={iconEye} alt="" width={16} height={16} className="size-4" />
          </a>
        )}
      </div>

      <figure data-reveal style={revealDelay(60)} className="mt-10">
        {/* A imagem define a própria proporção — trocar por outra de formato diferente continua funcionando. */}
        {visual.cover ? (
          <img
            src={visual.cover.src}
            srcSet={visual.cover.srcSet}
            sizes={visual.cover.srcSet ? CONTENT_SIZES : undefined}
            alt={page.coverAlt}
            width={visual.cover.width}
            height={visual.cover.height}
            // A imagem principal é a maior coisa acima da dobra: carrega cedo.
            fetchPriority="high"
            className="h-auto w-full rounded-[14px]"
          />
        ) : (
          /* Sem captura própria ainda: reusa a arte do card sobre o mesmo fundo. */
          <div
            className="flex aspect-[1000/620] items-center justify-center overflow-hidden rounded-[14px]"
            style={{ background: visual.background }}
          >
            <img
              src={visual.art.src}
              alt={page.coverAlt}
              width={visual.art.width}
              height={visual.art.height}
              className="max-h-[62%] w-[58%] max-w-[580px] object-contain"
            />
          </div>
        )}
        {page.imageCaption && (
          <figcaption className="mt-3 text-[13.5px] leading-[1.5] text-muted">{page.imageCaption}</figcaption>
        )}
      </figure>
    </>
  )
}
