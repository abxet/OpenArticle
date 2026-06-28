import { useForm } from "react-hook-form";
import type { LoginData } from "../../types/auth";
import { loginUser } from "../../services/auth.service";

import { useDispatch } from "react-redux";
import { login } from "../../features/auth/authSlice";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const { register, handleSubmit } = useForm<LoginData>();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (data: LoginData) => {
    try {
      const result = await loginUser(data);

      const token = result.data.token;
const user = result.data.user_object;

localStorage.setItem("token", token);
localStorage.setItem("role", user.role);

// Save the whole user object
localStorage.setItem("user", JSON.stringify(user));

dispatch(
  login({
    token,
    role: user.role,
  })
);

      switch (user.role) {
        case "admin":
          navigate("/admin");
          break;

        case "writer":
          navigate("/writer");
          break;

        case "editor":
          navigate("/editor");
          break;

        default:
          navigate("/home");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border-3 border-black">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Login to continue to your account
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              className="w-full px-4 py-3 border border-black border-3 rounded-lg outline-none transition duration-300"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              {...register("password")}
              className="w-full px-4 py-3 border border-black border-3 rounded-lg outline-none"
            />
          </div>

          
            <button
            type="submit"
            className="key w-full"
          >
            Login
          </button>
          
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Don't have an account?{" "}
          <Link to="/register" className="text-black font-semibold cursor-pointer hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;