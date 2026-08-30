import { useContext, useEffect, useRef, useState } from "react"
import { bookingContext } from "../../contexts/BookingContext"

const GuestSelector = () => {
    const { watch, setValue } = useContext(bookingContext)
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
    <div className="relative w-full" ref={dropdownRef}>
    
    {/* Trigger Button */}
    <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full h-11 border border-[#b8c8d1] bg-[#F8F9FA] rounded-xl justify-between items-center px-3 text-left text-sm text-[#2c2c2c] outline-none transition focus:border-[#1b4965]"
    >
        <span className="truncate">
            {adults} Adult{adults > 1 && "s"},{" "}
            {children} Child{children > 1 && "ren"}
        </span>
        <span className={`ml-2 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
    </button>

    {/* Dropdown */}
    {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-full min-w-[260px] bg-white border-[#b8c8d1] rounded-xl shadow-lg p-4">
        
            {/* Adults */}
            <div className="flex justify-between items-center gap-4 mb-4">
                <span className="text-sm font-medium">Adults</span>
                <div className="flex items-center gap-3">
                <button
                    onClick={() => decrease("adults")}
                    className="flex w-8 h-8 justify-center border bg-[#F8F9FA] border-[#b7b7b8] text-lg transition rounded-full hover:bg-[#f6be3a] disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[#F8F9FA]"
                    disabled={adults === 1}
                >
                    −
                </button>
                <span className="w-5 text-center">{adults}</span>
                <button
                    onClick={() => increase("adults")}
                    className="flex w-8 h-8 items-center justify-center rounded-full border bg-[#F8F9FA] border-[#b7b7b8] text-lg transition hover:bg-[#f6be3a]"
                >
                    +
                </button>
                </div>
            </div>

            {/* Children */}
            <div className="flex justify-between items-center gap-4">
                <span className="text-sm font-medium">Children</span>
                <div className="flex items-center gap-3">
                <button
                    onClick={() => decrease("children")}
                    className="flex w-8 h-8 border bg-[#F8F9FA] border-[#b7b7b8] rounded-full text-lg transition hover:bg-[#f6be3a] disabled:cursor-not-allowed disabled:border-none disabled:opacity-50"
                    disabled={children === 0}
                >
                    −
                </button>
                <span className="w-5 text-center">{children}</span>
                <button
                    onClick={() => increase("children")}
                    className="flex w-8 h-8 items-center justify-center border bg-[#F8F9FA] border-[#b7b7b8] rounded-full text-lg transition hover:bg-[#f6be3a]"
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
