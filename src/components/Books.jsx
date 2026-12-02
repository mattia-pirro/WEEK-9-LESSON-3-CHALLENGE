import { Component } from "react";
import { Container, Row, Button } from "react-bootstrap";
import booksData from "../data/fantasy.json";
import MyCard from "./Card";
class MyBooks extends Component {
  state = {
    books: [...booksData].sort((a, b) => a.title.localeCompare(b.title)),
    variant: "btn-light btn-outline-dark",
    sortBy: "title",
  };

  sortByTitle = () => {
    this.setState({
      books: [...this.state.books].sort((a, b) =>
        a.title.localeCompare(b.title),
      ),
      sortBy: "title",
    });
  };

  sortByPriceAsc = () => {
    this.setState({
      books: [...this.state.books].sort((a, b) => a.price - b.price),
      sortBy: "priceAsc",
    });
  };

  sortByPriceDesc = () => {
    this.setState({
      books: [...this.state.books].sort((a, b) => b.price - a.price),
      sortBy: "priceDesc",
    });
  };

  render() {
    return (
      <>
        <main>
          <Container className="mt-4" style={{ maxWidth: "1200px" }}>
            <div className="mb-4">
              <Button
                className="btn-light btn-outline-dark rounded-end-0 m-0 border-end-0"
                active={this.state.sortBy === "title"}
                onClick={this.sortByTitle}
              >
                Titolo
              </Button>
              <Button
                className="btn-light btn-outline-dark rounded-0 m-0"
                active={this.state.sortBy === "priceAsc"}
                onClick={this.sortByPriceAsc}
              >
                Prezzo ↑
              </Button>
              <Button
                className="btn-light btn-outline-dark rounded-start-0 m-0 border-start-0"
                active={this.state.sortBy === "priceDesc"}
                onClick={this.sortByPriceDesc}
              >
                Prezzo ↓
              </Button>
            </div>
            <Row>
              {this.state.books.map((book) => (
                <MyCard key={book.asin} card={book} />
              ))}
            </Row>
          </Container>
        </main>
      </>
    );
  }
}

export default MyBooks;
