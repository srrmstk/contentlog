import { ThemeProvider } from "@/providers/theme-provider";
import { FC, PropsWithChildren } from "react";
import { QueryProvider } from "./react-query-provider";

export const Providers: FC<PropsWithChildren> = ({ children }) => {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      disableTransitionOnChange
    >
      <QueryProvider>{children}</QueryProvider>
    </ThemeProvider>
  );
};
