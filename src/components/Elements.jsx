function element(tag, classes) {
  function Element({as: Tag=tag, className='', ...props}) {
    return <Tag className={[classes, className].filter(Boolean).join(' ')} {...props}/>
  }
  return Element
}

export const Badge = element('span','badge tw:inline-flex tw:items-center tw:gap-1.5 tw:rounded-full tw:font-semibold tw:uppercase')
export const Card = element('article','side-card tw:min-w-0 tw:wrap-anywhere')
export const Field = element('div','field tw:min-w-0')
export const Container = element('div','container tw:mx-auto')
