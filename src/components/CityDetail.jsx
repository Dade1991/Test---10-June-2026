import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"

function CityDetails() {
    const { city } = useParams()
    const navigate = useNavigate()

    const [weather, setWeather] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        const getWeatherInfoAPI = async () => {
            try {
                setLoading(true)
                setError("")

                const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

                const response = await axios.get(
                    `http://api.openweathermap.org/data/2.5/weather`,
                    {
                        params: {
                            q: city,
                            appid: apiKey,
                            units: "metric",
                            lang: "it",
                        },
                    },
                )

                //Controllo come vengono forniti i dati Json dell'API
                console.log(response)

                setWeather(response.data)
            } catch (error) {
                if (error.response?.status === 401) {
                    setError(
                        `City has not been found. API not valid or still not active.`,
                        error,
                    )
                } else if (error.response?.status === 404) {
                    setError(`City has not been found.`, error)
                } else {
                    setError(`Error retriving weather data.`, error)
                }
            } finally {
                setLoading(false)
            }
        }

        getWeatherInfoAPI()
    }, [city])

    if (loading) {
        return <p className="loadingMessage">Loading...</p>
    }
    if (error) {
        return <p className="errorMessage">{error}</p>
    }

    return (
        <>
            <div className="cityDetailContainer">
                <h1>{weather.name}</h1>

                <div className="cityDetailBoxContainer">
                    <p>
                        <strong>Description: </strong>{" "}
                        {weather.weather?.[0]?.description ||
                            "No description available."}
                    </p>
                    <p>
                        <strong>Temperature: </strong> {weather.main.temp} °C
                    </p>
                    <p>
                        <strong>Umidity: </strong> {weather.main.humidity} %
                    </p>
                    <p>
                        <strong>Wind: </strong> {weather.wind.speed} m/s
                    </p>

                    <button onClick={() => navigate(-1)}>Back to Home</button>
                </div>
            </div>
        </>
    )
}

export default CityDetails
