import React from "react";
import { Navbar, Container, Nav, Card, Button } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">
        
        {/* Navbar */}
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand href="#">My React App</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">Features</Nav.Link>
              <Nav.Link href="#">Pricing</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* Heading */}
        <h1 style={{ textAlign: "center", margin: "20px" }}>
          Welcome to My React Bootstrap App
        </h1>

        {/* Cards */}
        <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
          
          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Card 1</Card.Title>
              <Card.Text>
                This is the first card using React Bootstrap.
              </Card.Text>
              <Button variant="primary">Go somewhere</Button>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Card 2</Card.Title>
              <Card.Text>
                This is the second card using React Bootstrap.
              </Card.Text>
              <Button variant="primary">Go somewhere</Button>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Card 3</Card.Title>
              <Card.Text>
                This is the third card using React Bootstrap.
              </Card.Text>
              <Button variant="primary">Go somewhere</Button>
            </Card.Body>
          </Card>

        </div>

      </div>
    </>
  );
}

export default App;