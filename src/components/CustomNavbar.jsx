"use client"

import React, { useContext, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import UserContext from "@/context/userContext";
import { logout } from "@/services/userService";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const CustomNavbar = () => {

  const router=useRouter()
  const [isOpen, setIsOpen] = useState(false);

  const context = useContext(UserContext);
  // console.log(context)

  async function doLogout(){
      try {
        // console.log("logout click hua")
        const result = await logout()
        console.log("result",result);
        context.setUser(undefined)
        toast.success(result.message,{
          position:"top-center"
        })
        router.push("/login")
      } catch (error) {
        // console.log(error)
        toast.error("Logout error !!",{
          position:"top-center"
        })
      }
  }


  return (
    <nav className=" bg-blue-700 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* // Brand */}
        <div className="text-2xl font-semibold tracking-wide">
          <Link href="/">Work<span className="text-yellow-300">Manager</span></Link>
        </div>

        {/* Hamburger button (mobile view) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Menu (desktop view) */}
        <div className="hidden md:flex space-x-8">
          {context.user && (<>
          <Link href="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link href="/add-task" className="hover:text-yellow-300 transition">Add Task</Link>
          <Link href="/show-tasks" className="hover:text-yellow-300 transition">Show Task</Link></>)}
        </div>

        {/* Auth Buttons (desktop view) */}
        <div className="hidden md:flex space-x-6">
          {context.user && (<>
          <Link href="" className="hover:text-yellow-300 transition">{context.user.name}</Link>
          <Link href=" " type="button" className="hover:text-yellow-300 transition" onClick={doLogout}>Logout</Link></>)}

          {!context.user && (<>
          <Link href="/login" className="hover:text-yellow-300 transition">Login</Link>
          <Link href="/signup" className="hover:text-yellow-300 transition">Signup</Link></>)}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-800 px-6 pb-4 space-y-3 text-center">
          {context.user && (<>
          <Link href="/" className="block hover:text-yellow-300 transition">Home</Link>
          <Link href="/add-task" className="block hover:text-yellow-300 transition">Add Task</Link>
          <Link href="/show-tasks" className="block hover:text-yellow-300 transition">Show Task</Link></>)}
          <hr className="border-gray-500" />
          {!context.user && (<>
          <Link href="/login" className="block hover:text-yellow-300 transition">Login</Link>
          <Link href="/signup" className="block hover:text-yellow-300 transition">Signup</Link></>)}
         {context.user && (<>
          <Link href="/signup" className="block hover:text-yellow-300 transition">{context.user.name}</Link>
          <Link href=" " type="button" className="block hover:text-yellow-300 transition" onClick={doLogout}>Logout</Link></>)}
        </div>
      )}
    </nav>
  );
};

export default CustomNavbar;
