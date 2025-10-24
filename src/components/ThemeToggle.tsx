import { useTheme } from '@/theme/useTheme'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark'

  const toggle = () => setTheme(isDark ? 'light' : 'dark')

  return (
    <button
      onClick={toggle}
      aria-pressed={isDark}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      style={{
        padding: '8px 12px',
        borderRadius: '8px',
        border: '1px solid var(--border)',
        background: 'var(--card)',
        color: 'var(--text)',
        cursor: 'pointer',
        boxShadow: 'var(--shadow-sm)'
      }}
    >
      {isDark ? '🌞 Light' : '🌙 Dark'}
    </button>
  )
}
