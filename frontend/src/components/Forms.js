import Col from 'react-bootstrap/Col';
import BookForm from './BookForm'; // Make sure the path is correct
import AuthorForm from './AuthorForm';

const Forms = () => {
    return (
        <>
            <Col md={6} className="p-3">
                <BookForm />
            </Col>
            <Col md={6} className="p-3">
                <AuthorForm />
            </Col>
        </>
    );
};
export default Forms;