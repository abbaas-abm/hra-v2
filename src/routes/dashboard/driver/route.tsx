import DriverDashboardSidebar from '@/components/DriverDashboardSidebar'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/driver')({
  component: RouteComponent,
})

function RouteComponent() {
  return <main className='flex'>
    <DriverDashboardSidebar/>
    <div className='ml-70'>
        <Outlet/>
    </div>
  </main>
}
