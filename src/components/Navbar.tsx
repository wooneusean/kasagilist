import { NavLink } from "@mantine/core";
import { Icon, IconDeviceTv, IconHeart } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavbarLink = {
  href: string;
  label: string;
  LeftIcon: Icon;
  match?: RegExp;
};

const Navbar = () => {
  const pathname = usePathname();

  const links: NavbarLink[] = [
    {
      href: "/",
      label: "Anime",
      LeftIcon: IconDeviceTv,
      match: /^(\/|\/anime(\/.*)?)$/,
    },
    {
      href: "/favourites",
      label: "Favourites",
      LeftIcon: IconHeart,
      match: /^\/favourites$/,
    },
  ];
  return (
    <>
      {links.map(({ href, LeftIcon, label, match }) => {
        const isActive = match ? match.test(pathname) : pathname === href;

        return (
          <NavLink
            component={Link}
            href={href}
            key={href}
            label={label}
            leftSection={<LeftIcon size={24} stroke={1.5} />}
            active={isActive}
            variant="filled"
            color={isActive ? "blue" : "gray"}
          />
        );
      })}
    </>
  );
};

export default Navbar;
