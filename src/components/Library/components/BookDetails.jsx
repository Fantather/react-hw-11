import { Row, Col } from "react-bootstrap";
import BookStat from "./BookStat";

export default function BookDetails({book}) {
    const {
            title,
            authors_name,
            first_publish_year,
            cover,
            number_of_pages_median,
            languages,
            isbn,
            annotation
        } = book;
    return(
        <article>
            <div className="mb-4">
                <h2>{title}</h2>
                <h5 className="text-muted">{authors_name}</h5>
            </div>
            <Row>
                <Col md={4} className="mb-3">
                    <img 
                        src={cover} 
                        alt="Book cover" 
                        className="img-fluid rounded shadow-sm"
                        style={{width: '100%'}}
                    />
                </Col>
                <Col md={8}>
                    <Row className="mb-3">
                        <BookStat label="Год публикации" value={first_publish_year} />
                        <BookStat label="Страниц" value={number_of_pages_median} />
                        <BookStat label="Языки" value={languages} />
                        <BookStat label="ISBN" value={isbn} />
                    </Row>
                    <Row>
                        <span className="text-muted small text-uppercase d-block mb-1">Описание</span>
                        <p>{annotation}</p>
                    </Row>
                </Col>
            </Row>
        </article>
    )
}