"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

import { IoHome } from "react-icons/io5";
import { RiTimeLine } from "react-icons/ri";
import { TfiStatsUp } from "react-icons/tfi";

const NavberContent = () => {
  const pathname = usePathname();

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <Link href="/" className="font-bold text-[#244d3f] text-xl">
          KeenKeeper
        </Link>
      </div>

      <div className="navbar-end gap-2.5">
        <Link
          href="/"
          className={`${pathname === "/" ? "bg-[#244d3f] text-white" : ""} btn`}
        >
          <IoHome /> Home
        </Link>

        <Link
          href="/timeline"
          className={`${pathname === "/timeline" ? "bg-[#244d3f] text-white" : ""} btn`}
        >
          <RiTimeLine /> Timeline
        </Link>

        <Link
          href="/stats"
          className={`${pathname === "/stats" ? "bg-[#244d3f] text-white" : ""} btn`}
        >
          <TfiStatsUp /> Stats
        </Link>
      </div>
    </div>
  );
};

const Navber = () => {
  return (
    <Suspense fallback={<div className="navbar bg-base-100 shadow-sm">Loading...</div>}>
      <NavberContent />
    </Suspense>
  );
};

export default Navber;