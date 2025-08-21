import { useState } from "react";
import { useNavigate } from "react-router-dom"; // جديد
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate(); // جديد

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/register", form);
      // حفظ بيانات المستخدم أو التوكن لو تحب
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setMessage("✅ Registration successful!");

      // Redirect إلى صفحة login بعد ثانية واحدة
      setTimeout(() => {
        navigate("/login");
      }, 1000);
      
    } catch (err) {
      setMessage("❌ Registration failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 bg-opacity-90 backdrop-blur-md shadow-2xl rounded-3xl p-10 w-full max-w-md space-y-6"
      >
        <h2 className="text-4xl font-extrabold text-center text-white mb-2">
          Create Account
        </h2>
        <p className="text-center text-gray-400 text-sm mb-6">
          Join us and start your journey today!
        </p>

        {/* Inputs */}
        <div className="relative">
          <span className="absolute top-3 left-3 text-gray-400 text-lg">👤</span>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition shadow-sm"
          />
        </div>

        <div className="relative">
          <span className="absolute top-3 left-3 text-gray-400 text-lg">📧</span>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition shadow-sm"
          />
        </div>

        <div className="relative">
          <span className="absolute top-3 left-3 text-gray-400 text-lg">📱</span>
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition shadow-sm"
          />
        </div>

        {/* Password Input مع Show/Hide */}
        <div className="relative">
          <span className="absolute top-3 left-3 text-gray-400 text-lg">🔒</span>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full pl-10 pr-12 py-3 bg-gray-700 text-white border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition shadow-sm"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-0 right-0 h-full px-3 flex items-center text-gray-400 hover:text-white"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 hover:from-purple-700 hover:to-pink-700 transition transform duration-200"
        >
          Register
        </button>

        {/* Message */}
        {message && (
          <p className="text-center text-sm mt-2 text-gray-300">{message}</p>
        )}

        {/* Login Link */}
        <p className="text-center text-gray-400 text-sm mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-purple-400 font-semibold hover:underline">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}
