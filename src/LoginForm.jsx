import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState("");

  // Login Function
  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "saleemr78612@gmail.com" && password === "1234") {
      setIsLoggedIn(true);
      setError("");
    } else {
      setIsLoggedIn(false);
      setError("Invalid Email or Password ❌");
    }
  };

  // Logout Function
  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex justify-center items-center mt-10">

      <div className="w-[350px] border rounded-xl shadow-lg p-6 bg-white">

        {/* Heading */}
        <h1 className="text-2xl font-bold text-center mb-5 text-blue-600">
          Login Form
        </h1>

        {/* Conditional Rendering */}
        {isLoggedIn ? (
          <div className="text-center">

            <h2 className="text-green-600 font-bold text-xl mb-4">
              Welcome Saleem 🎉
            </h2>

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              Logout
            </button>

          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">

            {/* Email Input */}
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-400"
            />

            {/* Password Input */}
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-400"
            />

            {/* Error Message */}
            {error && (
              <p className="bg-red-100 text-red-600 p-2 rounded text-sm">
                {error}
              </p>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 rounded"
            >
              Login
            </button>

          </form>
        )}

      </div>
    </div>
  );
}

export default LoginForm;