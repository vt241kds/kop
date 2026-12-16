import { useEffect } from 'react'
import '../src/design-system/styles.css'

export const globalTypes = {
  theme: {
    description: 'Тема',
    toolbar: {
      title: 'Тема',
      icon: 'paintbrush',
      items: [
        { value: 'light', title: 'Світла' },
        { value: 'dark', title: 'Темна' },
      ],
      dynamicTitle: true,
    },
  },
}

export const initialGlobals = { theme: 'light' }

function ThemeDecorator({ theme, children }) {
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  return children
}

export const decorators = [
  (Story, context) => (
    <ThemeDecorator theme={context.globals.theme}>
      <Story />
    </ThemeDecorator>
  ),
]

export const parameters = {
  layout: 'centered',
  backgrounds: { disabled: true },
}
