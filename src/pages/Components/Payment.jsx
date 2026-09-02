import React, { useEffect, useState } from "react";
import { toast } from "sonner";

const PaymentStep = ({
  hotelId,
  roomIds,
  checkInDate,
  checkOutDate,
  guests
}) => {
  const [summary, setSummary] = useState(null);
  const [email, setEmail] = useState(guests?.email || "");
  const [loading, setLoading] = useState(false);
  const token = JSON.parse(localStorage.getItem("token"))

  const API_URL = `https://innspace-backend.onrender.com/api`

  
  
  // 🔥 Load secure summary from backend
  const loadSummary = async () => {
    const bookinData = JSON.stringify({ hotelId, roomIds, checkInDate, checkOutDate, guests })
    localStorage.setItem("bookingData", bookinData)
  
    const saved = JSON.parse(localStorage.getItem("bookingData"));
    const finalData = {
      hotelId: hotelId || saved?.hotelId,
      roomIds: roomIds || saved?.roomIds,
      checkInDate: checkInDate || saved?.checkInDate,
      checkOutDate: checkOutDate || saved?.checkOutDate,
      guests: guests || saved?.guests
    };
    try {
      const res = await fetch(`${API_URL}/hotel/bookings/preview`, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(finalData)
      });


      const data = await res.json();
      console.log(data);
      

      if (!data.success) {
        toast.error(data.message || "Failed to load payment summary");
        return;
      }

      setSummary(data.data);
    } catch (err) {
      toast.error("Payment summary failed");
    }
  };
  
  useEffect(() => {

    loadSummary();
  }, []);


  const handlePayment = async (data) => {
    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/hotel/bookings/initialize`, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });

      const result = await res.json();
      console.log(result)

      if (!result.status) {
        toast.error("Payment initialization failed");
        return;
      }

      window.location.href = result.data.authorization_url;
    } catch (err) {
      toast.error("Payment failed");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (!summary) return <p>Loading payment summary...</p>;

  return (
    <div className="w-full max-w-2xl bg-white p-6 rounded-2xl shadow-md">
      <h1 className="text-xl mb-4">Confirm & Pay</h1>

      {/* Email */}
      <div className="mb-6">
        <label className="block mb-2 text-sm">Email for receipt</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          className="w-full border rounded-xl px-4 py-2 outline-none focus:border-[#1b4965]"
        />
      </div>

      {/* Summary */}
      <div className="bg-[#F8F9FA] p-4 rounded-xl mb-6">
        {summary.rooms.map((r) => (
          <div key={r._id} className="flex justify-between mb-2 text-sm">
            <span>{r.type}</span>
            <span>₦{r.pricePerNight.toLocaleString()}</span>
          </div>
        ))}

        <hr className="my-3" />

        <div className="flex justify-between text-sm mb-1">
          <span>Subtotal</span>
          <span>₦{summary.subtotal.toLocaleString()}</span>
        </div>

        <div className="flex justify-between text-sm mb-1">
          <span>Service fee</span>
          <span>₦{summary.serviceFee.toLocaleString()}</span>
        </div>

        <div className="flex justify-between text-sm mb-1">
          <span>Taxes</span>
          <span>₦{summary.tax.toLocaleString()}</span>
        </div>

        <hr className="my-3" />

        <div className="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span>₦{summary.totalAmount.toLocaleString()}</span>
        </div>
      </div>

      <button
        onClick={() => {
          handlePayment({
            hotelId,
            roomIds,
            checkInDate,
            checkOutDate,
            guests
          })
        }}
        disabled={loading}
        className="w-full bg-[#1b4965] text-white py-3 rounded-xl hover:opacity-90 disabled:opacity-50"
      >
        {loading ? "Redirecting..." : "Pay Now"}
      </button>

      <p className="text-xs text-gray-500 mt-3">
        🔒 You will be redirected to Paystack to complete payment.
      </p>
    </div>
  );
};

export default PaymentStep;
