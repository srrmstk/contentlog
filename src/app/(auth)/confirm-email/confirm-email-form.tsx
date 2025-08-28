"use client";

import { ROUTES } from "@/config/routes.config";
import { useRouter, useSearchParams } from "next/navigation";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Suspense, useCallback, useEffect, useState } from "react";

export const ConfirmEmailForm = () => {
  const router = useRouter();
  const userId = useSearchParams().get("user-id");
  const [code, setCode] = useState("");

  useEffect(() => {
    if (!userId) {
      router.replace(ROUTES.home);
    }
  }, [userId, router]);

  const onCodeChange = (value: string) => {
    setCode(value);
  };

  const onSubmit = useCallback(async () => {
    const res = true; // check code from authService
    if (res) {
      router.replace(ROUTES.home);
    }
  }, [router]);

  useEffect(() => {
    if (code.length === 6) {
      onSubmit();
    }
  }, [onSubmit, code]);

  if (!userId) {
    return null;
  }

  return (
    <Suspense>
      <div className="flex flex-col md:min-w-90 self-center items-center py-8 px-8 border-2 rounded-xl">
        <div className="mb-4 self-center">
          <h3>Confirm your email</h3>
        </div>
        <p className="text-center mb-4">
          Please check your email and enter the code below
        </p>
        <div className="flex-col gap-y-2">
          <InputOTP
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
            onChange={onCodeChange}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
      </div>
    </Suspense>
  );
};
