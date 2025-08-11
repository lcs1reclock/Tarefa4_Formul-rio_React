import React from 'react';
import { Filme } from './FilmForm';

interface FilmListProps {
    films: Filme[];
}

const FilmList: React.FC<FilmListProps> = ({ films }) => {
    return (
        <div className="card">
            <div className="card-header bg-success text-white">
                Lista de Filmes ({films.length})
            </div>
            <div className="card-body">
                {films.length === 0 ? (
                    <p className="text-muted">Nenhum filme cadastrado.</p>
                ) : (
                    <div className="row">
                        {films.map((film, index) => (
                            <div key={index} className="col-md-6 mb-3">
                                <div className="card">
                                    <div className="card-body">
                                        <h5 className="card-title">{film.titulo}</h5>
                                        <p className="card-text">
                                            <strong>Diretor(a):</strong> {film.diretor}
                                            <br />
                                            <strong>Gênero:</strong> {film.genero}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FilmList;