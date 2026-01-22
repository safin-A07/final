import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Table from '../components/Table';
import { useLoaderData } from 'react-router';

const Home = () => {
    const works = useLoaderData();

    const [W, setWorks] = useState(works)
    
    
    return (
        <div>
           <Navbar ></Navbar>
           <Table works={works} w={W} setWorks={setWorks}></Table>
        </div>
    );
};

export default Home;