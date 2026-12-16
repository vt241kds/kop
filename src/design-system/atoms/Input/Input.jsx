import '../_shared/control.css'

// Контрольоване поле: value та onChange передаються ззовні.
export default function Input({ size = 'md', invalid = false, className = '', ...rest }) {
  const classes = [
    'ds-control',
    `ds-control--${size}`,
    invalid ? 'ds-control--invalid' : '',
    className,
  ].filter(Boolean).join(' ')

  return <input type="text" className={classes} aria-invalid={invalid || undefined} {...rest} />
}
