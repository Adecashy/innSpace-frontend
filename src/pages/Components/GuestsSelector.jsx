import { useContext, useEffect, useRef, useState } from "react"
import { bookingContext } from "../../contexts/BookingContext"

const GuestSelector = () => {
    const { register, watch, setValue } = useContext(bookingContext)
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClicksOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setOpen(false)
        }
    }
    document.addEventListener("mousedown", handleClicksOutside)
  },[])

  const adults = watch("adults")
  const children = watch("children")

  const increase = (type) => {
    setValue(type, (type === "adults" ? adults : children) + 1, {
        shouldDirty: true
    })
  }

  const decrease = (type) => {
    const value = type === "adults" ? adults : children;
    setValue(type, Math.max(type === "adults" ? 1 : 0, value - 1), {
        shouldDirty: true
    })
  }

  return (
    <div className="relative mt-7 w-1/2" ref={dropdownRef}>
    
    {/* Trigger Button */}
    <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full border border-[#b8c8d1] bg-[#F8F9FA] rounded-lg px-4 py-2 flex justify-between items-center"
    >
        {adults} Adult{adults > 1 && "s"},{" "}
        {children} Child{children > 1 && "ren"}
        <span>▾</span>
    </button>

    {/* Dropdown */}
    {open && (
        <div className="absolute z-10 mt-2 w-full bg-white border-[#b8c8d1] rounded-lg shadow-lg p-4">
        
        {/* Adults */}
        <div className="flex justify-between items-center mb-4">
            <span>Adults</span>
            <div className="flex items-center gap-3">
            <button
                onClick={() => decrease("adults")}
                className="w-8 h-8 border bg-[#F8F9FA] border-[#b7b7b8] rounded-full hover:bg-[#f6be3a] disabled:cursor-not-allowed disabled:border-none disabled:bg-[#F8F9FA]"
                disabled={adults === 1}
            >
                −
            </button>
            <span>{adults}</span>
            <button
                onClick={() => increase("adults")}
                className="w-8 h-8 border bg-[#F8F9FA] border-[#b7b7b8] rounded-full hover:bg-[#f6be3a]"
            >
                +
            </button>
            </div>
        </div>

        {/* Children */}
        <div className="flex justify-between items-center">
            <span>Children</span>
            <div className="flex items-center gap-3">
            <button
                onClick={() => decrease("children")}
                className="w-8 h-8 border bg-[#F8F9FA] border-[#b7b7b8] rounded-full hover:bg-[#f6be3a] disabled:cursor-not-allowed disabled:border-none disabled:bg-[#F8F9FA]"
                disabled={children === 0}
            >
                −
            </button>
            <span>{children}</span>
            <button
                onClick={() => increase("children")}
                className="w-8 h-8 border bg-[#F8F9FA] border-[#b7b7b8] rounded-full hover:bg-[#f6be3a]"
            >
                +
            </button>
            </div>
        </div>
        </div>
    )}
    </div>
  )
}

export default GuestSelector
