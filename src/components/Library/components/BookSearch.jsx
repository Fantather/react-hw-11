import { Row, Col, Button, Form } from "react-bootstrap";

export default function BookSearch({value, onValueChange, onSearchClick}) {
    return (
        <Row className="mb-4">
            <Col md={10}>
                <Form.Control type="text" onChange={onValueChange} value={value} />
            </Col>
            <Col md={2}>
                <Button onClick={onSearchClick} variant="primary" className="w-100">Поиск</Button>
            </Col>
        </Row>
    )
}