import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentCard from "./StudentCard";
import profile from "./assets/profile.png";
import Nav from "./Nav";
import ProductChild from "./ProductChild";
import Counter from "./Counter";
import LoginForm from "./LoginForm";

function App() {
  return (
    <BrowserRouter>
      {/* Navbar */}
      <Nav />

      <Routes>
        <Route
          path="/"
          element={
            <div className="min-h-screen bg-gray-100 p-6">

              {/* Dashboard Title */}
              <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
                Task Dashboard
              </h1>

              {/* Main Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                {/* ================= TASK 1 ================= */}
                <div className="bg-white rounded-xl shadow-md p-5">

                  <h2 className="bg-blue-600 text-white text-center font-bold py-2 rounded mb-4">
                    Task One
                  </h2>

                  <StudentCard
                    name="Saleem Raza"
                    role="Front-End Developer"
                    id="225S10"
                    image={profile}
                  />

                </div>

                {/* ================= TASK 2 ================= */}
                <div className="bg-white rounded-xl shadow-md p-5">

                  <h2 className="bg-blue-600 text-white text-center font-bold py-2 rounded mb-4">
                    Task Two
                  </h2>

                  <ProductChild />

                </div>

                {/* ================= TASK 3 ================= */}
                <div className="bg-white rounded-xl shadow-md p-5">

                  <h2 className="bg-blue-600 text-white text-center font-bold py-2 rounded mb-4">
                    Task Three
                  </h2>

                  <Counter />

                </div>

                {/* ================= TASK 4 ================= */}
                <div className="bg-white rounded-xl shadow-md p-5">

                  <h2 className="bg-blue-600 text-white text-center font-bold py-2 rounded mb-4">
                    Task Four
                  </h2>

                  <LoginForm />

                </div>

              </div>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;