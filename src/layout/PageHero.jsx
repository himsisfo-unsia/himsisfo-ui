import { Container } from '../components/Elements.jsx'
import PortalArt from './PortalArt.jsx'

export default function PageHero({
  as: Tag = 'section',
  id,
  topic = 'beranda',
  back,
  eyebrow,
  title,
  titleAriaLabel,
  summary,
  actions,
  chips,
  art,
  strip,
  stripAs = 'div',
  stripClassName = '',
  stripAriaLabel,
  className = '',
}) {
  const classes = ['menu-hero', 'portal-hero', 'on-dark', className].filter(Boolean).join(' ')

  return (
    <Tag className={classes} data-topic={topic} id={id}>
      <div className="portal-beam" aria-hidden="true" />
      <Container className="menu-layout portal-grid tw:grid tw:items-center">
        <div className="menu-copy portal-copy tw:min-w-0">
          {back && <div className="portal-back">{back}</div>}
          {eyebrow && (
            <p className="eyebrow portal-kicker tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              <span>{eyebrow}</span>
            </p>
          )}
          <h1 aria-label={titleAriaLabel}>{title}</h1>
          <span className="portal-accent-bar" aria-hidden="true" />
          {summary && <p className="menu-summary portal-summary tw:text-pretty">{summary}</p>}
          {actions && (
            <div className="menu-actions portal-actions tw:flex tw:flex-wrap tw:items-center">
              {actions}
            </div>
          )}
          {chips && <div className="hero-chips portal-chips tw:flex tw:flex-wrap tw:gap-2">{chips}</div>}
        </div>
        <div className="portal-art-stage" aria-hidden="true">
          {art ?? <PortalArt topic={topic} />}
        </div>
      </Container>
      {strip && (
        <Container
          as={stripAs}
          className={['portal-strip', 'portal-dock', stripClassName].filter(Boolean).join(' ')}
          aria-label={stripAriaLabel}
        >
          {strip}
        </Container>
      )}
    </Tag>
  )
}
