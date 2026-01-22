import React from 'react';
import { createBrowserRouter } from "react-router";
import Home from '../Pages/Home';
import Login from '../Pages/Login';
import Register from '../Pages/Register';

export const router = createBrowserRouter([
    {
        path: "/",
        loader: () => fetch('http://localhost:3000/todos'),
        Component: Home,
        
    },
    {
        path: '/login',
        Component: Login
    },
    {
        path:'/register',
        Component:Register
    }

]);
