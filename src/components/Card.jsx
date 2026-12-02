import { Component } from "react";
import { Col, Card, CardBody } from "react-bootstrap";

class MyCard extends Component {
  render() {
    const book = this.props.card;
    return (
      <Col xs={12} sm={6} md={4} lg={3} className="mb-4">
        <Card className="h-100">
          <Card.Img
            variant="top"
            src={book.img}
            alt={book.title}
            className="rounded-bottom-0"
            style={{ height: "400px", objectFit: "cover" }}
          />
          <CardBody>
            <Card.Text className="m-0">{book.title}</Card.Text>
            <Card.Text className="mt-2">
              {book.price.toFixed(2).replace(".", ",")} €
            </Card.Text>
          </CardBody>
        </Card>
      </Col>
    );
  }
}

export default MyCard;
