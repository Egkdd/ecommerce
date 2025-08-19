import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../hooks/useAuthStore";
import Button from "../Button";
import Input from "../Input";
import toast from "react-hot-toast";

interface AuthFormProps {
  mode: "signup" | "signin";
  onClose: () => void;
}

const AuthForm = ({ mode, onClose }: AuthFormProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const navigate = useNavigate();

  const { signUp, signIn, loading, error } = useAuthStore();

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result =
      mode === "signup"
        ? await signUp(email, password, displayName, photo)
        : await signIn(email, password);

    if (result.success) {
      toast.success(
        mode === "signup"
          ? "Signed up successfully!"
          : "Signed in successfully!"
      );
      onClose();
      navigate("/");
    } else {
      toast.error(
        `Failed to ${mode === "signup" ? "sign up" : "sign in"}: ${
          result.error
        }`
      );
    }
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  return (
    <>
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-3xl leading-none cursor-pointer transition p-1"
      >
        &times;
      </button>

      <h2 className="text-xl font-semibold mb-4 text-center">
        {mode === "signup" ? "Sign Up" : "Sign In"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "signup" && (
          <>
            <Input
              label="Name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Profile Photo
              </label>
              <div className="flex items-center space-x-3">
                <label
                  htmlFor="photo"
                  className="cursor-pointer inline-block border border-gray-300 bg-white text-gray-700 text-sm py-1.5 px-3 rounded-md shadow-sm hover:bg-gray-100 transition"
                >
                  Choose file
                </label>
                <span className="text-sm text-gray-500">
                  {photo ? photo.name : "No file chosen"}
                </span>
              </div>
              <input
                id="photo"
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
            </div>
          </>
        )}

        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="flex flex-col gap-2 pt-2">
          <Button type="submit" fullWidth loading={loading}>
            {mode === "signup" ? "Sign Up" : "Sign In"}
          </Button>
          <Button
            onClick={onClose}
            fullWidth
            variant="secondary"
            disabled={loading}
          >
            Cancel
          </Button>
        </div>
      </form>
    </>
  );
};

export default AuthForm;
