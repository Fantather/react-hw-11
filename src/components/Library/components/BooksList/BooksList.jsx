import './BooksList.css'
import { Row, Col } from 'react-bootstrap'
import BookElement from '../BookElement/BookElement'

export default function BooksList({books})
{
    return(
        <Row className="g-4">
            {books.map(book => (
                <Col md={4} lg={3} key={book.key}>
                    <BookElement book={book}></BookElement> 
                </Col>
            ))}
        </Row>
    )
}