import { QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { Toaster } from 'sonner'
import { useTheme } from '@/hooks/useTheme'
import { queryClient } from '@/lib/queryClient'
import { ThemeProvider } from './ThemeProvider'

/** Toasts accordés au thème et aux tokens. */
function ThemedToaster() {
  const { theme } = useTheme()
  return (
    <Toaster
      theme={theme}
      position="bottom-right"
      closeButton
      toastOptions={{
        classNames: {
          toast: '!bg-surface !text-text !border-border !font-sans !rounded-lg !shadow-raised',
          description: '!text-text-muted',
          actionButton: '!bg-primary-hover !text-on-primary !font-semibold',
        },
      }}
    />
  )
}

/** Tous les providers de l'application, dans l'ordre où ils dépendent les uns des autres. */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        {children}
        <ThemedToaster />
      </ThemeProvider>
    </QueryClientProvider>
  )
}
