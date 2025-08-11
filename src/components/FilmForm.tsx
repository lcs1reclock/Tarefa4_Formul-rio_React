import React, { useState, useEffect, FormEvent } from 'react';

// Interface para tipar os dados do filme
export interface Filme {
    titulo: string;
    diretor: string;
    genero: string;
}

// Interface para as props do componente FilmForm
interface FilmFormProps {
    onAddFilm: (film: Filme) => void;
}

const FilmForm: React.FC<FilmFormProps> = ({ onAddFilm }) => {
    const [titulo, setTitulo] = useState('');
    const [diretor, setDiretor] = useState('');
    const [genero, setGenero] = useState('');

    // useEffect: atualizo o título da aba do navegador
    useEffect(() => {
        document.title = titulo ? `Adicionando: ${titulo}` : 'Cadastro de Filmes';
    }, [titulo]); 

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (titulo && diretor && genero) {
            onAddFilm({ titulo, diretor, genero });
            setTitulo('');
            setDiretor('');
            setGenero('');
        }
    };

    return (
        <div className="card">
            <div className="card-header bg-primary text-white">
                Cadastro de Novo Filme
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="filmTitle" className="form-label">
                            Título
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="filmTitle"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="filmDirector" className="form-label">
                            Diretor(a)
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="filmDirector"
                            value={diretor}
                            onChange={(e) => setDiretor(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="filmGenre" className="form-label">
                            Gênero
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="filmGenre"
                            value={genero}
                            onChange={(e) => setGenero(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Adicionar Filme
                    </button>
                </form>
            </div>
        </div>
    );
};

export default FilmForm;