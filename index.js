const express = require("express");
const app = express();
require("dotenv").config();
const { IntializeConnection } =  require("./db/db.connect");
const Movie = require("./models/movie.models");

app.use(express.json());

const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));


IntializeConnection();

// const newMovie = {
//     title: "New Movie",
//     releaseYear: 2023,
//     genre: ["Drama"],
//     director: "Adi roy",
//     actors: ["Actor1", "Actor2"],
//     language: "Hindi",
//     country: "India",
//     rating: 6.2,
//     plot: "A story of a young boy and his panda.",
//     awards: "Dream Awards",
//     posterUrl: "https://example.com/new-poster.jpg",
//     trailerUrl: "https://example.com/new-trailer.jpg",
// }

async function createMovie(newMovie){
    try{
        const movie = new Movie(newMovie);
        const savedMovie = await movie.save();
        return savedMovie   
    } catch (error){
        throw error;
    }
}

// createMovie(newMovie)

app.post("/movies", async (req, res) => {
    try {
        const saveMovie = await createMovie(req.body)
        res.status(201).json({message: "Movie added successfully.", movie:saveMovie})
    } catch (error) {
        res.status(500).json({error: "Failed to add movie."})
    }
})

async function readMovieBytitle(movieTitle){
    try{
        const movie = await Movie.findOne({title: movieTitle})
        return movie;
    }
    catch(error){
        throw error
    }
}

app.get("/movies/:title", async (req, res) => {
    try {
        const movie = await readMovieBytitle(req.params.title)
        if(movie){
            res.json(movie)
        } else {
            res.status(404).json({error: "Movie not found."})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch movie."})
    }
})

async function readAllMovies(){
    try{
        const allMovie = await Movie.find()
        return allMovie;
    } catch(error) {
        console.log(error)
    }
}

app.get("/movies", async (req, res) => {
    try {
        const movies = await readAllMovies()
        if(movies.length != 0){
            res.json(movies)
        } else {
            res.status(404).json({ error: "No movies found."})
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch movies."})
    }
})

async function readMovieByDirector(directorName){
    try{
        const movieByDirector = await Movie.find({director: directorName})
        return movieByDirector
    }
    catch(error){
        console.log(error)
    }  
}

app.get("/movies/director/:directorName", async(req, res) => {
    try {
        const movies = await readMovieByDirector(req.params.directorName)
        if(movies.length != 0){
            res.json(movies)
        } else {
            res.status(404).json({error: "No movie found. "})
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch movies."})
    }
})

async function readMovieByGenre(genreType){
    try {
        const movieByGenre = await Movie.find({genre: genreType})
        return movieByGenre
    } catch (error) {
        console.log(error)
    }
}

app.get("/movies/genre/:genreType" , async(req, res) => {
    try {
        const movies = await readMovieByGenre(req.params.genreType)
        if (movies.length != 0) {
            res.json(movies)
        } else {
            res.status(404).json({error: "No movie found."})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch movies."})
    }
})

async function findMovieAndUpdate(movieId,dataToUpdate){
    try {
        const updateMovie = await Movie.findByIdAndUpdate(movieId, dataToUpdate, {new: true})
        return updateMovie
    } catch (error) {
        console.log("Error in Updating Data", error)
    }
}

app.post("/movies/:movieId", async (req, res) => {
    try {
        const updatedMovie = await findMovieAndUpdate(req.params.movieId, req.body)
        if (updatedMovie) {
            res.status(201).json({message: "Movie updated.", updatedMovie: updatedMovie})
        } else {
            res.status(404).json({error: "Movie not found"})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to update movie."})
    }
})

// findMovieAndUpdate("6880b466cae71e468bd4baad", { rating : 8.5 }); 

async function updateMovieDetails(movieTite, dataToUpdate){
    try {
        const movieDetails = await Movie.findOneAndUpdate({title: movieTite}, dataToUpdate, {new: true}) 
        console.log("Updated Movie: ", movieDetails)
    } catch (error) {
        console.log("Error in Updating Data", error)
    }
}

// updateMovieDetails("PK", {releaseYear: 2014})

async function deleteMovieById(movieId){
    try {
        const movieById = await Movie.findByIdAndDelete(movieId)
        console.log(movieById)
    } catch (error) {
        console.log("Error in Deleting Movie", error)
    }
}

app.delete("/movies/:movieId", async (req, res) => {
    try {
        const deleteMovie = await deleteMovieById(req.params.movieId)
        res.status(202).json({message: "Movie deleted successfully."})
    } catch (error) {
        res.status(500).json({error: "Failed to delete Movie."})
    }
})

// deleteMovie("6880b50c614fddf2f5714384")

async function deleteMovieByTitle(movieTitle){
    try {
        const deleteMovieTitle = await Movie.findOneAndDelete({title: movieTitle})        
        console.log(deleteMovieTitle)
    } catch (error) {
        throw error
    }
}

// deleteMovieByTitle("PK")

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})