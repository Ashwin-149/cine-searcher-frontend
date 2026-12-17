import MovieList from "components/MovieList";
import SearchBar from "components/SearchBar";

import "./App.css";

const App = () => (
  <div className="my-5 min-h-screen bg-[#f5f5f5]">
    <SearchBar />
    <MovieList />
  </div>
);

export default App;
