import { createFileRoute } from '@tanstack/react-router'
import DriverOrderCard from '@/components/DriverApplyCard';
import { orders } from '@/constants'

export const Route = createFileRoute('/dashboard/driver/new-deliveries/')({
  head: () => ({
      meta: [
        {title: 'Driver | New Deliveries'}
      ]
    }),
    component: NewDeliveriesPage,
    loader: async () => {
      return orders;
    }
})

function NewDeliveriesPage() {
const orders = Route.useLoaderData();

  let activeOrders = orders.filter(item => !item.driver && !item.driverId);

  return (
    <div className="min-h-screen p-8 flex flex-col justify-center items-center">
      <h1 className="text-3xl sm:text-4xl md:text-3xl font-semibold text-center text-gray-900 mb-10">
        New Orders
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl">
        {activeOrders.map((order, index) => (
          <DriverOrderCard key={index} order={order} />
        ))}
      </div>
    </div>
  )
}
