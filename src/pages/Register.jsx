import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HiPlus } from "react-icons/hi2";
import { Link, useNavigate } from "react-router-dom";
import { registerSchema } from "../schemas/registerSchema";
import { useRegister } from "../hooks/mutations/useRegister";
import { useAuth } from "../hooks/useAuth";
import { toast } from "react-toastify";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import UserAvatar from "../components/ui/UserAvatar";
import LogoImg from "../assets/images/Logo.png";

export default function Register() {
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();
  const [avatarFile, setAvatarFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [serverError, setServerError] = useState("");
  const fileInputRef = useRef(null);
  const { mutate, isPending } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const onSubmit = (data) => {
    setServerError("");
    const formData = new FormData();
    formData.append("first_name", data.first_name);
    formData.append("last_name", data.last_name);
    formData.append("username", data.username);
    formData.append("password", data.password);
    formData.append("confirm_password", data.confirm_password);

    if (avatarFile) {
      formData.append("avatar", avatarFile);
    }

    mutate(formData, {
      onSuccess: (res) => {
        authLogin(res.data);
        toast.success("Account created successfully.");
        navigate("/");
      },
      onError: (err) => {
        const apiError =
          err.response?.data?.non_field_errors?.[0] ||
          err.response?.data?.detail ||
          "Registration failed. Please try again.";
        setServerError(apiError);
        toast.error(apiError);
      },
    });
  };

  return (
    <div className="h-screen overflow-hidden flex items-center justify-center bg-[#F9FAFB] px-4">
      <div className="w-full max-w-[400px] bg-white p-8 rounded-lg shadow-sm border border-border">
        <div className="flex justify-center mb-6">
          <img src={LogoImg} alt="Logo" className="h-10" />
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-primary">Sign Up</h2>
          <p className="text-sm text-gray-500">
            Enter your information to create an account.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Avatar Section */}
          <div className="flex items-center justify-between p-3 border border-border rounded-lg">
            <UserAvatar src={previewUrl} size="w-12 h-12" />
            <input
              type="file"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current.click()}
              className="flex items-center gap-1 px-4 py-2 text-sm font-medium border border-border rounded-lg hover:bg-secondary transition-all"
            >
              Upload <HiPlus size={16} />
            </button>
          </div>

          <Input
            label="First name"
            {...register("first_name")}
            error={errors.first_name?.message}
            placeholder="Please enter your first name"
          />
          <Input
            label="Last name"
            {...register("last_name")}
            error={errors.last_name?.message}
            placeholder="Please enter your last name"
          />

          <Input
            label="Username"
            {...register("username")}
            error={errors.username?.message}
            placeholder="Please enter username"
          />
          <Input
            label="Password"
            type="password"
            {...register("password")}
            error={errors.password?.message}
            placeholder="Please enter password"
          />
          <Input
            label="Confirm Password"
            type="password"
            {...register("confirm_password")}
            error={errors.confirm_password?.message}
            placeholder="Please re-enter your password"
          />

          <Button
            type="submit"
            variant={isValid ? "primary" : "secondary"}
            loading={isPending}
            disabled={!isValid}
          >
            Register
          </Button>

          {serverError && (
            <p className="text-center text-sm text-red-600">{serverError}</p>
          )}

          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-primary hover:underline"
            >
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
