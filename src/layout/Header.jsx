import { Container } from '../components/Elements.jsx'
import { LinkButton } from '../components/Button.jsx'
import { defaultMenu } from './menu.js'
function Brand({ link, asset }) {
  return (
    <a className="brand" {...link('index')} aria-label="HIMSISFO UNSIA — Beranda">
      <img className="logo-mark" src={asset('img/HIMSISFO.png')} alt="" />
      <span className="logo-text">
        HIMSISFO<small>Universitas Siber Asia</small>
      </span>
    </a>
  )
}
function Navigation({ link, active, menu, mobile = false }) {
  return (
    <nav
      className={mobile ? 'mobile-nav' : 'main-nav'}
      aria-label={mobile ? 'Navigasi seluler' : 'Navigasi utama'}
    >
      {menu.map(([route, label, full], index) => (
        <a
          key={route}
          className={mobile ? undefined : 'nav-link'}
          {...link(route)}
          data-label={mobile ? undefined : full}
          aria-current={active === route ? 'page' : undefined}
        >
          {mobile ? full || label : label}
          {mobile && <span>{String(index + 1).padStart(2, '0')}</span>}
        </a>
      ))}
    </nav>
  )
}
function MobileMenu({ menu, link, asset, active }) {
  return (
    <div className="mobile-menu" id="mobile-menu" aria-hidden="true" inert>
      <div className="mobile-menu-head">
        <Brand link={link} asset={asset} />
        <button className="icon-btn" type="button" data-menu-close aria-label="Tutup menu">
          <svg className="icon" aria-hidden="true">
            <use href="#i-x" />
          </svg>
        </button>
      </div>
      <Navigation menu={menu} mobile link={link} active={active} />
      <div className="mobile-menu-foot">
        <LinkButton {...link('aspirasi')}>
          <svg className="icon icon-sm" aria-hidden="true">
            <use href="#i-message" />
          </svg>
          Aspirasi &amp; Pendampingan
        </LinkButton>
        <p>
          <strong>Connect, Create, Empower.</strong>
          <br />
          Ruang layanan mahasiswa PJJ Sistem Informasi UNSIA — kapan pun kamu sempat.
        </p>
      </div>
    </div>
  )
}
export default function Header({ menu = defaultMenu, link, asset, active }) {
  return (
    <>
      <header className="site-header">
        <Container className="nav-wrap">
          <Brand link={link} asset={asset} />
          <Navigation menu={menu} link={link} active={active} />
          <div className="nav-actions">
            <button
              className="icon-btn"
              type="button"
              data-theme-toggle
              aria-label="Ganti ke mode gelap"
              title="Ganti ke mode gelap"
            >
              <svg className="icon theme-icon-moon" aria-hidden="true">
                <use href="#i-moon"></use>
              </svg>
              <svg className="icon theme-icon-sun" aria-hidden="true">
                <use href="#i-sun"></use>
              </svg>
            </button>
            <LinkButton
              size="sm"
              className="nav-cta"
              {...link('aspirasi')}
              aria-current={active === 'aspirasi' ? 'page' : undefined}
            >
              <svg className="icon icon-sm" aria-hidden="true">
                <use href="#i-message"></use>
              </svg>
              Aspirasi
            </LinkButton>
            <button
              className="icon-btn menu-toggle"
              type="button"
              data-menu-toggle
              aria-label="Buka menu"
              aria-expanded="false"
              aria-controls="mobile-menu"
            >
              <svg className="icon" aria-hidden="true">
                <use href="#i-menu"></use>
              </svg>
            </button>
          </div>
        </Container>
      </header>
      <MobileMenu menu={menu} link={link} asset={asset} active={active} />
    </>
  )
}
