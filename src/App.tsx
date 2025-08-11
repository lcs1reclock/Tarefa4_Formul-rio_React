import React, { useState } from 'react';
import FilmForm, { Filme} from './components/FilmForm';
import FilmList from './components/FilmList';
import 'bootstrap/dist/css/bootstrap.min.css';

const App: React.FC = () => {
  const [films, setFilms] = useState<Filme[]>([]);

  const handleAddFilm = (newFilm: Filme) => {
    setFilms((prevFilms) => [...prevFilms, newFilm]);
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h1 className="text-center mb-4">Gerenciador de Filmes</h1>
          <div className="row">
            <div className="col-lg-6 mb-4">
              <FilmForm onAddFilm={handleAddFilm} />
            </div>
            <div className="col-lg-6 mb-4">
              <FilmList films={films} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;