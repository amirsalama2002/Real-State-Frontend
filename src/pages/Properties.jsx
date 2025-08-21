import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaBed, FaBath, FaRulerCombined } from "react-icons/fa";

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const storedUser = localStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;

  const [newProperty, setNewProperty] = useState({
    title: "",
    description: "",
    price: "",
    type: "",
    city: "",
    address: "",
    status: "",
    bedrooms: 2,
    bathrooms: 1,
    area: "100 m²",
    user_id: currentUser ? currentUser.id : null,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE0MJUNkmd2zAwQ1niqcORAxjqKlu3xHTSJw&s",
  });

  const API_URL = "http://127.0.0.1:8000/api/properties";

  const fetchProperties = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProperties(res.data.data || res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching properties:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const addProperty = async () => {
    const token = localStorage.getItem("token");
    if (!token || !currentUser) {
      alert("You must be logged in to add a property");
      return;
    }

    try {
      await axios.post(
        API_URL,
        { ...newProperty, user_id: currentUser.id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchProperties();
      setNewProperty({
        title: "",
        description: "",
        price: "",
        type: "",
        city: "",
        address: "",
        status: "",
        bedrooms: 2,
        bathrooms: 1,
        area: "100 m²",
        user_id: currentUser.id,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE0MJUNkmd2zAwQ1niqcORAxjqKlu3xHTSJw&s",
      });
    } catch (err) {
      console.error("Error adding property:", err);
    }
  };

  if (loading)
    return <p className="text-white p-6 text-center text-lg">Loading...</p>;

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-4xl font-bold mb-8 text-center text-yellow-400">
        Real Estate Listings
      </h1>

      {/* Form لإضافة عقار */}
      <div className="mb-10 bg-gray-800 p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-5">Add a New Property</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "title",
            "description",
            "price",
            "type",
            "city",
            "address",
            "status",
          ].map((field) => (
            <input
              key={field}
              type={field === "price" ? "number" : "text"}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={newProperty[field]}
              onChange={(e) =>
                setNewProperty({ ...newProperty, [field]: e.target.value })
              }
              className="p-3 rounded-lg bg-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          ))}
        </div>
        <button
          onClick={addProperty}
          className="mt-5 w-full bg-yellow-400 text-gray-900 font-bold py-3 rounded-xl hover:bg-yellow-500 transition-colors shadow-lg"
        >
          Add Property
        </button>
      </div>

      {/* عرض العقارات */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            <img
              src={property.image || newProperty.image}
              alt={property.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold mb-2">{property.title}</h3>
              <p className="text-gray-300 mb-2">{property.description}</p>
              <p className="text-yellow-400 font-semibold mb-2">
                AED {property.price}
              </p>
              <p className="mb-2">{property.type} - {property.city}</p>
              <p className="mb-2">{property.address}</p>
              {/* <p className="mb-2">{property.address}</p> */}
              <div className="flex justify-between text-gray-300 text-sm mt-3">
                <span className="flex items-center gap-1">
                  <FaBed /> {property.bedrooms || 2} Bedrooms
                </span>
                <span className="flex items-center gap-1">
                  <FaBath /> {property.bathrooms || 1} Bathrooms
                </span>
                <span className="flex items-center gap-1">
                  <FaRulerCombined /> {property.area || "100 m²"}
                </span>
              </div>
              <p className="mt-2 text-green-400 font-semibold">{property.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
