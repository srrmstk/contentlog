"use client";

import { AsideMenu, LinkSection, ThemeToggle } from "@/components";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/config/routes.config";
import { usePathname, useRouter } from "next/navigation";
import { FC, PropsWithChildren } from "react";

const ContentLayout: FC<PropsWithChildren> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const logout = () => {};

  const onLogOutClick = () => {
    logout();
    router.replace(ROUTES.auth.login);
  };

  return (
    <div className="flex">
      <AsideMenu
        title="Categories"
        footer={
          <>
            <Button onClick={onLogOutClick} variant={"ghost"}>
              Log out
            </Button>
            <ThemeToggle />
          </>
        }
      >
        <nav className="p-4">
          <LinkSection
            link="/"
            title="Expressions"
            isActive={pathname === "/home"}
          />
          <LinkSection
            link="/"
            title="Account"
            isActive={pathname === "/account"}
          />
        </nav>
      </AsideMenu>
      {children}
    </div>
  );
};

export default ContentLayout;
