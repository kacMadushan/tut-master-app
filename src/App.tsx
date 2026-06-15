import { Route, Routes } from "react-router";
import HomePage from "./pages/Home";

const App = () => {
  return (
    <div className="min-h-screen">
      <div className="mx-auto w-full lg:max-w-6xl">
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
