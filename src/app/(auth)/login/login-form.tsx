"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import * as z from "zod";
import { authService } from "@/features/auth/service";
import Link from "next/link";
import { ROUTES } from "@/config/routes.config";
import { useRouter } from "next/navigation";

export const LoginForm = () => {
  const router = useRouter();

  const schema = z.object({
    email: z
      .email({ error: "Entered value is not an email" })
      .nonempty({ error: "Required field" }),
    password: z.string().nonempty({ error: "Required field" }),
  });

  type Schema = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit: SubmitHandler<Schema> = async (form) => {
    const res = await authService.login(form);
    if (res) {
      router.replace(ROUTES.home);
    }
  };

  return (
    <div className="flex flex-col md:min-w-90 self-center py-8 px-8 border-2 rounded-xl">
      <div className="mb-4 self-center">
        <h3>Sign In</h3>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex-col items-center gap-y-2"
      >
        <div>
          <label htmlFor="login-email" className="text-sm/6">
            Email
          </label>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            {...register("email")}
          />
          {errors.email && (
            <span className="text-sm/6 text-destructive">
              {errors.email.message}
            </span>
          )}
        </div>
        <div className="mb-6">
          <label htmlFor="login-password" className="text-sm/6">
            Password
          </label>
          <Input
            id="login-password"
            type="password"
            autoComplete="current-password"
            {...register("password")}
          />
          {errors.password && (
            <span className="text-sm/6 text-destructive">
              {errors.password.message}
            </span>
          )}
        </div>
        <div className="flex flex-col gap-y-2">
          <Button type="submit">Log In</Button>
          <span className="self-center">
            Not a member?{" "}
            <Link className="underline" href={ROUTES.auth.register}>
              Sign Up for free!
            </Link>
          </span>
        </div>
      </form>
    </div>
  );
};
