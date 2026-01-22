import React from 'react';
import WorkList from './Worklist';

const Table = ({works}) => {
    // console.log(works)

    const handleSubmit = e =>{
        e.preventDefault();
        const name = e.target.work.value;
        const description = e.target.description.value;
        const data = {name, description};
        // console.log(name,description);
        fetch('http://localhost:3000/todos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data )
        })
        .then(res => res.json())
        .then(data => {
            console.log(data);
        });
        e.target.reset();
    }

    return (
        <div className='flex justify-center'>
            <form onSubmit={handleSubmit} className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
            <legend className="fieldset-legend">TODO</legend>

            <label className="label">Work</label>
            <input name='work' type="text" className="input" placeholder="Email" />

            <label className="label">Work Description</label>
            <input name='description' type="text" className="input" placeholder="Password" />

            <button className="btn btn-neutral mt-4">Submit</button>
        </form>

         <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            works.map(work =><WorkList work={work} key={work._id}></WorkList>)
                        }

                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Table;