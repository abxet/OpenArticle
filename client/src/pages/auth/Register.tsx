import { useForm } from "react-hook-form";
import type { RegisterData } from "../../types/auth";
import { registerUser } from "../../services/auth.service";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const { register, handleSubmit } =
    useForm<RegisterData>();

  const navigate = useNavigate();

  const onSubmit = async (
    data: RegisterData
  ) => {
    try {
      const result =
        await registerUser(data);

      console.log(result);

      // Redirect to login after successful registration
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border-3">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Join us and start publishing amazing articles.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="John Doe"
              {...register("name")}
              className="w-full px-4 py-3 border border-black border-3 rounded-lg outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="john@example.com"
              {...register("email")}
              className="w-full px-4 py-3 border border-black border-3 rounded-lg outline-none"
            />
          </div>

          <div>
            <label 
            className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>

            <input
              type="password"
              placeholder="Create a password"
              {...register("password")}
              className="w-full px-4 py-3 border border-black border-3 rounded-lg outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full key h-12"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-black font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;