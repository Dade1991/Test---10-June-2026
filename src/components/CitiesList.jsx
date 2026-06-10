import { useNavigate } from "react-router-dom"

function CitiesList() {
    const navigate = useNavigate()

    const city = ["Piacenza", "Enna", "Milan", `Rome`, `Naples`, `Bologna`]

    const goToCityWeather = (cityName) => {
        navigate(`/meteo/${cityName}`)
    }

    return (
        <>
            <div className="citiesContainer">
                <h1>Select a city</h1>

                <div className="citiesCardContainer">
                    {city.map((singleCity) => (
                        <div className="singleCityCard" key={singleCity}>
                            <h3>{singleCity}</h3>
                            <button onClick={() => goToCityWeather(singleCity)}>
                                See Weather Details
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default CitiesList
