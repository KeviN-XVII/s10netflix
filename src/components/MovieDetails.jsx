import { useNavigate, useParams } from "react-router-dom";
import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
import { useEffect, useState } from "react";

const MovieDetails = () => {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [comments, setComments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://www.omdbapi.com/?apikey=423714f2&i=${movieId}`)
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error("Errore nel recupero del film" + res.status);
        }
      })
      .then((filmData) => {
        if (filmData.Response === "False") {
          navigate("/notfound");
        }
        setMovie(filmData);
        setLoading(false);
      })
      .catch((err) => {
        setError(true);
        setLoading(false);
        console.log("Error:" + err);
      });
    //   commenti seconda fetch
    fetch("https://striveschool-api.herokuapp.com/api/comments/" + movieId, {
      headers: {
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTI3MTA0OTUwZTExNzAwMTVkMWM2NmUiLCJpYXQiOjE3NjQxNjc3NTMsImV4cCI6MTc2NTM3NzM1M30.ZSmcG3GSzMiNQ-9BLeecL2phM0ZCbgBsINNApd1xBv0",
      },
    })
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error("Errore nel recupero dei commenti" + res.status);
        }
      })
      .then((commentsData) => {
        setComments(commentsData);
      })
      .catch((err) => {
        console.log("Error:" + err);
      });
  }, [movieId]);
  return (
    <>
      <title>Movie Details</title>
      <Container className="my-5">
        {loading && (
          <div className="text-center">
            <Spinner
              animation="border"
              variant="danger"
              style={{ width: "3rem", height: "3rem" }}
            />
          </div>
        )}
        {error && (
          <div className="text-danger">
            <h5>Errore Nel Caricamento del Film</h5>
          </div>
        )}
        {movie && (
          <Card
            className="mx-auto text-white text-center"
            style={{
              backgroundColor: "#221f1f",
              boxShadow: "0 0 7px #ff000075",
            }}
          >
            <Row className="g-0">
              <Col md={4}>
                <Card.Img variant="top" src={movie.Poster} />
              </Col>
              <Col md={8}>
                <Card.Body className="text-white">
                  <Card.Title>{movie.Title}</Card.Title>
                  <Card.Text>
                    Anno: {movie.Year} Durata: {movie.Runtime} Voto:{" "}
                    {movie.imdbRating}
                  </Card.Text>
                  <Card.Text>
                    <span className="fw-bold">GENERE:</span> {movie.Genre}
                  </Card.Text>
                  <Card.Text>
                    <span className="fw-bold">TRAMA:</span> {movie.Plot}
                  </Card.Text>
                  <Card.Text>
                    <span className="fw-bold">REGIA:</span> {movie.Director}
                  </Card.Text>
                  <Card.Text>
                    <span className="fw-bold">ATTORI:</span> {movie.Actors}
                  </Card.Text>
                  <Card.Text className="fw-bold">COMMENTI</Card.Text>
                  <div>
                    {comments.length > 0 ? (
                      <ul className="list-unstyled">
                        {comments.map((comment) => (
                          <li
                            key={comment._id}
                            className="mb-2 bg-dark p-2 rounded w-50 mx-auto"
                          >
                            {comment.comment} - ⭐{comment.rate}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-danger fst-italic">
                        Nessun commento disponibile.
                      </span>
                    )}
                  </div>
                  <Button
                    variant="danger"
                    className="my-3"
                    onClick={() => navigate("/")}
                  >
                    Torna Indietro
                  </Button>
                </Card.Body>
              </Col>
            </Row>
          </Card>
        )}
      </Container>
    </>
  );
};
export default MovieDetails;
