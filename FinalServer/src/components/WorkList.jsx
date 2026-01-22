import React from 'react';

const WorkList = ({ work, onDelete }) => {
    console.log(work)
    const { _id, name, description } = work;

    const handleDelete = (id) => {
        onDelete(id);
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