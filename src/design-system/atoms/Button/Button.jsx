import './Button.css'

/**
 * Кнопка. `as` дозволяє відрендерити її іншим елементом (напр. Link з роутера).
 * `pressed` — стан перемикача (aria-pressed).
 */
export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  pressed,
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'ds-button',
    `ds-button--${variant}`,
    `ds-button--${size}`,
    pressed ? 'ds-button--pressed' : '',
    className,
  ].filter(Boolean).join(' ')

  const buttonProps = Component === 'button' ? { type: 'button', 'aria-pressed': pressed } : {}

  return (
    <Component className={classes} {...buttonProps} {...rest}>
      {children}
    </Component>
  )
}
