import { useNavigate } from "react-router-dom";

export function Logout() {
    const navigate = useNavigate();

    const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.clear();

    navigate("/login");
};

return <button onClick={logout}>Logout</button>
}