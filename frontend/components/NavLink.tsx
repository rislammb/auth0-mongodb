import { FC } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
  link: string;
  text: string;
}

const NavLink: FC<NavLinkProps> = ({ link, text }) => {
  const pathname = usePathname();

  return (
    <Link
      href={link}
      className={`${
        pathname === link ? "text-green-200" : "text-white hover:text-gray-200"
      }`}
    >
      {text}
    </Link>
  );
};

export default NavLink;
