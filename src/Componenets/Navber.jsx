"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { IoHome } from "react-icons/io5"
import { RiRestTimeLine, RiTimeLine } from "react-icons/ri"
import { TfiStatsUp } from "react-icons/tfi"

const Navber = () => {
    const pathname = usePathname()
  return (
    <div>
        <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  
  <div className="navbar-end gap-2.5">

   <Link href="/" className={` ${pathname=== '/' ? "bg-[#244d3f] text-white": ""} btn`}><IoHome></IoHome> Home</Link>

   <Link href="/timeline" className={` ${pathname=== '/timeline' ? "bg-[#244d3f] text-white": ""} btn`}><RiTimeLine></RiTimeLine> Timeline</Link>

    
     <Link href="/stats" className={` ${pathname=== '/stats' ? "bg-[#244d3f] text-white": ""} btn`}><TfiStatsUp></TfiStatsUp> Stats</Link>


  </div>
</div>
    </div>
  )
}

export default Navber