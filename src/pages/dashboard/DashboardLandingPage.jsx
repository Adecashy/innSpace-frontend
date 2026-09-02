import { useEffect, useState } from "react";

const DashboardLandingPage = () => {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("all");
  const [rating, setRating] = useState("all");

  const API_URL = `https://innspace-backend.onrender.com/api`

  // Fetch hotels
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await fetch(`${API_URL}/hotels`);
        const data = await res.json();
        setHotels(data.hotels);
        setFilteredHotels(data.hotels);
        console.log(data)
      } catch (error) {
        console.error("Failed to load hotels");
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  // Search & Filter logic
  useEffect(() => {
    let results = hotels;

    // Search
    if (search) {
      results = results.filter((hotel) =>
        `${hotel.name} ${hotel.location.city} ${hotel.location.country}`
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    // City filter
    if (city !== "all") {
      results = results.filter(
        (hotel) => hotel.location.city === city
      );
    }

    // Rating filter
    if (rating !== "all") {
      results = results.filter(
        (hotel) => Math.floor(hotel.rating) >= Number(rating)
      );
    }

    setFilteredHotels(results);
  }, [search, city, rating, hotels]);

  const cities = [...new Set(hotels.map(h => h.location.city))];

  return (
    <div className="min-h-screen bg-[#f8f9fa] px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1b4965]">
          Hotel Dashboard
        </h1>
        <p className="text-gray-500">Discover and book luxury hotels</p>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl shadow flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search hotels, city, country..."
          className="border rounded-xl px-4 py-2 w-full focus:outline-[#1b4965]"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border rounded-xl px-4 py-2 w-full md:w-auto"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="all">All Cities</option>
          {cities.map((c, i) => (
            <option key={i} value={c}>{c}</option>
          ))}
        </select>

        <select
          className="border rounded-xl px-4 py-2"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="all">All Ratings</option>
          <option value="5">5 ⭐</option>
          <option value="4">4 ⭐ & above</option>
          <option value="3">3 ⭐ & above</option>
        </select>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center text-gray-500">Loading hotels...</p>
      )}

      {/* Empty */}
      {!loading && filteredHotels.length === 0 && (
        <p className="text-center text-gray-500">No hotels found</p>
      )}

      {/* Hotels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHotels.map((hotel) => (
          <div
            key={hotel._id}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={hotel.images?.[0]}
              alt={hotel.name}
              className="h-52 w-full object-cover"
            />

            <div className="p-4 space-y-2">
              <h2 className="text-lg font-semibold">{hotel.name}</h2>
              <p className="text-sm text-gray-500">
                {hotel.location.city}, {hotel.location.country}
              </p>

              <p className="text-[#1b4965] font-bold">
                ⭐ {hotel.rating || 0}
              </p>

              <button
                className="mt-3 w-full bg-[#1b4965] text-white py-2 rounded-xl hover:bg-[#143a52]"
                onClick={() => window.location.href = `/hotels/${hotel._id}`}
              >
                View Hotel
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardLandingPage;
