import { FC, PropsWithChildren } from "react";

const AuthLayout: FC<PropsWithChildren> = ({ children }) => {
  return <div className="flex justify-center h-screen">{children}</div>;
};

export default AuthLayout;
