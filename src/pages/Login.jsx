import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setMessage("✅ Login successful!");
      window.location.href = "/dashboard"; // بعد الدخول يروح للداشبورد
    } catch (err) {
      setMessage("❌ Login failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
        <form
        onSubmit={handleSubmit}
        className="bg-gray-800 bg-opacity-90 backdrop-blur-md shadow-2xl rounded-3xl p-10 w-full max-w-md space-y-6"
      >
        <h2 className="text-4xl font-extrabold text-center text-white mb-2">
          Login
        </h2>
        <p className="text-center text-gray-400 text-sm mb-6">
          Enter your credentials to access your account
        </p>

        {/* Email Input */}
        <div className="relative">
          <span className="absolute top-3 left-3 text-gray-400 text-lg">📧</span>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
            className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition shadow-sm"
          />
    
        </div>
            <div className="relative">
              <span className="absolute top-3 left-3 text-gray-400 text-lg">🔒</span>
        <input
          type="password"
           name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full pl-10 pr-12 py-3 bg-gray-700 text-white border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition shadow-sm"
            required
        />
              </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 hover:from-purple-600 hover:to-pink-600 transition transform duration-200"
        >
          Login
        </button>
        <p className="mt-4 text-center text-sm text-gray-600">{message}</p>
      </form>
    </div>
  );
}
