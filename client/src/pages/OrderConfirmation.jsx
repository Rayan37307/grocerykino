import React from 'react'
import { useLocation, Link } from 'react-router-dom'

function OrderConfirmation() {
  const { state } = useLocation();
  const order = state?.order;

  if (!order) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <p className="text-gray-500 mb-4">No order found.</p>
        <Link to="/" className="text-indigo-500 hover:underline">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-16 px-6">
      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-medium text-gray-800">Order Placed!</h1>
        <p className="text-gray-500 mt-2">Your order has been placed successfully.</p>
        <p className="text-sm text-gray-400 mt-1">Order ID: {order._id}</p>
      </div>

      <div className="border border-gray-200 rounded-lg p-6 mb-6">
        <h2 className="font-medium text-lg mb-4">Order Details</h2>
        <div className="space-y-4">
          {order.items.map((item) => (
            <div key={item._id} className="flex items-center gap-4">
              <img src={item.product.image[0]} alt={item.product.name} className="w-16 h-16 object-cover rounded border border-gray-200" />
              <div className="flex-1">
                <p className="font-medium text-gray-800">{item.product.name}</p>
                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
              </div>
              <p className="font-medium text-gray-700">${item.product.offerPrice * item.quantity}</p>
            </div>
          ))}
        </div>

        <hr className="my-4 border-gray-200" />

        <div className="space-y-2 text-sm text-gray-600">
          <p className="flex justify-between">
            <span>Payment</span>
            <span className={`font-medium ${order.isPaid ? 'text-green-600' : 'text-amber-600'}`}>
              {order.paymentType === 'COD' ? 'Cash On Delivery' : 'Paid Online'}
            </span>
          </p>
          <p className="flex justify-between">
            <span>Status</span>
            <span className="font-medium text-indigo-600">{order.status}</span>
          </p>
          <p className="flex justify-between text-base font-medium text-gray-800 pt-2">
            <span>Total</span>
            <span>${order.amount}</span>
          </p>
        </div>
      </div>

      <div className="border border-gray-200 rounded-lg p-6 mb-8">
        <h2 className="font-medium text-lg mb-2">Delivery Address</h2>
        <p className="text-gray-500 text-sm">
          {order.address.firstName} {order.address.lastName}<br />
          {order.address.street}<br />
          {order.address.city}, {order.address.state} {order.address.zipcode}<br />
          {order.address.country}<br />
          Phone: {order.address.phone}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/myorder" className="flex-1 py-3 text-center font-medium bg-indigo-500 text-white hover:bg-indigo-600 transition rounded">
          View My Orders
        </Link>
        <Link to="/products" className="flex-1 py-3 text-center font-medium bg-gray-100 text-gray-800 hover:bg-gray-200 transition rounded">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderConfirmation
