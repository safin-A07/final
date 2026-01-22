import React from 'react';

const WorkList = ({ work }) => {
    console.log(work)
    const { name, description } = work;
    return (
        
            <tr>
                <th>#</th>
                <td>{name}</td>
                <td>{description}</td>
            </tr>
        
    );
};

export default WorkList;