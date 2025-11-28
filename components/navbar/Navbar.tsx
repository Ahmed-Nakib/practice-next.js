"use client"
import { Button } from "@/components/ui/button";

import { Switch } from "@/components/ui/switch";
import Link from "next/link";
import DesktopMenu from "@/components/navbar/client/DesktopMenu";
import HumMenuButton from "@/components/navbar/client/HumMenuButton";

const Navbar = () => {
  return (
    <header className="w-full py-4 px-8 border-2 flex items-center justify-between">
      <nav className="flex items-center justify-between w-full">
        {/* Logo */}
        <div>
          <Link href="/" className="text-2xl font-bold">
            Daily News
          </Link>
        </div>

        {/* Desktop Menu */}
        <DesktopMenu /> 

        {/* Right Button */}
        <div className="hidden md:flex space-x-6">
          <div className="flex items-center space-x-2">
            <span>Dark Mode</span>
            <Switch />
          </div>
          <div>
            <Button className="px-6">Login</Button>
          </div>
        </div>
        <div className="md:hidden flex items-center">
          <HumMenuButton />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
