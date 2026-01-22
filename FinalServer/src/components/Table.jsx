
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
        .then(newWork => {
            console.log('Success:', newWork);
        });
        e.target.reset();
    }

    const handleDelete = (id) => {
        fetch(`http://localhost:3000/todos/${id}`, {
            method: 'DELETE',
        })
        .then(res => res.json())
        .then(() => {
            console.log('Deleted successfully');
        });
    }

    return (
        <div className='flex justify-center'>
            <form onSubmit={handleSubmit} className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
            <legend className="fieldset-legend">TODO</legend>

            <label className="label">Work</label>
            <input name='work' type="text" className="input" placeholder="Work" />

            <label className="label">Work Description</label>
            <input name='description' type="text" className="input" placeholder="Description" />

            <button className="btn btn-neutral mt-4">+</button>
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
                            works.map(work =><WorkList work={work} key={work._id} onDelete={handleDelete}></WorkList>)
                        }

                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Table;