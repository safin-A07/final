import React from 'react';

const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="flex-1">
                    <a className="btn btn-ghost text-xl">daisyUI</a>
                </div>
                <div className="flex-none gap-5">
                    
                       <button className="btn btn-primary">Login</button>
                       <button className="btn btn-primary ml-1">Register</button>
                   
                </div>
            </div>
        </div>
    );
};

export default Navbar;