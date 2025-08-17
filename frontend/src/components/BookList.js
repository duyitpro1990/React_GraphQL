import React, { useEffect, useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_BOOKS } from '../graphql-client/queries';
import BookDetails from './BookDetails';

const BookList = () => {
    const { loading, error, data } = useQuery(GET_BOOKS);
    const [books, setBooks] = useState([]);
    const [selectedBookId, setSelectedBookId] = useState(null);
    const handleBookClick = (id) => {
        setSelectedBookId(id);
    };

    useEffect(() => {
        if (data) {
            setBooks(data.books);
        }
    }, [data]);
    if (loading) return <div>Loading books...</div>;
    if (error) return <div>Error loading books</div>;

    return (
        <div style={{ display: 'flex', alignItems: 'flex-start', minHeight: '400px' }}>
            <div style={{ flex: 1 }}>
                <h2>Book List</h2>
                <ul>
                    {books.length === 0 ? (
                        <li>No books found.</li>
                    ) : (
                        books.map(book => (
                            <li key={book.id}>
                                <strong onClick={() => handleBookClick(book.id)} style={{ cursor: 'pointer' }}>
                                    {book.name}
                                </strong> by {book.author.name}
                            </li>
                        ))
                    )}
                </ul>
            </div>
            <div style={{ flex: 1, marginLeft: '40px' }}>
                {selectedBookId && (
                    <BookDetails bookId={selectedBookId} />
                )}
                {!selectedBookId && <div>Please select a book to view details.</div>}
            </div>
        </div>
    );
};

export default BookList;
