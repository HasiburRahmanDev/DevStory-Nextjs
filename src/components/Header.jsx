import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <div className="flex justify-between items-center">
      <header className="px-4 py-3 border-b-2 border-gray-500">
        <Link href={"/"} className="text-lg font-semibold">
          Dev Story
        </Link>
      </header>
      <nav className="space-x-5">
        <Link href="/about">About</Link>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
        <Link href="/tutorials">Tutorials</Link>
      </nav>
    </div>
  );
};

export default Header;
