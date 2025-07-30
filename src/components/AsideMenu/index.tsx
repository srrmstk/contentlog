import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { FC, PropsWithChildren } from "react";
import { ThemeToggle } from "../ThemeToggle";

export const AsideMenu: FC<PropsWithChildren> = ({ children }) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Menu />
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] duration-150">
        <SheetHeader>
          <div className="absolute bottom-4 right-4">
            <ThemeToggle />
          </div>
          <SheetTitle>Categories</SheetTitle>
        </SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  );
};
