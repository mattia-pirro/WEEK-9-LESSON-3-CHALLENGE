import { Component } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";

class MyNavbar extends Component {
  render() {
    return (
      <>
        <header className="sticky-top">
          <Navbar
            expand="lg"
            className="bg-dark text-light"
            data-bs-theme="dark"
          >
            <Container style={{ maxWidth: "1200px" }}>
              <Navbar.Brand href="#">EpiBooks</Navbar.Brand>
              <Navbar.Toggle aria-controls="basic-navbar-nav" />
              <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">
                  <Nav.Link href="#home">Home</Nav.Link>
                  <Nav.Link href="#about">About</Nav.Link>
                  <Nav.Link href="#browse">Browse</Nav.Link>
                </Nav>
              </Navbar.Collapse>
            </Container>
          </Navbar>
        </header>
      </>
    );
  }
}

export default MyNavbar;
