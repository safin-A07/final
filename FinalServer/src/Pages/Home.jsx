import React from 'react';
import Navbar from '../components/Navbar';
import Table from '../components/Table';
import { useLoaderData } from 'react-router';

const Home = () => {
    const works = useLoaderData();
    
    
    return (
        <div>
           <Navbar ></Navbar>
           <Table works={works}></Table>
        </div>
    );
};

export default Home;