import { Container } from '../components/Elements.jsx'
import { Icon } from '../icons/IconSprite.jsx'

export default function Footer({ link, asset, email, instagram }) {
  return (
    <footer className="site-footer" id="kontak">
      <Container>
        <div className="footer-top tw:flex tw:flex-wrap tw:items-center tw:justify-between">
          <a className="brand" {...link('index')} aria-label="Beranda HIMSISFO UNSIA">
            <img className="logo-mark" src={asset('img/HIMSISFO.webp')} alt="" />
            <span className="logo-text">
              HIMSISFO<small>Universitas Siber Asia</small>
            </span>
          </a>
          <ul className="footer-contacts" aria-label="Kontak resmi">
            <li>
              <a href={'mailto:' + email}>
                <Icon name="mail" size={17} />
                <span>{email}</span>
              </a>
            </li>
            <li>
              <a href={'https://instagram.com/' + instagram} target="_blank" rel="noopener">
                <Icon name="instagram" size={17} />
                <span>@{instagram}</span>
              </a>
            </li>
          </ul>
        </div>
        <div className="footer-bottom tw:flex tw:flex-wrap tw:items-center">
          <span>© 2026 HIMSISFO UNSIA</span>
          <a href="#konten">
            Kembali ke atas{' '}
            <Icon name="arrow-up" size={16} className="action-icon" />
          </a>
        </div>
      </Container>
    </footer>
  )
}
