import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";

export const meta = () => ([
  { title: "Resumind | Auth" },
  { name: "description", content: "Login to your account" },
]);

const Auth = () => {
  const { isLoading, auth } = usePuterStore();
  const location = useLocation();
  const navigate = useNavigate();

  // Extract ?next=/ from URL; fallback to home
  const next = location.search.split("next=")[1] || "/";

  // ✅ Redirect if already logged in
  useEffect(() => {
    if (auth?.isAuthenticated) {
      navigate(next);
    }
  }, [auth?.isAuthenticated, next, navigate]);

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen flex items-center justify-center">
      <div className="gradient-border shadow-lg">
        <section className="flex flex-col gap-8 bg-white rounded-2xl p-10 w-[350px] sm:w-[400px]">
          {/* Header */}
          <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="text-3xl font-semibold">Welcome</h1>
            <h2 className="text-gray-500">Login to continue your journey</h2>
          </div>

          {/* Login / Logout Button */}
          <div className="flex justify-center">
            {isLoading ? (
              <button className="auth-button animate-pulse w-full">
                <p>Signing you in...</p>
              </button>
            ) : auth?.isAuthenticated ? (
              <button className="auth-button w-full" onClick={auth.signOut}>
                <p>Log Out</p>
              </button>
            ) : (
              <button className="auth-button w-full" onClick={auth.signIn}>
                <p>Log In</p>
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Auth;
