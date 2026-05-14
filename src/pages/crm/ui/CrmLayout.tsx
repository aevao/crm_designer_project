import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'

import { useCrmStore } from '@/features/crm-data/model/crm-store'
import { CrmHeader } from '@/widgets/crm-header/ui/CrmHeader'
import { MobileCrmNav } from '@/widgets/mobile-crm-nav/ui/MobileCrmNav'
import { CrmSidebar } from '@/widgets/sidebar/ui/CrmSidebar'

export function CrmLayout() {
  const refreshOrders = useCrmStore((s) => s.refreshOrders)

  useEffect(() => {
    void refreshOrders()
  }, [refreshOrders])

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <CrmSidebar />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col pb-20 md:pb-0">
        <CrmHeader />
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
          <Outlet />
        </main>
      </div>
      <MobileCrmNav />
    </div>
  )
}
