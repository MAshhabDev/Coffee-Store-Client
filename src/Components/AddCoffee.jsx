import React from 'react';
import Swal from 'sweetalert2';

const AddCoffee = () => {

    const handleAdd = (e) => {
        e.preventDefault();
        const form = e.target;

        const formData = new FormData(form);
        const newCoffee = Object.fromEntries(formData.entries());
        console.log(newCoffee);

        // Send data tot the server 
        fetch('http://localhost:5000/coffees',
            {
                method: "POST",
                headers: {
                    'content-type': 'application/json'
                },
                body: JSON.stringify(newCoffee)
            }
        )
            .then(res => res.json())
            .then(data => {


                if (data.insertedId) {
                    Swal.fire({
                        title: "Successfully Added!",
                        icon: "success",
                        draggable: true
                    });

                }
            }
            )
    }
    return (
        <div className='p-24'>

            <div className='p-12 text-center space-y-6'>
                <h1 className="text-6xl">Add Coffee</h1>
                <p>
                    It is a long established fact that a reader will be distraceted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here.
                </p>
            </div>

            <form onSubmit={handleAdd}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

                        <label className="label">Name</label>
                        <input type="text" name='name' className="input w-full" placeholder="My awesome page" />

                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

                        <label className="label">Chef</label>
                        <input type="text" name='chef' className="input w-full" placeholder="My awesome page" />

                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

                        <label className="label">Supplier</label>
                        <input type="text" name='supplier' className="input w-full" placeholder="My awesome page" />

                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

                        <label className="label">Taste</label>
                        <input type="text" name='taste' className="input w-full" placeholder="My awesome page" />

                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

                        <label className="label">Price</label>
                        <input type="text" name='price' className="input w-full" placeholder="My awesome page" />

                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

                        <label className="label">Details</label>
                        <input type="text" name='details' className="input w-full" placeholder="My awesome page" />

                    </fieldset>



                </div>
                <div>
                    <fieldset className="fieldset my-6 bg-base-200 border-base-300 rounded-box  border p-4">

                        <label className="label">Photo</label>
                        <input type="text" name='photo' className="input w-full" placeholder="My awesome page" />


                    </fieldset>

                    <input className='btn w-full' type="submit" value="Add Coffee" />

                </div>
            </form>
        </div>
    );
};

export default AddCoffee;