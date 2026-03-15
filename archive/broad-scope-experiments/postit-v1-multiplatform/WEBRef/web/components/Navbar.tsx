import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div className="w-full bg-blue-900 p-5">
      <nav className="flex flex-row justify-between max-w-[2200px]">
        <div className="flex flex-row gap-5">
          <Link href={"/"}>Home</Link>
          <Link href={"/tags"}>Tags</Link>
        </div>

        <div className="flex flex-row gap-5">
            <Link href={"/login"}>Login</Link>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
