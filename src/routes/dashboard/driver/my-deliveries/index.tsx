import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/driver/my-deliveries/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className="p-5">
    My Delivies
  </div>
}
