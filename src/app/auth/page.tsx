import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Auth",
};

const AuthPage = () => {
  return (
    <div className="flex flex-col justify-center h-screen">
      <div className="flex flex-col self-center items-center p-16 border-2 rounded-2xl">
        <div className="mb-4">
          <h3>Login</h3>
        </div>
        <div className="flex flex-col items-center gap-y-2">
          <div>
            <p className="text-sm/6">Email</p>
            <input type="text" />
          </div>
          <div className="mb-4">
            <p className="text-sm/6">Password</p>
            <input type="password" />
          </div>
          <div className="flex flex-col gap-y-2">
            <button className="text-sm font-semibold light:text-gray-900 dark:text-light-900">
              Log In
            </button>
            <button className="text-sm font-semibold light:text-gray-900 dark:text-light-900">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
