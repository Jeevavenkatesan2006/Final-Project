/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-unused-vars */
// src/pages/PaymentPage.jsx

import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";

export default function PaymentPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const containerRef = useRef(null);
  const [method, setMethod] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  if (!state) {
    return (
      <div className="p-10 text-center text-red-600">
        Invalid Payment Access
      </div>
    );
  }

  const { course, finalPrice, discount, medal } = state;

  // PAGE ANIMATION
  useEffect(() => {
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  // SUCCESS ANIMATION
  useEffect(() => {
    if (showSuccess) {
      gsap.fromTo(
        ".success-popup",
        { scale: 0.4, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.7)" }
      );
    }
  }, [showSuccess]);

  const handlePayment = () => {
    setTimeout(() => {
      setShowSuccess(true);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-50 p-10 flex justify-center items-center">

      {/* MAIN CARD */}
      <div
        ref={containerRef}
        className="max-w-3xl w-full bg-white shadow-xl rounded-2xl p-10"
      >
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-6">
          Payment Gateway
        </h1>

        {/* COURSE SUMMARY */}
        <div className="bg-gray-50 p-5 rounded-xl mb-8 shadow-inner">
          <h2 className="text-xl font-bold text-gray-700">{course.title}</h2>
          <p className="text-gray-600 mt-1">Medal Earned: {medal}</p>
          <p className="text-blue-700 font-bold text-2xl mt-2">
            ₹{finalPrice.toLocaleString()}
          </p>
          <p className="text-green-600 text-sm">
            Discount Applied: ₹{discount.toLocaleString()}
          </p>
        </div>

        {/* PAYMENT METHOD SELECTION */}
        <h3 className="text-xl font-semibold mb-4">Select Payment Method</h3>

        <div className="grid grid-cols-2 gap-4 mb-8">

          <button
            onClick={() => setMethod("gpay")}
            className={`p-4 rounded-lg border text-center font-medium ${
              method === "gpay" ? "bg-blue-600 text-white" : "bg-gray-100"
            }`}
          >
            Google Pay
          </button>

          <button
            onClick={() => setMethod("phonepe")}
            className={`p-4 rounded-lg border text-center font-medium ${
              method === "phonepe" ? "bg-indigo-600 text-white" : "bg-gray-100"
            }`}
          >
            PhonePe
          </button>

          <button
            onClick={() => setMethod("paytm")}
            className={`p-4 rounded-lg border text-center font-medium ${
              method === "paytm" ? "bg-blue-500 text-white" : "bg-gray-100"
            }`}
          >
            Paytm
          </button>

          <button
            onClick={() => setMethod("card")}
            className={`p-4 rounded-lg border text-center font-medium ${
              method === "card" ? "bg-green-600 text-white" : "bg-gray-100"
            }`}
          >
            Credit / Debit Card
          </button>
        </div>

        {/* PAYMENT DETAIL UI */}

        {/* UPI QR DISPLAY */}
        {["gpay", "phonepe", "paytm"].includes(method) && (
          <div className="bg-blue-50 p-6 rounded-xl text-center shadow-inner">
            <h3 className="text-lg font-semibold mb-3">Scan & Pay</h3>
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi_fake_payment"
              alt="QR Code"
              className="mx-auto rounded-lg shadow"
            />
            <p className="mt-3 text-gray-600">Scan the QR using UPI app</p>
            <button
              onClick={handlePayment}
              className="mt-5 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg shadow-lg"
            >
              I will Completed the Payment
            </button>
          </div>
        )}

        {/* CARD PAYMENT UI */}
        {method === "card" && (
          <div className="bg-gray-50 p-6 rounded-xl shadow-inner">
            <h3 className="text-lg font-semibold mb-3">Card Payment</h3>

            <input
              type="text"
              placeholder="Card Number"
              className="w-full p-3 rounded-lg border mb-3"
            />

            <div className="flex gap-3">
              <input
                type="text"
                placeholder="MM/YY"
                className="w-1/2 p-3 rounded-lg border"
              />
              <input
                type="password"
                placeholder="CVV"
                className="w-1/2 p-3 rounded-lg border"
              />
            </div>

            <button
              onClick={handlePayment}
              className="mt-5 w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg shadow-lg"
            >
              Pay Now
            </button>
          </div>
        )}
      </div>

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="success-popup bg-white p-10 rounded-2xl shadow-xl text-center max-w-md">

            <h1 className="text-3xl font-bold text-green-600 mb-4">
              🎉 Payment Successful!
            </h1>

            <p className="text-gray-700 text-lg">
              You have purchased <b>{course.title}</b>.
            </p>

            <p className="mt-2 text-blue-600 font-semibold">
              Amount Paid: ₹{finalPrice.toLocaleString()}
            </p>

            <button
              onClick={() => navigate("/courses")}
              className="mt-6 px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Go to Courses
            </button>

          </div>
        </div>
      )}
    </div>
  );
}
