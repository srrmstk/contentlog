import Link from "next/link";
import { FC } from "react";

type TLinkSelectionProps = { link: string; title: string; isActive: boolean };

export const LinkSection: FC<TLinkSelectionProps> = ({
  link,
  title,
  isActive,
}) => {
  return (
    <div className="mb-2">
      <Link
        className={`${
          isActive
            ? "text-zinc-900 dark:text-zinc-100"
            : "text-zinc-600 dark:text-zinc-300"
        }`}
        href={link}
      >
        {title}
      </Link>
    </div>
  );
};
