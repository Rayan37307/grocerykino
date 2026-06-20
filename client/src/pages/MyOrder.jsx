import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { Link } from 'react-router-dom'

const statusSteps = ["Order Placed", "Processing", "Shipped", "Delivered"];
const statusColors = {
  "Order Placed": "text-indigo-600 bg-indigo-50",
  "Processing": "text-amber-600 bg-amber-50",
  "Shipped": "text-blue-600 bg-blue-50",
  "Delivered": "text-green-600 bg-green-50",
};

function MyOrder() {
  const { orders, navigate } = useContext(AppContext);

  if (orders.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center py-16">
        <svg className="w-20 h-20 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
        <h2 className="text-2xl font-medium text-gray-800 mb-2">No Orders Yet</h2>
        <p className="text-gray-500 mb-6">Start shopping to see your orders here.</p>
        <Link to="/products" className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-lg transition">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-16 px-6">
      <h1 className="text-3xl font-medium mb-8">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order._id} className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-gray-50 px-6 py-4 border-b border-gray-200">
              <div className="flex flex-wrap gap-6 text-sm text-gray-500">
                <div>
                  <p className="text-xs uppercase text-gray-400">Order ID</p>
                  <p className="font-medium text-gray-700">{order._id.slice(-8)}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-gray-400">Date</p>
                  <p className="font-medium text-gray-700">{new Date(order.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-gray-400">Total</p>
                  <p className="font-medium text-gray-700">${order.amount}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-gray-400">Payment</p>
                  <p className="font-medium text-gray-700">{order.paymentType}</p>
                </div>
              </div>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColors[order.status] || "text-gray-600 bg-gray-100"}`}>
                {order.status}
              </span>
            </div>

            {/* Progress bar */}
            <div className="px-6 py-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                {statusSteps.map((step, i) => {
                  const currentIdx = statusSteps.indexOf(order.status);
                  const done = i <= currentIdx;
                  return (
                    <React.Fragment key={step}>
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${done ? 'bg-indigo-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                          {done ? '✓' : i + 1}
                        </div>
                        <p className={`text-[10px] md:text-xs mt-1 ${done ? 'text-indigo-600 font-medium' : 'text-gray-400'}`}>{step}</p>
                      </div>
                      {i < statusSteps.length - 1 && (
                        <div className={`flex-1 h-0.5 mx-1 ${i < currentIdx ? 'bg-indigo-500' : 'bg-gray-200'}`} />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            <div className="px-6 py-4">
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item._id} className="flex items-center gap-4">
                    <img
                      src={item.product.image[0]}
                      alt={item.product.name}
                      className="w-14 h-14 object-cover rounded border border-gray-200 cursor-pointer"
                      onClick={() => { navigate(`/productdetail/${item.product._id}`); scrollTo(0,0); }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800 text-sm truncate">{item.product.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity} × ${item.product.offerPrice}</p>
                    </div>
                    <p className="text-sm font-medium text-gray-700">${item.product.offerPrice * item.quantity}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyOrder
