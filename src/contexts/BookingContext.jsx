import { createContext } from "react";
import { useForm } from "react-hook-form";

export const bookingContext = createContext()

const BookingProvider = ({ children }) => {

    const today = new Date()
    const threeDaysLater = new Date()
    threeDaysLater.setDate(today.getDate() + 3)

    // convert to YYYY-MM-DD (required for <input type="date" />)
    const formatDate = (date) => date.toISOString().split("T")[0];

    const form = useForm({
        defaultValues: {
            checkInDate: formatDate(today),
            checkOutDate: formatDate(threeDaysLater),
            adults: 1,
            children: 0,
            selectedRooms: []
        }
    })

    const { watch, setValue } = form

    const checkInDate = watch("checkInDate");
    const checkOutDate = watch("checkOutDate");
    const nights = checkInDate && checkOutDate ? (new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24) : 0

    const adults = watch("adults")
    const child = watch("children")
    const guest = adults + child

    const selectedRooms = watch("selectedRooms") || []
    const addRoom = (room) => {
        if (!selectedRooms.includes(room._id)) {
            setValue("selectedRooms", [...selectedRooms, room._id])
        }
    }
    const removeRoom = (roomId) => {
        setValue("selectedRooms", selectedRooms.filter((id) => id !== roomId))
    }

    const value = {
        nights,
        ...form,
        checkInDate,
        checkOutDate,
        guest,
        selectedRooms,
        addRoom,
        removeRoom
    }

    return (
        <bookingContext.Provider value={value}>{children}</bookingContext.Provider>
    )
}

export default BookingProvider