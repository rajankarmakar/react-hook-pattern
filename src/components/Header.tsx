import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function Header() {
    const navigate = useNavigate();
    return (
        <header>
            <div className="logo" onClick={() => navigate("/")}>
                Time<span>Flow</span>
            </div>

            <Navbar />
        </header>
    );
}

export default Header;
