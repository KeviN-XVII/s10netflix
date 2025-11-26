import Filmslide from "./Filmslide.jsx";

const Home = () => {
  return (
    <>
      <title>Home</title>
      <Filmslide title="Trending Now" film="Harry Potter" />
      <Filmslide title="Watch it Again" film="avengers" />
      <Filmslide title="New Releases" film="Fast" />
    </>
  );
};

export default Home;
