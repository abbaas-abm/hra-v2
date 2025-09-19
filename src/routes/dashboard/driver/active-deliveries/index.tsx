import DriverOrderCard from '@/components/DriverOrderCard';
import { orders } from '@/constants'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/driver/active-deliveries/')({
  head: () => ({
    meta: [
      {title: 'Driver | Active Deliveries'}
    ]
  }),
  component: ActiveDeliveriesPage,
  loader: async () => {
    return orders;
  }
})

function ActiveDeliveriesPage() {
  const orders = Route.useLoaderData();

  let activeOrders = orders.filter(item => item.driver && item.driverId === 'driver1');

  return (
    <div className="min-h-screen p-8 flex flex-col justify-center items-center">
      <h1 className="text-3xl sm:text-4xl md:text-3xl font-semibold text-center text-gray-900 mb-10">
        Active Orders
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl">
        {activeOrders.map((order, index) => (
          <DriverOrderCard key={index} order={order} />
        ))}
      </div>
    </div>
  )
}
