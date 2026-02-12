import { useState } from 'react'
import './MovieApp.css'

export const MovieApp = () => {

    const [search, setsearch] = useState("")
    const [movies, setMovies] = useState([])
    const urlBase = 'https://api.themoviedb.org/3/search/movie'
    const apiKey = '5734b01467498fafbd90671c109644ab'

    const handleInputChange = (e) => {
        setsearch(e.target.value)
    }

    const fetchMovies = async () => {
        try {
            const response = await fetch(`${urlBase}?query=${search}&api_key=${apiKey}&language=es-ES`)
            const data = await response.json()
            setMovies(data.results)
        } catch (error) {
            console.error("Error en busqueda de pelicula", error)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        fetchMovies()
    }

    return (

        <div className='container'>
            <h1 className='titulo'>Buscador de peliculas</h1>

            <form onSubmit={handleSubmit} className='formulario'>
                <input className='barra-busqueda'
                    type="text"
                    placeholder="Buscar peliculas..."
                    value={search}
                    onChange={handleInputChange}
                />

                <button type="submit" className="boton-buscar">Buscar</button>
            </form>

            {movies.length > 0 ? (
                <div className='resultados'>
                    {movies.map(movie => (
                        <div key={movie.id} className='pelicula'>
                            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                            <h2>{movie.title}</h2>
                            <p>{movie.overview}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No se encontraron películas.</p>
            )}

        </div>
    )
}
