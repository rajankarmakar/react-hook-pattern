import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Stopwatch from "./pages/Stopwatch";
import Countdown from "./pages/Countdown";
import Home from "./pages/Home";

function App() {
    return (
        <>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/stopwatch" element={<Stopwatch />} />
                <Route path="/countdown" element={<Countdown />} />
            </Routes>
        </>
    );
}

export default App;
