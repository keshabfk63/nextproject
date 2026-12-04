import Link from "next/link";
import { Icon } from "@iconify/react";
import { cn } from "../../lib/Utils";

interface ISidebarSinglePropsType {
  href: string;
  onClick: React.MouseEventHandler<HTMLAnchorElement>;
  className?: string;
  icon: string;
  label: React.ReactNode;
}
interface ISidebarMultiPropsType {
  onClick: () => void;
  subMenu: Array<ISidebarSinglePropsType>;
  onItemClick: React.MouseEventHandler<HTMLAnchorElement>;
  className?: string;
  icon: string;
  label: React.ReactNode;
  isOpen: boolean;
}

export function SidebarSingle({
  href,
  onClick,
  className,
  icon,
  label,
}: Readonly<ISidebarSinglePropsType>) {
  return (
    <>
      <Link
        href={href}
        onClick={onClick}
        className={cn(
          "flex items-center space-x-4 px-3 py-2 font-medium transition bg-indigo-600/10",
          className
        )}
      >
        <Icon icon={icon} className="w-5 h-5" />
        <span>{label}</span>
      </Link>
    </>
  );
}
export function SidebarMultiple({
  onClick,
  className,
  icon,
  label,
  isOpen,
  subMenu,
}: Readonly<ISidebarMultiPropsType>) {
  return (
    <>
      <button
        onClick={onClick}
        className={cn(
          "space-x-4 px-3 py-2 font-medium bg-indigo-600/10 transition flex items-center justify-between",
          className
        )}
      >
        <div className="space-x-4 flex items-center">
          <Icon icon={icon} className="w-5 h-5" />
          <span>{label}</span>
        </div>
        <Icon
          icon="lucide:chevron-down"
          className={`w-5 h-5 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <div className="flex flex-col gap-4 ">
          {subMenu.map((menu: ISidebarSinglePropsType, index: number) => (
            <SidebarSingle
              {...menu}
              key={index}
              className="bg-transparent text-sm font-medium hover:underline py-1.5"
            />
          ))}
        </div>
      )}
    </>
  );
}
