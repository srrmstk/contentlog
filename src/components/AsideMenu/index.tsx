import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { FC, PropsWithChildren } from "react";
import { ThemeToggle } from "@/components";

export const AsideMenu: FC<PropsWithChildren> = ({ children }) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Menu />
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] duration-150">
        <SheetHeader>
          <SheetTitle>Categories</SheetTitle>
        </SheetHeader>
        {children}
        <SheetFooter className="flex-row justify-between">
          <button className="text-zinc-600 dark:text-zinc-300">Log out</button>
          <ThemeToggle />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
