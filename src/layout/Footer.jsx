import { Container } from '../components/Elements.jsx'
import { LinkButton } from '../components/Button.jsx'
export default function Footer({ link, asset, email, instagram }) {
  return (
    <>
      <footer className="site-footer tw:relative tw:overflow-hidden" id="kontak">
        <div className="footer-glow tw:absolute" aria-hidden="true"></div>
        <Container>
          <div className="signature">
            <h2>
              Dari mahasiswa, <span className="grad-text">untuk mahasiswa.</span>
            </h2>
            <LinkButton {...link('pedoman')} variant="light">
              Pedoman Sikap <span aria-hidden="true">↗</span>
            </LinkButton>
          </div>
          <div className="footer-grid tw:relative tw:grid">
            <div className="footer-brand">
              <a className="brand" {...link('index')} aria-label="HIMSISFO UNSIA — Beranda">
                <img className="logo-mark" src={asset('img/HIMSISFO.png')} alt="" />
                <span className="logo-text">
                  HIMSISFO<small>Universitas Siber Asia</small>
                </span>
              </a>
              <p>
                Himpunan Mahasiswa Sistem Informasi
                <br />
                Universitas Siber Asia
              </p>
              <div className="footer-tagline tw:flex tw:flex-wrap tw:mt-5 tw:font-semibold tw:uppercase">
                <span className="t-connect">Connect</span> · <span className="t-create">Create</span> ·{' '}
                <span className="t-empower">Empower</span>
              </div>
            </div>
            <div className="footer-col">
              <h4>Mahasiswa</h4>
              <a {...link('akademik')}>Akademik</a>
              <a {...link('kegiatan')}>Kegiatan</a>
              <a {...link('redaksi')}>Redaksi</a>
              <a {...link('karya')}>Karya Mahasiswa</a>
              <a {...link('aspirasi')}>Aspirasi</a>
              <a {...link('aspirasi', '?mode=pendampingan')}>Pendampingan</a>
            </div>
            <div className="footer-col">
              <h4>Organisasi</h4>
              <a {...link('tentang')}>Tentang HIMA</a>
              <a {...link('rekrutmen')}>Rekrutmen &amp; Kaderisasi</a>
              <a {...link('tentang', '#struktur')}>Kepengurusan</a>
              <a {...link('tentang', '#program')}>Program Kerja</a>
              <a {...link('tentang', '#lpj')}>Transparansi &amp; LPJ</a>
              <a {...link('akademik', '#integritas')}>Integritas Akademik</a>
            </div>
            <div className="footer-col channels">
              <h4>Kontak resmi</h4>
              <a href={'mailto:' + email}>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-mail"></use>
                </svg>
                {email}
              </a>
              <a href={'https://instagram.com/' + instagram} target="_blank" rel="noopener">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-instagram"></use>
                </svg>
                @{instagram}
              </a>
            </div>
          </div>
          <div className="footer-bottom tw:relative tw:flex tw:flex-wrap tw:justify-between">
            <span>© 2026 HIMSISFO UNSIA</span>
            <span>Prototipe desain — artikel, karya, dan agenda bersifat contoh.</span>
            <a href="#konten">Kembali ke atas ↑</a>
          </div>
        </Container>
      </footer>
    </>
  )
}
