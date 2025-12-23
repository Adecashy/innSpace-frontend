import { useEffect } from "react"
import { Outlet, useNavigate } from "react-router-dom"

const AdminProtectedRoute = () => {
    const isAdmin = true
    const navigate = useNavigate()
    useEffect(() => {
        if (!isAdmin) {
            //redirect to dashboard
            navigate("/")
            return
        }
    }, [])

    return <Outlet />
}

export default AdminProtectedRoute