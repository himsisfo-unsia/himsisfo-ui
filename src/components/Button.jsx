const variants = {
  primary: 'btn-lime tw:bg-action tw:text-brand',
  navy: 'btn-navy',
  outline: 'btn-outline',
  light: 'btn-outline-light',
  ice: 'btn-ice',
  ghost: 'btn-ghost',
}
const sizes = { sm: 'btn-sm', md: '', lg: 'btn-lg' }

function buttonClasses(variant = 'primary', size = 'md', extra = '') {
  return ['btn tw:inline-flex tw:items-center tw:justify-center tw:gap-2.5 tw:rounded-full tw:font-bold tw:focus-visible:outline-offset-4',
    variants[variant], sizes[size], extra].filter(Boolean).join(' ')
}

export function Button({ variant, size, className, type = 'button', ...props }) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />
}

export function LinkButton({ variant, size, className, ...props }) {
  return <a className={buttonClasses(variant, size, className)} {...props} />
}
