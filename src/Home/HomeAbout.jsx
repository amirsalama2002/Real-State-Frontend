import React from "react";

const properties = [
  {
    id: 1,
    title: "فيلا فاخرة في دبي مارينا",
    price: "AED 7,500,000",
    location: "دبي مارينا, دبي",
    image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=400",
    bedrooms: 5,
    bathrooms: 4,
    area: "450 m²",
  },
  {
    id: 2,
    title: "شقة عصرية في وسط مدينة أبوظبي",
    price: "AED 2,100,000",
    location: "وسط مدينة أبوظبي",
    image: "https://images.pexels.com/photos/164338/pexels-photo-164338.jpeg?auto=compress&cs=tinysrgb&w=400",
    bedrooms: 3,
    bathrooms: 2,
    area: "180 m²",
  },
  {
    id: 3,
    title: "شقة دوبلكس في جزيرة الريم",
    price: "AED 3,500,000",
    location: "جزيرة الريم, أبوظبي",
    image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=400",
    bedrooms: 4,
    bathrooms: 3,
    area: "250 m²",
  },
  {
    id: 4,
    title: "فيلا مميزة على قناة دبي",
    price: "AED 8,200,000",
    location: "القناة المائية, دبي",
    image: "https://images.pexels.com/photos/259957/pexels-photo-259957.jpeg?auto=compress&cs=tinysrgb&w=400",
    bedrooms: 5,
    bathrooms: 4,
    area: "500 m²",
  },
  {
    id: 5,
    title: "شقة صغيرة مناسبة للعائلات في الشارقة",
    price: "AED 850,000",
    location: "الشارقة",
    image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=400",
    bedrooms: 2,
    bathrooms: 1,
    area: "90 m²",
  },
  {
    id: 6,
    title: "فيلا حديثة بتصميم عصري في أبوظبي",
    price: "AED 6,500,000",
    location: "الجزيرة الغربية, أبوظبي",
    image: "https://images.pexels.com/photos/259960/pexels-photo-259960.jpeg?auto=compress&cs=tinysrgb&w=400",
    bedrooms: 4,
    bathrooms: 3,
    area: "400 m²",
  },
];

export default function HomeAbout() {
  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-10 text-center text-gray-900">
        أفضل العقارات في الإمارات
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-white rounded-3xl shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer overflow-hidden"
          >
            <div className="relative">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-56 object-cover"
              />
              <span className="absolute top-4 left-4 bg-yellow-400 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md">
                {property.price}
              </span>
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold mb-2 text-gray-800 hover:text-blue-600 transition-colors">
                {property.title}
              </h2>
              <p className="text-gray-600 mb-4">{property.location}</p>
              <div className="flex justify-between text-gray-600 text-sm mb-4">
                <span>🛏 {property.bedrooms} غرف</span>
                <span>🛁 {property.bathrooms} حمام</span>
                <span>📐 {property.area}</span>
              </div>
              <button className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition-colors font-semibold">
                تفاصيل أكثر
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
