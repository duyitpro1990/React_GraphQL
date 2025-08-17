import { gql } from '@apollo/client';

const ADD_BOOK = gql`
    mutation AddBook($name: String!, $genre: String!, $authorId: ID!) {
        addBook(name: $name, genre: $genre, authorId: $authorId) {
            id
            name
            genre
            author {
                id
                name
            }
        }
    }
`;

const ADD_AUTHOR = gql`
    mutation AddAuthor($name: String!, $age: Int!) {
        addAuthor(name: $name, age: $age) {
            id
            name
            age
        }
    }
`;

export { ADD_BOOK, ADD_AUTHOR };