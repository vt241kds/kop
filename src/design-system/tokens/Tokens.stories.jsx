import Stack from '../atoms/Stack/Stack.jsx'
import Grid from '../atoms/Grid/Grid.jsx'
import Card from '../molecules/Card/Card.jsx'
import './Tokens.css'

const COLORS = [
  'color-bg', 'color-surface', 'color-surface-hover', 'color-border', 'color-text', 'color-text-muted',
  'color-primary', 'color-primary-hover', 'color-primary-soft',
  'color-danger', 'color-danger-soft', 'color-success', 'color-success-soft',
  'color-warning', 'color-warning-soft', 'color-info', 'color-info-soft',
]
const SPACES = ['space-1', 'space-2', 'space-3', 'space-4', 'space-5', 'space-6', 'space-7']
const RADII = ['radius-sm', 'radius-md', 'radius-lg', 'radius-full']
const SHADOWS = ['shadow-sm', 'shadow-md']
const FONT_SIZES = ['font-size-xs', 'font-size-sm', 'font-size-md', 'font-size-lg', 'font-size-xl', 'font-size-2xl']

function TokenCard({ title, children }) {
  return <Card title={title}>{children}</Card>
}

export default {
  title: 'Foundations/Tokens',
  parameters: { layout: 'padded' },
}

export const Colors = {
  render: () => (
    <TokenCard title="Кольори (перемикайте тему на панелі Storybook)">
      <Grid min="sm">
        {COLORS.map((name) => (
          <div key={name} className="tokens-swatch">
            <div className="tokens-swatch__color" style={{ background: `var(--${name})` }} />
            <code>--{name}</code>
          </div>
        ))}
      </Grid>
    </TokenCard>
  ),
}

export const Typography = {
  render: () => (
    <TokenCard title="Типографіка">
      <Stack gap="sm">
        {FONT_SIZES.map((name) => (
          <div key={name} style={{ fontSize: `var(--${name})` }}>
            Землетруси <code>--{name}</code>
          </div>
        ))}
      </Stack>
    </TokenCard>
  ),
}

export const Spacing = {
  render: () => (
    <TokenCard title="Відступи">
      <Stack gap="sm">
        {SPACES.map((name) => (
          <Stack key={name} direction="row" gap="md" align="center">
            <div className="tokens-space" style={{ width: `var(--${name})` }} />
            <code>--{name}</code>
          </Stack>
        ))}
      </Stack>
    </TokenCard>
  ),
}

export const RadiiAndShadows = {
  render: () => (
    <TokenCard title="Радіуси та тіні">
      <Stack direction="row" gap="lg" wrap>
        {RADII.map((name) => (
          <div key={name} className="tokens-box" style={{ borderRadius: `var(--${name})` }}>
            <code>--{name}</code>
          </div>
        ))}
        {SHADOWS.map((name) => (
          <div key={name} className="tokens-box" style={{ boxShadow: `var(--${name})` }}>
            <code>--{name}</code>
          </div>
        ))}
      </Stack>
    </TokenCard>
  ),
}
