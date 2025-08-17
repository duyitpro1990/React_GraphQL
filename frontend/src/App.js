import Container from 'react-bootstrap/Container';
import BookList from './components/BookList';
import Forms from './components/Forms';
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';

const client = new ApolloClient({
  uri: 'http://localhost:4000/graphql',
  cache: new InMemoryCache()
});

function App() {
  return (
    <ApolloProvider client={client}>
      <Container className="mt-5">
        <h1 className='text-center text-info mb-3'>MY BOOKSTORE</h1>
        <hr />
        <div className="d-flex align-items-start">
          <Forms />
        </div>
        <hr />
        <div className="d-flex align-items-start">
          <div className="flex-grow-1">
            <BookList />
          </div>
        </div>

      </Container>
    </ApolloProvider>

  );
}

export default App;