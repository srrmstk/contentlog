"use client";

import { AsideMenu, LinkSection } from "@/components";
import { usePathname } from "next/navigation";
import { FC, PropsWithChildren } from "react";

const ContentLayout: FC<PropsWithChildren> = ({ children }) => {
  const pathname = usePathname();
  console.log(pathname);
  return (
    <div className="flex">
      <AsideMenu>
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
