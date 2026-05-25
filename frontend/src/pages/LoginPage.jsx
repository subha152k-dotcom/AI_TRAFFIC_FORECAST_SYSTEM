import {
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

function LoginPage() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");



  const handleLogin = () => {

    if (

      username === "admin"

      &&

      password === "admin123"

    ) {

      navigate("/dashboard");

    }

    else {

      alert("Invalid Credentials");

    }

  };




  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white p-10 rounded-3xl shadow-xl w-[450px]">

        <h1 className="text-4xl font-bold text-center text-cyan-500">

          Admin Login

        </h1>

        <p className="text-gray-500 text-center mt-3">

          AI Traffic Forecast System

        </p>



        <div className="mt-10">

          <label className="text-gray-600">

            Username

          </label>

          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            className="w-full border p-4 rounded-2xl mt-2"
          />

        </div>



        <div className="mt-6">

          <label className="text-gray-600">

            Password

          </label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full border p-4 rounded-2xl mt-2"
          />

        </div>



        <button
          onClick={handleLogin}
          className="bg-cyan-500 text-white w-full py-4 rounded-2xl mt-8 text-xl"
        >

          Login

        </button>

      </div>

    </div>
  );
}

export default LoginPage;