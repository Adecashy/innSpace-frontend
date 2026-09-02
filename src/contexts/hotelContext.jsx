import { createContext, useState } from "react";

export const hotelContext = createContext()

const HotelProvider = ({ children }) => {
    const [hotels, setHotels] = useState([])
    const [hotel, setHotel] = useState()

    const API_URL = `https://innspace-backend.onrender.com/api`

    const fetchHotels = async () => {
        try {
            const res = await fetch(`${API_URL}/hotels`)
            const data = await res.json()

            setHotels(data.hotels)
            console.log(data.hotels)
        } catch (error) {
            console.log(error)
        }
    }

    const fetchSingleHotel = async (id) => {
        try {
            const res = await fetch(`http://localhost:6006/api/hotels/${id}`)
            const result = await res.json()

            setHotel(result.data)
            console.log(result.data)
        } catch (error) {
            console.log(error)
        }
    }

    const value = {
        hotels,
        fetchHotels,
        fetchSingleHotel,
        hotel
    }

    return (
        <hotelContext.Provider value={value}>{children}</hotelContext.Provider>
    )
}

export default HotelProvider