import Link from "next/link";

const navLinks = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: "/dashboard",
    label: "Dashboard",
  },
];

const Navbar = () => {
  return (
    <nav className="flex flex-row justify-start w-screen bg-slate-900">
      {navLinks.map((link) => (
        <Link className="text-slate-100 p-4" key={link.href} href={link.href}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
};

export default Navbar;
