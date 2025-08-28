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

type TAsideMenuProps = {
  title?: string;
  footer?: React.ReactElement;
};

export const AsideMenu: FC<PropsWithChildren<TAsideMenuProps>> = ({
  title,
  children,
  footer,
}) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Menu />
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] duration-150">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
        </SheetHeader>
        {children}
        <SheetFooter className="flex-row justify-between">{footer}</SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
