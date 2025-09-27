import React, { useState, useEffect, useRef } from "react";
import {
  Bars3Icon,
  XMarkIcon,
  MagnifyingGlassIcon
} from "@heroicons/react/24/outline";

import KMlogo from "../Images/Km1.jpeg"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef(null);

  // Close mobile menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle search
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log("Searching for:", searchQuery);
      setSearchQuery("");
      setIsSearchOpen(false);
    }
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
    { name: "Services", href: "#services" }
  ];

  return (
    <nav className="bg-white shadow-lg top-0 z-50 border-b border-gray-200 sticky">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center space-x-2">
              <img
                src={KMlogo}
                alt="KMIT Logo"
                className="h-8 w-8 rounded-full"
              />
              <span className="text-xl font-bold bg-gradient-to-r from-black to-blue-600 bg-clip-text text-transparent hidden sm:block">
                KM-IT Solutions
              </span>
              <span className="text-xl font-bold text-gray-900 sm:hidden">
                KMIT
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}

            {/* Search */}
            <div className="relative" ref={searchRef}>
              {isSearchOpen ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    className="ml-2 p-2 text-gray-400 hover:text-gray-600"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
                >
                  <MagnifyingGlassIcon className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* CTA Button */}
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
              Get Quote
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
              aria-label="Toggle mobile menu"
            >
              {isOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {/* Mobile Search */}
            <form onSubmit={handleSearchSubmit} className="px-3 py-2">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </form>

            {/* Mobile Nav Links */}
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}

            {/* Mobile CTA Button */}
            <div className="px-3 pt-2">
              <button
                onClick={() => setIsOpen(false)}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                Get Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
















// import React, { useState, useEffect, useRef } from "react";
// import { ChevronDownIcon, Bars3Icon, XMarkIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isServicesOpen, setIsServicesOpen] = useState(false);
//   const [isSearchOpen, setIsSearchOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const searchRef = useRef(null);
//   const servicesRef = useRef(null);

//   // Close mobile menu on window resize
//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth >= 768) {
//         setIsOpen(false);
//       }
//     };
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // Close dropdowns when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (servicesRef.current && !servicesRef.current.contains(event.target)) {
//         setIsServicesOpen(false);
//       }
//       if (searchRef.current && !searchRef.current.contains(event.target)) {
//         setIsSearchOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Handle search submission
//   const handleSearchSubmit = (e) => {
//     e.preventDefault();
//     if (searchQuery.trim()) {
//       console.log("Searching for:", searchQuery);
//       // Add your search functionality here
//       setSearchQuery("");
//       setIsSearchOpen(false);
//     }
//   };

//   const navLinks = [
//     { name: "Home", href: "#home" },
//     { name: "About", href: "#about" },
//     { name: "Contact", href: "#contact" },
//     { name: "Blog", href: "#blog" }
//   ];

//   const serviceItems = [
//     { name: "Web Development", href: "#web-dev", description: "Custom websites and web applications" },
//     { name: "IT Support", href: "#it-support", description: "24/7 technical support services" },
//     { name: "Cloud Solutions", href: "#cloud", description: "Scalable cloud infrastructure" },
//     { name: "Cybersecurity", href: "#security", description: "Protect your digital assets" }
//   ];

//   return (
//     <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-200">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <div className="flex items-center">
//             <a href="/" className="flex items-center space-x-2">
//               <img src="/images/kmit-logo-1.jpg" alt="KMIT Logo" className="h-8 w-8 rounded-full" />
//               <span className="text-xl font-bold text-gray-900 hidden sm:block">KMIT Solutions</span>
//               <span className="text-xl font-bold text-gray-900 sm:hidden">KMIT</span>
//             </a>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             {/* Regular Nav Links */}
//             {navLinks.map((link) => (
//               <a
//                 key={link.name}
//                 href={link.href}
//                 className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
//               >
//                 {link.name}
//               </a>
//             ))}

//             {/* Services Dropdown */}
//             <div className="relative" ref={servicesRef}>
//               <button
//                 onClick={() => setIsServicesOpen(!isServicesOpen)}
//                 onMouseEnter={() => setIsServicesOpen(true)}
//                 className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
//               >
//                 Services
//                 <ChevronDownIcon 
//                   className={`ml-1 h-4 w-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} 
//                 />
//               </button>

