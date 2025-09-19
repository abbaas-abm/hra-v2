import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';
import { FaMapMarkerAlt, FaBox, FaPhone, FaDollarSign, FaClock, FaRoad, FaCheckCircle, FaTimesCircle, FaMoneyBill } from 'react-icons/fa';
import { FaR } from 'react-icons/fa6';

export const Route = createFileRoute('/dashboard/driver/order-details/')({
  component: RouteComponent,
})

const deliveryData = {
  status: "out-for-dropoff",
  paymentMethod: "EFT",
  addressDetails: {
    pickup: "17 Main St, City 1",
    dropoff: "43 Park Ave, City 2"
  },
  deliveryDetails: {
    pickupDate: "2025-09-23",
    pickupTime: "17:13 PM",
    stairs: 4,
    items: [
      { id: "item11", name: "Box", weight: 8, quantity: 2 },
      { id: "item12", name: "Box", weight: 35, quantity: 4 }
    ]
  },
  personalDetails: {
    firstname: "John",
    lastname: "Doe",
    email: "user1@example.com",
    mobile: "0859091748",
    message: "Please call on arrival"
  },
  costs: {
    callOutFee: 63,
    timeFee: 52,
    fuelFee: 16,
    massFee: 36,
    itemFee: 23,
    stairFee: 200,
    total: 390,
    timeNum: 5
  },
  tripDetails: {
    distance: "43 km",
    duration: "32 mins"
  },
  driver: true,
  driverId: "driver3",
  userId: "user1",
  userPaid: false,
  driverPaid: false
};

function RouteComponent() {
   return (
     <div className="min-h-screen sm:w-full md:min-w-[1000px] p-4 bg-gradient-to-b from-yellow-50 to-white font-sans">
       <div className="w-full p-4 sm:p-8">
 
         {/* Delivery Information */}
         <div className="bg-white rounded-2xl shadow-xl p-6 border border-yellow-200">
           <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Delivery Dashboard</h1>
 
           {/* Address Details */}
           <div className="mb-8">
             <h3 className="text-xl font-semibold text-gray-900 flex items-center mb-3">
               <FaMapMarkerAlt className="mr-2 text-yellow-500" /> Address
             </h3>
             <p className="text-gray-700">Pickup: {deliveryData.addressDetails.pickup}</p>
             <p className="text-gray-700">Dropoff: {deliveryData.addressDetails.dropoff}</p>
           </div>
 
           {/* Delivery Details */}
           <div className="mb-8">
             <h3 className="text-xl font-semibold text-gray-900 flex items-center mb-3">
               <FaBox className="mr-2 text-yellow-500" /> Delivery Details
             </h3>
             <p className="text-gray-700">Date: {deliveryData.deliveryDetails.pickupDate}</p>
             <p className="text-gray-700">Time: {deliveryData.deliveryDetails.pickupTime}</p>
             <p className="text-gray-700">Stairs: {deliveryData.deliveryDetails.stairs}</p>
             <p className="text-gray-700">Items:</p>
             <ul className="list-disc list-inside text-gray-700 space-y-1">
               {deliveryData.deliveryDetails.items.map((item) => (
                 <li key={item.id}>
                   {item.name} (Weight: {item.weight}kg, Quantity: {item.quantity})
                 </li>
               ))}
             </ul>
           </div>
 
           {/* Personal Details */}
           <div className="mb-8">
             <h3 className="text-xl font-semibold text-gray-900 flex items-center mb-3">
               <FaPhone className="mr-2 text-yellow-500" /> Contact
             </h3>
             <p className="text-gray-700">Name: {deliveryData.personalDetails.firstname} {deliveryData.personalDetails.lastname}</p>
             <p className="text-gray-700">Email: {deliveryData.personalDetails.email}</p>
             <p className="text-gray-700">Mobile: {deliveryData.personalDetails.mobile}</p>
             <p className="text-gray-700">Message: {deliveryData.personalDetails.message}</p>
           </div>
 
           {/* Costs */}
           <div className="mb-8">
             <h3 className="text-xl font-semibold text-gray-900 flex items-center mb-3">
               <FaMoneyBill className="mr-2 text-yellow-500" /> Earnings
             </h3>
             <p className="text-gray-700">R {+deliveryData.costs.total * 0.75}</p>
           </div>
 
           {/* Trip Details */}
           <div>
             <h3 className="text-xl font-semibold text-gray-900 flex items-center mb-3">
               <FaRoad className="mr-2 text-yellow-500" /> Trip Details
             </h3>
             <p className="text-gray-700">Distance: {deliveryData.tripDetails.distance}</p>
             <p className="text-gray-700">Duration: {deliveryData.tripDetails.duration}</p>
           </div>

        {!deliveryData.driver && <button className="w-full mt-3 py-3 px-6 text-lg font-bold rounded-full transition-all duration-300 transform bg-blue-400 text-white shadow-lg hover:bg-blue-500 hover:scale-105">
          Accept Job
        </button>}
         </div>
       </div>
     </div>
   );
}
