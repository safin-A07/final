import React from 'react';

const WorkList = ({ work }) => {
    console.log(work)
    const { _id, name, description } = work;

    const handleDelete = (id) => {
        // console.log(id)
        fetch(`http://localhost:3000/todos/${id}`, {
            method: 'DELETE',
        })
        .then(res => res.json())
        .then(data => {
            console.log(data);
        });
    }
    return (
        
            <tr>
                <th>#</th>
                <td>{name}</td>
                <td>{description}</td>
                <td><button onClick={() => handleDelete(_id)} className="btn btn-error">Delete</button></td>
            </tr>
        
    );
};

export default WorkList;