//               {/* Services Dropdown Menu */}
//               {isServicesOpen && (
//                 <div 
//                   className="absolute left-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
//                   onMouseLeave={() => setIsServicesOpen(false)}
//                 >
//                   {serviceItems.map((item) => (
//                     <a
//                       key={item.name}
//                       href={item.href}
//                       className="block px-4 py-3 hover:bg-gray-50 transition-colors duration-200"
//                     >
//                       <div className="font-medium text-gray-900">{item.name}</div>
//                       <div className="text-sm text-gray-500">{item.description}</div>
//                     </a>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Search */}
//             <div className="relative" ref={searchRef}>
//               {isSearchOpen ? (
//                 <form onSubmit={handleSearchSubmit} className="flex items-center">
//                   <input
//                     type="text"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     placeholder="Search..."
//                     className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                     autoFocus
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setIsSearchOpen(false)}
//                     className="ml-2 p-2 text-gray-400 hover:text-gray-600"
//                   >
//                     <XMarkIcon className="h-5 w-5" />
//                   </button>
//                 </form>
//               ) : (
//                 <button
//                   onClick={() => setIsSearchOpen(true)}
//                   className="p-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
//                 >
//                   <MagnifyingGlassIcon className="h-5 w-5" />
//                 </button>
//               )}
//             </div>

//             {/* CTA Button */}
//             <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
//               Get Quote
//             </button>
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="p-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
//               aria-label="Toggle mobile menu"
//             >
//               {isOpen ? (
//                 <XMarkIcon className="h-6 w-6" />
//               ) : (
//                 <Bars3Icon className="h-6 w-6" />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Navigation Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-white border-t border-gray-200">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             {/* Mobile Search */}
//             <form onSubmit={handleSearchSubmit} className="px-3 py-2">
//               <div className="relative">
//                 <input
//                   type="text"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Search..."
//                   className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//                 <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
//               </div>
//             </form>

//             {/* Mobile Nav Links */}
//             {navLinks.map((link) => (
//               <a
//                 key={link.name}
//                 href={link.href}
//                 onClick={() => setIsOpen(false)}
//                 className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors duration-200"
//               >
//                 {link.name}
//               </a>
//             ))}

//             {/* Mobile Services */}
//             <div>
//               <button
//                 onClick={() => setIsServicesOpen(!isServicesOpen)}
//                 className="flex items-center justify-between w-full px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors duration-200"
//               >
//                 Services
//                 <ChevronDownIcon 
//                   className={`h-4 w-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} 
//                 />
//               </button>
              
//               {isServicesOpen && (
//                 <div className="pl-6 space-y-1">
//                   {serviceItems.map((item) => (
//                     <a
//                       key={item.name}
//                       href={item.href}
//                       onClick={() => setIsOpen(false)}
//                       className="block px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors duration-200"
//                     >
//                       {item.name}
//                     </a>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Mobile CTA Button */}
//             <div className="px-3 pt-2">
//               <button 
//                 onClick={() => setIsOpen(false)}
//                 className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
//               >
//                 Get Quote
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }




// import { Link } from "react-router-dom"
// import { CiSearch } from "react-icons/ci";
// import { NavbarMenu } from "../NavMenuData/data";
// import { MdMenu } from "react-icons/md";
// import { PiShoppingCart } from "react-icons/pi";


// const Navbar =()=>{
//     return(
//         <>
//         <nav className="container text-2xl flex justify-between py-8">
//             <div className="text-2xl flex items-center font-bold">
//                 <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">KM -IT</p>
//                 <p className="text-2xl font-bold bg-gradient-to-r from-black to-blue-600 bg-clip-text text-transparent">-Services</p>
//             </div>
//         <div className="hidden md:block">
//              <ul className="flex items-center gap-6 text-gray-600">
//             {
//                 NavbarMenu.map((key)=>
//                 {
//                     return(
//                         <li key={key.id}><a href={key.link}>{key.title}</a></li>
//                     )
//                 })
//             }
//         </ul>
//         </div>
//        </nav>
//         </>
//     )
// }
// export default Navbar


// // const Navbar=()=>{
// //     return(
// //         <>
// //         <nav className="navbar bg-blue-300 shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
// //             <div>
// //                 KM-IT-Services
// //             </div>
// //             <div className="space-x-6">
         
// //                 <Link to="/" className="chome">Home</Link>
// //                 <Link to="services" className="cservices">Services</Link>
// //                 <Link to="about" className="cabout">About</Link>
// //                 <Link to="contact" className="ccontact">Contact</Link>
// //             </div>
// //         </nav>
// //         </>
// //     )
// // }

// // export default Navbar