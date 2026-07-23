// src/ components/ layout/ Navbar.jsx

import { useState } from "react";
import { ChevronDown, ArrowUpRight, Menu, X } from "lucide-react"
import logo from "../../assets/images/logo.png";

function Navbar() {

    const [active, setActive] = useState("Home")
    const [menuOpen, setMenuOpen] = useState(false)

    const navLinks = [
        "Home",
        "About",
        "Services",
        "Blogs",
        "Contact",
    ]

    return (
        <>
            <nav className="w-full border-b border-[#D1D1D1]">
                
                <div className="relative z-20 max-w-[1750px] mx-auto h-[98px] flex items-center justify-between py-[6px] px-5 md:px-10 lg:px-[90px] bg-white">

                    {/* Logo */}
                    <img 
                        src={logo}
                        alt="Medatiq Markets"
                        className="w-[143.67px] h-[56.93px] lg:w-[213px] lg:h-[84.4px] object-contain"
                    />

                    {/*Desktop  Menu */}
                    <ul className="hidden lg:flex items-center gap-[20px]">

                        {navLinks.map( (item) => (

                            <li 
                                key={item}
                                onClick={ () => setActive(item)}
                                className={`flex items-center h-[39px] px-[10px] gap-[10px] cursor-pointer transition-all duration-300 hover:text-[#14A54A]
                                    ${
                                        active === item
                                            ? "text-[#14A54A] font-bold"
                                            : "text-[#545454] font-medium"
                                    }
                                `}
                            >
                                <span className="metropolis text-[16px] leading-[24px]">
                                    {item}
                                </span>

                                {item === "Services" && (
                                    <ChevronDown
                                        size={18}
                                        strokeWidth={1.5}
                                        className="text-[#545454]"
                                    />
                                )}
                            </li>
                        ))}
                    </ul>

                    <div className="hidden lg:flex items-center justify-between w-[256px]">

                        {/* Login */}
                        <button className="group w-[116px] h-[47px] rounded-[40px] border border-[#001D30] bg-white px-[18px] flex items-center justify-center gap-[8px] transition-all duration-300">

                            <span className="metropolis text-[16px] font-medium text-[#001D30] ">
                                Login
                            </span>
                            <ArrowUpRight
                                size={16}
                                className="text-[#001D30] transition-transform duration-300 group-hover:rotate-45"
                            />
                        </button>

                        {/* SignUp */}
                        <button className="group h-[47px] px-[23px] rounded-[40px] bg-[#001D30] flex items-center justify-center gap-[8px] transition-all duration-300">
                            
                            <span className="metropolis text-[16px] font-medium text-white">        
                                Signup
                            </span>
                            
                            <ArrowUpRight
                                size={16}
                                className="text-white transition-transform duration-300 group-hover:rotate-45"
                            />
                        </button>
                    </div>

                    <button
                        onClick={ () => setMenuOpen(!menuOpen)}
                        className="lg:hidden text-black">

                            {menuOpen ? 
                                <X size={30}/>
                                : <Menu size={30} />
                            }
                        </button>

                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="lg:hidden bg-white">

                        <ul className="flex flex-col">
                            {navLinks.map( (item) => (
                                <li
                                    key={item}
                                    onClick={ () => {
                                        setActive(item)
                                        setMenuOpen(false)
                                    }}

                                    className={`px-6 py-4 metropolis text-[16px] transition-all cursor-pointer hover:text-[#14A54A]
                                        ${
                                            active === item
                                            ? "text-[#14A54A] font-bold"
                                            : "text-[#545454]"
                                        }    
                                    `}
                                >
                                    <div className="flex items-center gap-2">
                                        <span>{item}</span>

                                        { item === "Services" && 
                                            <ChevronDown 
                                            size={18}
                                            strokeWidth={1.5}
                                            className="text-[#545454]" 
                                            />
                                        }
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <div className="p-6 flex flex-col gap-4">
                            
                            {/* Login */}
                            <button className="group w-full h-[47px] rounded-[40px] border border-[#001D30] bg-white flex items-center justify-center gap-[8px] transition-all duration-300">
                                
                                <span className="metropolis text-[16px] font-medium text-[#001D30] transition-colors duration-300">
                                    Login
                                </span>
                                
                                <ArrowUpRight
                                    size={16}
                                    className="text-[#001D30] transition-all duration-300 group-hover:rotate-45"/>
                            </button>

                            {/* Signup */}

                            <button className="group w-full h-[47px] rounded-[40px] bg-[#001D30] flex items-center justify-center gap-[8px] transition-all duration-300">
                                
                                <span className="metropolis text-[16px] font-medium text-white">
                                    Signup
                                </span>

                                <ArrowUpRight
                                    size={16}
                                    className="text-white transition-all duration-300 group-hover:rotate-45"/>
                            </button>

                        </div>
                    </div>
                )}
                
            </nav>


        </>

    )
}

export default Navbar;