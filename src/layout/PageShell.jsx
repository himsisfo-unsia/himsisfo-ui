import { features } from './menu.js'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import IconSprite, { Icon } from '../icons/IconSprite.jsx'

export default function PageShell({ site, contacts, children }) {
  return (
    <>
      <IconSprite />
      <a className="skip-link" href="#konten">Lewati ke konten</a>
      <Header {...site} />
      {children}
      <Footer {...site} {...contacts} />
      {features.rekrutmen && site.active !== 'rekrutmen' && (
        <a className="join-float tw:fixed tw:flex tw:items-center tw:rounded-full" {...site.link('rekrutmen')} aria-label="Gabung HIMSISFO">
          <Icon name="join" />
          <span>Gabung<span className="tw:max-sm:hidden"> HIMSISFO</span></span>
        </a>
      )}
    </>
  )
}
