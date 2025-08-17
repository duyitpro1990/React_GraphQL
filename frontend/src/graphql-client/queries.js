import {gql} from '@apollo/client';
const GET_BOOKS = gql`
  query GetBooks {
    books {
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
const getSingleBook = gql`
  query GetBook($id: ID!) {
    book(id: $id) {
      id
      name
      genre
      author {
          id
          name
          age
          books {
              id
              name
          }
      }
    }
  }
`;
const getAllAuthors = gql`
  query GetAllAuthors {
    authors {
      id
      name
      age
      books {
        id
        name
      }
    }
  }
`;

export { GET_BOOKS, getSingleBook, getAllAuthors };
