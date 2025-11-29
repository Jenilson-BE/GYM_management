import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function ColorSchemesExample() {
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="/">GYM</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="/members">Members</Nav.Link>
            <Nav.Link href="/trainers">Trainers</Nav.Link>
            <Nav.Link href="/tools">Tools</Nav.Link>
            <Nav.Link href="/store">Store</Nav.Link>
            <Nav.Link href="/diet">Diet</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
}

export default ColorSchemesExample;