import { Card, Button } from 'react-bootstrap';
import "./BookElement.css"

import { useModal } from '../../context/ModalContext'

import BookDetails from '../BookDetails';

export default function BookElement({book}) {
    const {openModal} = useModal();
    const {title, authors_name, first_publish_year, cover, number_of_pages_median} = book;
    return(
        <Card className="mb-4 h-100 shadow">
            <Card.Img variant="top" src={cover} alt="Book cover" className='book-cover'/>
            <Card.Body className='d-flex flex-column'>
                <Card.Title>{title}</Card.Title>
                <Card.Text>
                    <strong>Автор:</strong> {authors_name} <br/>
                    <strong>Год:</strong> {first_publish_year}
                </Card.Text>
                <Button variant='primary' className='mt-auto' onClick={() => openModal(<BookDetails book={book}/>)}>
                    Детали
                </Button>
            </Card.Body>
        </Card>
    )
}