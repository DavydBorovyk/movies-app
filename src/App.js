import { useState } from 'react';

function App() {

  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState('');
  const [review, setReview] = useState('');

  const addMovie = () => {

    if(title === '' || review === '') {
      return;
    }

    const newMovie = {
      title,
      review
    };

    setMovies([...movies, newMovie]);

    setTitle('');
    setReview('');
  };

  return (
    <div style={{padding:'20px'}}>

      <h1>Фільми</h1>

      <input
        type="text"
        placeholder="Назва фільму"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Рецензія"
        value={review}
        onChange={(e) => setReview(e.target.value)}
      />

      <br /><br />

      <button onClick={addMovie}>
        Додати
      </button>

      <hr />

      {movies.map((movie, index) => (
        <div key={index}>
          <h3>{movie.title}</h3>
          <p>{movie.review}</p>
        </div>
      ))}

    </div>
  );
}

export default App;