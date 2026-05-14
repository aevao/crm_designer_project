import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'

import { useThemeStore } from '@/features/theme/model/theme-store'
import { ThemeSync } from '@/features/theme/ui/ThemeSync'
import { ProtectedRoute } from '@/features/auth/ui/ProtectedRoute'
import { CrmChatPage } from '@/pages/crm/ui/CrmChatPage'
import { CrmDashboardPage } from '@/pages/crm/ui/CrmDashboardPage'
import { CrmLayout } from '@/pages/crm/ui/CrmLayout'
import { CrmOrderDetailPage } from '@/pages/crm/ui/CrmOrderDetailPage'
import { CrmOrderNewPage } from '@/pages/crm/ui/CrmOrderNewPage'
import { CrmOrdersPage } from '@/pages/crm/ui/CrmOrdersPage'
import { LandingPage } from '@/pages/landing/ui/LandingPage'
import { LoginPage } from '@/pages/login/ui/LoginPage'
import { RegisterPage } from '@/pages/register/ui/RegisterPage'
import { ROUTES } from '@/shared/config/routes'

function ThemedToaster() {
  const theme = useThemeStore((s) => s.preference)
  return (
    <Toaster
      position="top-center"
      theme={theme}
      toastOptions={{
        classNames: {
          toast:
            'surface-card border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-lg',
        },
      }}
    />
  )
}

export function App() {
  return (
    <>
      <ThemeSync />
      <BrowserRouter>
        <Routes>
          <Route path={ROUTES.home} element={<LandingPage />} />
          <Route path={ROUTES.login} element={<LoginPage />} />
          <Route path={ROUTES.register} element={<RegisterPage />} />
          <Route
            path={ROUTES.app}
            element={
              <ProtectedRoute>
                <CrmLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<CrmDashboardPage />} />
            <Route path="orders" element={<CrmOrdersPage />} />
            <Route path="orders/new" element={<CrmOrderNewPage />} />
            <Route path="orders/:id" element={<CrmOrderDetailPage />} />
            <Route path="chat/:orderId" element={<CrmChatPage />} />
          </Route>
          <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
        </Routes>
      </BrowserRouter>
      <ThemedToaster />
    </>
  )
}
