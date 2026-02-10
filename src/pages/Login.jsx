import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schemas/loginSchema";
import { useLogin } from "../hooks/mutations/useLogin";
import { useAuth } from "../hooks/useAuth";
import { toast } from "react-toastify";

import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import LogoImg from "../assets/images/Logo.png";

export default function Login() {
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();
  const { mutate, isPending } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
  });

  // Submit Handler
  const onSubmit = (data) => {
    // Trim inputs
    const payload = {
      username: data.username.trim(),
      password: data.password.trim(),
    };

    mutate(payload, {
      onSuccess: (res) => {
        authLogin(res.data);

        toast.success("Login successful.");

        navigate("/");
      },

      onError: (err) => {
        const apiError =
          err?.response?.data?.message ||
          err?.response?.data?.detail ||
          "Login failed. Please try again.";

        toast.error(apiError);
      },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB] p-4">
      <div className="w-full max-w-[400px] bg-white p-8 rounded-lg shadow-sm border border-border flex flex-col items-center">
        {/* Logo */}
        <img src={LogoImg} alt="Logo" className="h-10 mb-8" />

        {/* Title */}
        <div className="w-full mb-6">
          <h2 className="text-xl font-bold text-primary">Login</h2>

          <p className="text-sm text-gray-500">
            Enter your credentials to access your account.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-4">
          {/* Username */}
          <Input
            label="Username"
            placeholder="Enter your username"
            autoFocus
            autoComplete="username"
            error={errors.username?.message}
            {...register("username")}
          />

          {/* Password */}
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register("password")}
          />

          {/* Submit */}
          <Button
            type="submit"
            loading={isPending || isSubmitting}
            disabled={isPending || isSubmitting}
          >
            Login
          </Button>

          {/* Register link */}
          <p className="text-center text-sm text-gray-600">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="font-bold text-primary hover:underline"
            >
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
