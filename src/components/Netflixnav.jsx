import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link, useLocation } from "react-router-dom";

function CollapsibleExample() {
  const location = useLocation();
  return (
    <Navbar collapseOnSelect expand="lg" data-bs-theme="dark">
      <Container fluid>
        <Link to="/" className="navbar-brand">
          <img src="/logo.png" alt="Logo" style={{ height: "60px" }} />
        </Link>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Link
              to="/"
              className={`nav-link fw-bold${
                location.pathname === "/" ? " active" : ""
              }`}
            >
              Home
            </Link>
            <Link
              to="/tvshows"
              className={`nav-link fw-bold${
                location.pathname === "/tvshows" ? " active" : ""
              }`}
            >
              TV Shows
            </Link>
            <Link
              to="#movies"
              className={`nav-link fw-bold${
                location.pathname === "/movies" ? " active" : ""
              }`}
            >
              Movies
            </Link>
            <Link
              to="#recentlyadded"
              className={`nav-link fw-bold${
                location.pathname === "/recentlyadded" ? " active" : ""
              }`}
            >
              Recently Added
            </Link>
            <Link
              to="#mylist"
              className={`nav-link fw-bold${
                location.pathname === "/mylist" ? " active" : ""
              }`}
            >
              My List
            </Link>
          </Nav>
          <Nav className="nav-link d-flex align-items-center">
            <Link to="#deets" className="nav-link fs-5">
              <i className="nav-link bi bi-search"></i>
            </Link>
            <Link to="#deets" className="nav-link fw-bold">
              KIDS
            </Link>
            <Link to="#deets" className="nav-link fs-5">
              <i className="nav-link bi bi-bell"></i>
            </Link>
            <Link
              to="/profile"
              className={`nav-link fs-5${
                location.pathname === "/profile" ? " active" : ""
              }`}
            >
              <i className="nav-link bi bi-person-circle"></i>
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default CollapsibleExample;
