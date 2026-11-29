import {useEffect, useState} from "react";
import Tours from "./components/Tours.jsx";
import Loading from "./components/Loading.jsx";
import "./App.css";



const url = 'https://www.course-api.com/react-tours-project'

function App() {

    const [loading, setLoading] = useState(true)
    const [tours, setTours] = useState([])

    const fetchTours = async () => {
        setLoading(true)
        try {
            const response = await fetch(url)
            const data = await response.json()
            setTours(data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const removeTour = (id) => {
        setTours((prevTours) => prevTours.filter((tour) => tour.id !== id))
    }

    useEffect(() => {
        void fetchTours()
    }, [])

    if (loading) {
        return (
            <main>
                <Loading />
            </main>
        )
    }

    if (tours.length === 0) {
        return (
            <main>
                <div className="title">
                    <h2>
                        No tours found
                    </h2>
                    <button type="button" className="btn" onClick={() => fetchTours()}>
                        Refresh
                    </button>
                </div>
            </main>
        )
    }

    return (
        <main>
            <Tours tours={tours} removeTour={removeTour} />
        </main>
    )
}

export default App
