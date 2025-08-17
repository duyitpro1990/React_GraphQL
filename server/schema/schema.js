const {qgl, gql} = require('apollo-server-express')

const typeDefs = gql `
  type Book {
    id: ID
    name: String
    genre: String
    author: Author
  }
    type Author {
    id: ID!
    name: String
    age: Int    
    books: [Book]
    }
  # ROOT TYPE
  type Query {
    books: [Book]
    book(id: ID!): Book
    authors: [Author]
    author(id: ID!): Author
    }
    # MUTATION TYPE
    type Mutation {
        addBook(name: String!, genre: String!, authorId: ID!): Book
        addAuthor(name: String!, age: Int!): Author
    }
`
module.exports = typeDefs