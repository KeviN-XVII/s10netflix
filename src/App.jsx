import "bootstrap/dist/css/bootstrap.min.css";
import Netflixnav from "./components/Netflixnav.jsx";
import Home from "./components/Home.jsx";
import Footer from "./components/Footer.jsx";
import Profile from "./components/Profile.jsx";
import Settings from "./components/Settings.jsx";
import { BrowserRouter, Routes, Route } from "react-router";
import NotFound from "./components/NotFound.jsx";
import Tvshows from "./components/Tvshows.jsx";
import MovieDetails from "./components/MovieDetails.jsx";

function App() {
  return (
    <>
      <title>Netflix S10</title>
      <BrowserRouter>
        <Netflixnav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tvshows" element={<Tvshows />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/movie-details/:movieId" element={<MovieDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
