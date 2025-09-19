import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/driver/balance/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className="p-5 bg-gray-100">
    Balance
  </div>
}
