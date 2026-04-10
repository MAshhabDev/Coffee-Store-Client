import React, { useState } from 'react';
import AddCoffee from './AddCoffee';
import { useLoaderData } from 'react-router';
import CoffeCard from './CoffeCard';

const Home = () => {

    const loadCoffees = useLoaderData();
    const [coffees, setCoffees] = useState(loadCoffees);

    return (
        <div className='m-20 '>

            <h1 className='font-bold mx-auto justify-center text-center'>Hot Hot Cold Coffee {loadCoffees.length}</h1>

            <div className='grid md:grid-cols-2 gap-4 my-10'>
                {
                    loadCoffees.map(coffee => <CoffeCard key={coffee._id} coffee={coffee} coffees={coffees} setCoffees={setCoffees} loadCoffees={loadCoffees}></CoffeCard>)
                }
            </div>


        </div>
    );
};

export default Home;