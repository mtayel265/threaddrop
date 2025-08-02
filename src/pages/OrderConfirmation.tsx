import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle, Package, Home } from 'lucide-react';

const OrderConfirmation: React.FC = () => {
  const location = useLocation();
  const { orderId, total } = location.state || {};

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white rounded-2xl p-12 shadow-sm border">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Order Confirmed!
          </h1>
          
          <p className="text-lg text-gray-600 mb-8">
            Thank you for your order. We'll start working on your custom T-shirt right away.
          </p>

          {orderId && (
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <div className="flex items-center justify-center mb-4">
                <Package className="h-6 w-6 text-purple-600 mr-2" />
                <span className="font-semibold">Order Details</span>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Order Number:</span>
                  <span className="font-semibold">#{orderId.slice(0, 8)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Amount:</span>
                  <span className="font-semibold">${total?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className="text-purple-600 font-semibold">Processing</span>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-6 text-left max-w-md mx-auto mb-8">
            <div className="flex items-start">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3 mt-1">
                <span className="text-purple-600 font-semibold text-sm">1</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Order Processing</h3>
                <p className="text-sm text-gray-600">We're reviewing your design and preparing for printing</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-3 mt-1">
                <span className="text-gray-400 font-semibold text-sm">2</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Printing & Quality Check</h3>
                <p className="text-sm text-gray-600">Your T-shirt will be printed and quality tested</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-3 mt-1">
                <span className="text-gray-400 font-semibold text-sm">3</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Shipping</h3>
                <p className="text-sm text-gray-600">Your order will be shipped within 3-5 business days</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/profile"
              className="bg-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors duration-200"
            >
              Track Order
            </Link>
            <Link
              to="/"
              className="border border-purple-600 text-purple-600 px-8 py-3 rounded-xl font-semibold hover:bg-purple-50 transition-colors duration-200 flex items-center justify-center"
            >
              <Home className="mr-2 h-5 w-5" />
              Back to Home
            </Link>
          </div>

          <p className="text-sm text-gray-500 mt-8">
            You'll receive an email confirmation shortly with your order details and tracking information.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;