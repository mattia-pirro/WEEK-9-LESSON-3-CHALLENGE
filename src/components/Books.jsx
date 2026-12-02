import { Component } from "react";
import { Container, Row } from "react-bootstrap";
import booksData from "../data/fantasy.json";
import MyCard from "./Card";
import MyForm from "./Form";
import MyButtons from "./Buttons";

class MyBooks extends Component {
  state = {
    books: [...booksData].sort((a, b) => a.title.localeCompare(b.title)),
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
            <Row>
              {filteredBooks.map((book) => (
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
