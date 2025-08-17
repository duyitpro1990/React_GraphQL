import React, { useState, useEffect } from 'react';
import Col from 'react-bootstrap/Col';
import { getAllAuthors } from '../graphql-client/queries';
import { useQuery,useMutation } from '@apollo/client';
import { ADD_BOOK } from '../graphql-client/mutations'; // Assuming you have an ADD_BOOK mutation defined

const AddBookForm = ({ onAddBook }) => {

    const [newBook, setNewBook] = useState({
        name: '',
        genre: '',
        authorId: ''
    });

    const onInputChange = (e) => {
        const { name, value } = e.target;
        setNewBook((prevBook) => ({
            ...prevBook,
            [name]: value
        }));
    };

    const [authors, setAuthors] = useState([]);
    const [author, setAuthor] = useState('');

    //GraphQL mutation
    const [addBook, { data: dataMutation }] = useMutation(ADD_BOOK);

    //GraphQL query
    const { loading, error, data } = useQuery(getAllAuthors);

    useEffect(() => {
        if (data) {
            setAuthors(data.authors);
        }
    }, [data]);


    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newBook.name || !newBook.authorId || !newBook.genre) return;
        onAddBook(newBook);
        setNewBook({
            name: '',
            authorId: '',
            genre: ''
        });
    };

    const onSubmit = (e) => {   
        e.preventDefault();
        addBook({ variables: { ...newBook } });
    }

    return (
            <form onSubmit={onSubmit} className="container mt-4" style={{ maxWidth: 500 }}>
                <h2 className="mb-4">Add a New Book</h2>
                <div className="mb-3">
                    <label className="form-label">Title:</label>
                    <input
                        type="text"
                        name='name'
                        className="form-control"
                        value={newBook.name}
                        onChange={onInputChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Genre:</label>
                    <input
                        type="text"
                        name='genre'
                        className="form-control"
                        value={newBook.genre}
                        onChange={onInputChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Author:</label>
                    <select
                        name='authorId'
                        className="form-control"
                        value={newBook.authorId}
                        onChange={onInputChange}
                        required
                    >
                        <option value="">Select author</option>
                        {/* Replace the following with dynamic author options */}
                        {Array.isArray(authors) && authors.map(a => (
                            <option key={a.id} value={a.id}>{a.name}</option>
                        ))}
                    </select>
                </div>
                <button type="submit" className="btn btn-primary float-end" onSubmit={handleSubmit}>Add Book</button>
            </form>
    );
};

export default AddBookForm;