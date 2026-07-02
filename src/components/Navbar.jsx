import React from 'react'
import { Link } from 'react-router-dom'
import { IoMoonSharp } from "react-icons/io5";


export default function Navbar() {
  const navItems = [
    { link: "Home", path: "/" },
    { link: "Education", path: "/education" },
    { link: "Projects", path: "/projects" },
    { link: "Contact", path: "/contact" }
  ];

  return (
    <div>
      <div>
        <ul className="flex space-x-12">
          {navItems.map((item, index) => (
            <li key={index}>
              <Link to={item.path} className='block hover:text-purple-500'>
                {item.link}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={() => document.documentElement.classList.toggle('dark')}
          className="cursor-pointer bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-md">
          <IoMoonSharp />
        </button>
      </div>
    </div>
  )
}