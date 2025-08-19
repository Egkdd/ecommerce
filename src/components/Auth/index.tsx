import { useState } from "react";
import AuthForm from "../AuthForm";
import Button from "../Button";

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);

  const toggleForm = () => setIsSignUp((prev) => !prev);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      <AuthForm mode={isSignUp ? "signup" : "signin"} onClose={toggleForm} />
      <p className="mt-4 text-sm">
        {isSignUp ? "Already have an account?" : "Don't have an account?"}
      </p>
      <Button onClick={toggleForm} size="sm" className="mt-1">
        Switch to {isSignUp ? "Sign In" : "Sign Up"}
      </Button>
    </div>
  );
};

export default Auth;
