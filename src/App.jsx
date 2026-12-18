import MovieList from "components/MovieList";
import SearchBar from "components/SearchBar";
import ViewHistory from "components/ViewHistory";

import "./App.css";

const App = () => (
  <div className="my-5 min-h-screen bg-[#f5f5f5]">
    <SearchBar />
    <MovieList />
    <ViewHistory />
  </div>
);

export default App;
