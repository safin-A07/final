import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='flex justify-center'>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="flex-1">
                    <a className="btn btn-ghost text-xl">TODO</a>
                </div>
                <div className="flex-none gap-5">
                        <button className=" ml-2">Dashboard</button>
                       <NavLink to='/login'  className="btn btn-primary ml-2">Login</NavLink>
                       <NavLink to='/register' className="btn btn-primary ml-1">Register</NavLink>
                   
                </div>
            </div>
        </div>
    );
};

export default Navbar;