import type { Metadata } from "next";
import { ConfirmEmailForm } from "./confirm-email-form";

export const metadata: Metadata = {
  title: "Confirm email",
};

const LoginPage = () => {
  return <ConfirmEmailForm />;
};

export default LoginPage;
