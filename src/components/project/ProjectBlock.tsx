import { CONTENT_SIZES, HALF_COLUMN_SIZES } from './constants'
import type { ProjectImage } from '../../content'
import type { ProjectBlock as Block } from '../../i18n/types'
import { revealDelay } from '../../motion/reveal'

/**
 * Um bloco da página de projeto: rótulo "// SEÇÃO", título e as peças que o
 * bloco pedir, sempre nesta ordem — parágrafos, cartões de processo, parágrafos
 * com abertura em negrito, imagens, cartões de número e a nota em letra menor.
 *
 * O texto vem do dicionário e as imagens vêm de `content.ts`, achadas pela
 * chave; uma chave sem imagem é ignorada, para o bloco não quebrar a página.
 */
export default function ProjectBlock({
  block,
  images = {},
}: {
  block: Block
  images?: Record<string, ProjectImage>
}) {
  const gallery = (block.images ?? [])
    .map((item) => ({ ...item, image: images[item.key] }))
    .filter((item): item is typeof item & { image: ProjectImage } => Boolean(item.image))

  const twoColumns = block.imageColumns === 2

  return (
    <section className="mt-[64px] lg:mt-[80px]">
      <p data-reveal className="text-eyebrow text-accent uppercase">
        {block.label}
      </p>

      <h2 data-reveal style={revealDelay(70)} className="text-block mt-3.5 max-w-[720px] text-ink">
        {block.title}
      </h2>

      {block.paragraphs && (
        <div className="mt-5 flex flex-col gap-4">
          {block.paragraphs.map((paragraph, index) => (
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
      )}

      {block.steps && (
        <ol className="mt-8 flex flex-col gap-3">
          {block.steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal
              style={revealDelay(index * 60)}
              className="flex gap-4 rounded-[10px] border border-line bg-surface px-5 py-[18px] sm:gap-6 sm:px-6 sm:py-5"
            >
              {/* O número é a posição na lista: o dicionário só guarda o texto. */}
              <span className="text-[13px] leading-[1.5] pt-px font-bold text-accent tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[16px] leading-[1.35] font-extrabold tracking-[-0.01em] text-ink">{step.title}</h3>
                <p className="text-[14.5px] leading-[1.62] text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      )}

      {block.leadIns && (
        <div className="mt-6 flex flex-col gap-4">
          {block.leadIns.map((item, index) => (
            <p
              key={item.lead}
              data-reveal
              style={revealDelay(index * 60)}
              className="text-[15.4px] leading-[1.72] text-body"
            >
              <strong className="font-bold text-ink">{item.lead}</strong> {item.rest}
            </p>
          ))}
        </div>
      )}

      {gallery.length > 0 && (
        <div className={`mt-8 grid gap-6 ${twoColumns ? 'sm:grid-cols-2' : ''}`}>
          {gallery.map((item, index) => (
            <figure key={item.key} data-reveal style={revealDelay(index * 60)}>
              {/* Os painéis têm texto miúdo: o clique abre o arquivo em tamanho cheio. */}
              <a
                href={item.image.src}
                target="_blank"
                rel="noreferrer noopener"
                className="block overflow-hidden rounded-[14px] border border-line transition-shadow duration-200 hover:shadow-raised"
              >
                <img
                  src={item.image.src}
                  srcSet={item.image.srcSet}
                  sizes={twoColumns ? HALF_COLUMN_SIZES : CONTENT_SIZES}
                  alt={item.alt}
                  width={item.image.width}
                  height={item.image.height}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </a>
              {item.caption && (
                <figcaption className="mt-3 text-[13.5px] leading-[1.5] text-muted">{item.caption}</figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {block.stats && (
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {block.stats.map((stat, index) => (
            <div
              key={stat.value}
              data-reveal
              style={revealDelay(index * 90)}
              className="flex flex-col gap-2.5 rounded-[10px] border border-line bg-surface px-6 py-[22px]"
            >
              <p className="text-[26px] leading-[1.15] font-extrabold tracking-[-0.03em] text-ink">{stat.value}</p>
              <p className="text-[14px] leading-[1.55] text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      )}

      {block.footnote && (
        <p data-reveal className="mt-7 text-[13px] leading-[1.6] text-muted">
          {block.footnote}
        </p>
      )}
    </section>
  )
}
