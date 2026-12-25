import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuArrowDown, LuArrowUp, LuLock, LuShieldCheck, LuBook, LuBookOpen, LuFile, LuCalendar, LuMessageSquareText, LuUsers, LuGraduationCap, LuSparkles, LuMenu, LuX, LuSun, LuMoon, LuCheck, LuPlus, LuCircleCheck, LuClock, LuSearch, LuChevronDown, LuExternalLink, LuMail, LuSend, LuCopy, LuInfo, LuTriangleAlert, LuHeart, LuCompass, LuLayers, LuPanelsTopLeft, LuCode, LuPen, LuScale, LuTarget, LuFlag, LuDownload, LuVideo, LuQuote, LuAward, LuBriefcase, LuLightbulb, LuEyeOff, LuMapPin, LuZap, LuPalette, LuType, LuGrid2X2, LuFilter, LuRefreshCw, LuLink, LuList, LuArchive, LuUserPlus, LuNewspaper } from 'react-icons/lu'
import { FaInstagram, FaGithub, FaWhatsapp } from 'react-icons/fa6'

const icons = {
  'arrow-left': LuArrowLeft,
  'arrow-right': LuArrowRight,
  'arrow-up-right': LuArrowUpRight,
  'arrow-down': LuArrowDown,
  'arrow-up': LuArrowUp,
  'lock': LuLock,
  'shield': LuShieldCheck,
  'book': LuBook,
  'book-open': LuBookOpen,
  'file': LuFile,
  'calendar': LuCalendar,
  'message': LuMessageSquareText,
  'users': LuUsers,
  'grad': LuGraduationCap,
  'sparkles': LuSparkles,
  'menu': LuMenu,
  'x': LuX,
  'sun': LuSun,
  'moon': LuMoon,
  'check': LuCheck,
  'plus': LuPlus,
  'check-circle': LuCircleCheck,
  'clock': LuClock,
  'search': LuSearch,
  'chevron-down': LuChevronDown,
  'external': LuExternalLink,
  'mail': LuMail,
  'instagram': FaInstagram,
  'send': LuSend,
  'copy': LuCopy,
  'info': LuInfo,
  'alert': LuTriangleAlert,
  'heart': LuHeart,
  'compass': LuCompass,
  'layers': LuLayers,
  'layout': LuPanelsTopLeft,
  'code': LuCode,
  'pen': LuPen,
  'scale': LuScale,
  'target': LuTarget,
  'flag': LuFlag,
  'download': LuDownload,
  'video': LuVideo,
  'quote': LuQuote,
  'award': LuAward,
  'briefcase': LuBriefcase,
  'bulb': LuLightbulb,
  'eye-off': LuEyeOff,
  'map-pin': LuMapPin,
  'zap': LuZap,
  'palette': LuPalette,
  'type': LuType,
  'grid': LuGrid2X2,
  'filter': LuFilter,
  'refresh': LuRefreshCw,
  'link': LuLink,
  'list': LuList,
  'archive': LuArchive,
  'join': LuUserPlus,
  'academic': LuGraduationCap,
  'github': FaGithub,
  'whatsapp': FaWhatsapp,
  'news': LuNewspaper,
}

export function Icon({name, size=20, ...props}) {
  const Glyph = icons[name]
  if (!Glyph) throw new Error('Ikon tidak dikenal: '+name)
  return <Glyph aria-hidden="true" size={size} {...props} />
}

// Keep existing <use> references lightweight across long pages.
export default function IconSprite() {
  return <div id="himsisfo-sprite" aria-hidden="true">
    <svg width="0" height="0" style={{position:'absolute', overflow:'hidden'}}>
      {Object.keys(icons).map(name=>(
        <symbol id={'i-'+name} key={name} viewBox="0 0 24 24">
          <Icon name={name} size={24} />
        </symbol>
      ))}
    </svg>
  </div>
}
