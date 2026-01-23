import { Col } from "react-bootstrap"

export default function BookStat({label, value})
{
    return(
        <Col md={6}>
            <span className="text-muted small text-uppercase d-block">{label}</span>
            <span>{value}</span>
        </Col>
    )
}