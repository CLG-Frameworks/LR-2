import {useEffect, useState} from "react";
import Tours from "./components/Tours.jsx";



const url = 'https://www.course-api.com/react-tours-project'

function App() {

    const [loading, setLoading] = useState(true)
    const [tours, setTours] = useState([])

    const fetchTours = async () => {
        setLoading(true)

        console.log("Fetch tours")

        setLoading(false)
    }

    const removeTour = async (id) => {
        console.log("RemoveTour")
    }

    useEffect(() => {
        fetchTours()
    }, [])

    return (
        <main>
            <Tours tours={tours} removeTour={removeTour} />
        </main>
    )
}

export default App
