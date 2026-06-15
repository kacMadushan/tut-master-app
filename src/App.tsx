import { Route, Routes } from "react-router";

const Home = () => {
  return <div>Home page</div>;
};

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
};

export default App;
