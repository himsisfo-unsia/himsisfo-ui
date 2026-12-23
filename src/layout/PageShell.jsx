import Header from './Header.jsx'
import Footer from './Footer.jsx'
import IconSprite from '../icons/IconSprite.jsx'

export default function PageShell({ site, contacts, children }) {
  return (
    <>
      <IconSprite />
      <a className="skip-link" href="#konten">Lewati ke konten</a>
      <Header {...site} />
      {children}
      <Footer {...site} {...contacts} />
    </>
  )
}
