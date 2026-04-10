import React from 'react';
import { Link, NavLink } from 'react-router'; // NavLink use kora bhalo

const Header = () => {
    // Protiti Link ke <li> tag er bhetore rakha uchit DaisyUI menu-r jonno
    const link = (
        <>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/addCoffee">Add Coffee</NavLink></li>
            <li><NavLink to="/signUp">SignUp</NavLink></li>
            <li><NavLink to="/signIn">SignIn</NavLink></li>
        </>
    );

    return (
        <div className="navbar bg-base-100 shadow-sm px-4 md:px-8">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> 
                        </svg>
                    </div>
                    <ul
                        tabIndex={0} // tabIndex kakhono negative (-1) korben na dropdown-e
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                        {link}
                    </ul>
                </div>
                <Link to="/" className="btn btn-ghost text-xl">Espresso Emporium</Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-2">
                    {link}
                </ul>
            </div>
            <div className="navbar-end">
                <a className="btn bg-[#D2B48C]">User</a>
            </div>
        </div>
    );
};

export default Header;