import "./App.css";
import HomePage from "./component/navigationPages/homePage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserIdPage from "./component/navigationPages/userIdPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* <Route path="/" element={<Navigate to="/user" />} /> */}

        <Route path="/" element={<HomePage />} />
        <Route path="/user/:id" element={<UserIdPage />} />
      </Routes>
    </Router>
  );
}

export default App;
