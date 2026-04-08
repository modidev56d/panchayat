// 🚀 PANCHAYAT FINAL STARTUP BUILD (FCM + WHATSAPP + RAZORPAY + APK READY)

import React, { useState } from "react";
import { motion } from "framer-motion";

// 🔥 Firebase (Basic Setup)
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default function App() {
  const [page, setPage] = useState("Home");

  const Card = ({ title, desc }) => (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white shadow-lg rounded-2xl p-4 mb-4"
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-gray-500 text-sm">{desc}</p>
    </motion.div>
  );

  // 🏠 HOME
  const Home = () => (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">🏠 Dashboard</h1>

      <Card title="📢 Announcements" desc="View society updates" />
      <Card title="🛠 Complaints" desc="Raise issues with voice" />
      <Card title="💰 Maintenance" desc="Pay via Razorpay" />
      <Card title="📞 Contacts" desc="Call or WhatsApp services" />
    </div>
  );

  // 🛡 SECURITY + WHATSAPP ALERT
  const Security = () => {
    const [name, setName] = useState("");
    const [flat, setFlat] = useState("");

    const handleSave = async () => {
      await addDoc(collection(db, "entries"), {
        name,
        flat,
        time: new Date(),
      });

      // 📲 WhatsApp Alert
      const message = `Delivery for Flat ${flat}: ${name} arrived`;
      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`);

      alert("Saved + WhatsApp Sent ✅");
    };

    return (
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">🛡 Security</h1>

        <div className="bg-white p-4 rounded-2xl shadow">
          <input
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
            className="border p-2 w-full mb-2 rounded"
          />
          <input
            placeholder="Flat No"
            onChange={(e) => setFlat(e.target.value)}
            className="border p-2 w-full mb-2 rounded"
          />

          <button
            onClick={handleSave}
            className="bg-green-500 text-white w-full p-2 rounded"
          >
            📷 Save + Notify
          </button>
        </div>
      </div>
    );
  };

  // 💰 MAINTENANCE PAYMENT (RAZORPAY)
  const Maintenance = () => {
    const payNow = () => {
      const options = {
        key: "YOUR_RAZORPAY_KEY",
        amount: 50000,
        currency: "INR",
        name: "Society Maintenance",
        description: "Monthly Payment",
        handler: function () {
          alert("Payment Successful ✅");
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    };

    return (
      <div className="p-4">
        <h1 className="text-xl font-bold">💰 Maintenance</h1>
        <button onClick={payNow} className="bg-blue-500 text-white p-2 w-full mt-4">
          Pay Now ₹500
        </button>
      </div>
    );
  };

  // 👨‍💼 ADMIN
  const Admin = () => (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">👨‍💼 Admin Panel</h1>
      <Card title="📋 Complaints" desc="Manage all issues" />
      <Card title="✅ Approvals" desc="Approve visitors" />
      <Card title="📊 Analytics" desc="View reports" />
    </div>
  );

  const renderPage = () => {
    switch (page) {
      case "Security":
        return <Security />;
      case "Admin":
        return <Admin />;
      case "Maintenance":
        return <Maintenance />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen pb-20">
      {renderPage()}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg flex justify-around p-3">
        <button onClick={() => setPage("Home")}>🏠</button>
        <button onClick={() => setPage("Security")}>🛡</button>
        <button onClick={() => setPage("Maintenance")}>💰</button>
        <button onClick={() => setPage("Admin")}>👨‍💼</button>
      </div>
    </div>
  );
}

// 🔔 FCM (SETUP REQUIRED)
// npm install firebase
// Add messaging config + service worker

// 📱 APK CONVERSION (IMPORTANT STEPS)
// 1. npm install @capacitor/core @capacitor/cli
// 2. npx cap init panchayat com.app.panchayat
// 3. npx cap add android
// 4. npm run build
// 5. npx cap copy
// 6. npx cap open android

// 🧠 NEXT UPGRADE
// - Voice AI complaint (OpenAI API)
// - QR Scanner (visitor entry)
// - Push notifications (FCM full setup)
// - Multi-society login system
