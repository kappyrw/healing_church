'use client'

import { Moon, Sun } from 'lucide-react'
import { useState, useSyncExternalStore } from 'react'

type ThemePreference = 'system' | 'light' | 'dark'

type ThemeToggleProps = {
  initialPreference: ThemePreference
}

const systemThemeQuery = '(prefers-color-scheme: dark)'

function subscribeToSystemTheme(onChange: () => void) {
  const mediaQuery = window.matchMedia(systemThemeQuery)
  mediaQuery.addEventListener('change', onChange)
  return () => mediaQuery.removeEventListener('change', onChange)
}

function getSystemDarkSnapshot() {
  return window.matchMedia(systemThemeQuery).matches
}

function getSystemDarkServerSnapshot() {
  return false
}

export function ThemeToggle({ initialPreference }: ThemeToggleProps) {
  const [preference, setPreference] = useState<ThemePreference>(initialPreference)
  const systemPrefersDark = useSyncExternalStore(
    subscribeToSystemTheme,
    getSystemDarkSnapshot,
    getSystemDarkServerSnapshot,
  )
  const isDark = preference === 'dark' || (preference === 'system' && systemPrefersDark)

  function toggleTheme() {
    const nextPreference: ThemePreference =
      preference === 'system'
        ? isDark ? 'light' : 'dark'
        : preference === 'light' ? 'dark' : 'system'

    document.documentElement.classList.toggle('dark', nextPreference === 'dark')
    document.documentElement.classList.toggle('light', nextPreference === 'light')
    document.documentElement.classList.toggle('system', nextPreference === 'system')

    if (nextPreference === 'system') {
      document.documentElement.style.removeProperty('color-scheme')
    } else {
      document.documentElement.style.colorScheme = nextPreference
    }

    const secureCookie = window.location.protocol === 'https:' ? '; Secure' : ''
    document.cookie = `site-theme=${nextPreference}; Max-Age=31536000; Path=/; SameSite=Lax${secureCookie}`
    setPreference(nextPreference)
  }

  const nextPreference =
    preference === 'system'
      ? isDark ? 'light' : 'dark'
      : preference === 'light' ? 'dark' : 'system'
  const currentLabel = preference === 'system' ? `system (${isDark ? 'dark' : 'light'})` : preference

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Currently ${currentLabel} theme. Activate to switch to ${nextPreference} theme.`}
      title={`Currently ${currentLabel} theme. Activate to switch to ${nextPreference} theme.`}
    >
      {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </button>
  )
}
