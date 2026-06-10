import { Routes, Route } from "react-router-dom"
import "./App.css"
import CustomNavbar from "./components/CustomNavbar"
import CitiesList from "./components/CitiesList"
import CityDetails from "./components/CityDetail"

function App() {
    return (
        <>
            <CustomNavbar />
            <Routes>
                <Route path="/" element={<CitiesList />} />
                <Route path="/meteo/:city" element={<CityDetails />} />
            </Routes>
        </>
    )
}

export default App
