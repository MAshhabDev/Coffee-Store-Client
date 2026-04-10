import React from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdateCoffee = () => {
    const coffee = useLoaderData();
    const { _id, name, chef, photo, details, taste, supplier, category } = coffee;

    const handleUpdate = (e) => {
        e.preventDefault();
        const form = e.target;

        const formData = new FormData(form);
        const updatedCoffee = Object.fromEntries(formData.entries());
        console.log(updatedCoffee);

        // Send data to the server using PUT method
        fetch(`http://localhost:5000/coffees/${_id}`, {
            method: "PUT", // Update এর জন্য PUT ব্যবহার করা ভালো
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedCoffee)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.modifiedCount > 0) { // Update হলে modifiedCount আসে
                    Swal.fire({
                        title: "Updated Successfully!",
                        text: "Coffee details have been modified.",
                        icon: "success"
                    });
                }
            })
            .catch(error => console.error("Error:", error));
    };

    return (
        <div className='p-24'>
            <div className='p-12 text-center space-y-6'>
                <h1 className="text-6xl font-bold">Update Coffee: {name}</h1>
                <p>Modify the details of your coffee blend below.</p>
            </div>

            <form onSubmit={handleUpdate}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Name</label>
                        <input type="text" name='name' defaultValue={name} className="input w-full" placeholder="Coffee Name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Chef</label>
                        <input type="text" name='chef' defaultValue={chef} className="input w-full" placeholder="Chef Name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Supplier</label>
                        <input type="text" name='supplier' defaultValue={supplier} className="input w-full" placeholder="Supplier" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Taste</label>
                        <input type="text" name='taste' defaultValue={taste} className="input w-full" placeholder="Taste" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Category</label>
                        <input type="text" name='category' defaultValue={category} className="input w-full" placeholder="Category" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Details</label>
                        <input type="text" name='details' defaultValue={details} className="input w-full" placeholder="Details" />
                    </fieldset>
                </div>

                <div>
                    <fieldset className="fieldset my-6 bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Photo URL</label>
                        <input type="text" name='photo' defaultValue={photo} className="input w-full" placeholder="Photo URL" />
                    </fieldset>

                    <input className='btn btn-block bg-[#D2B48C] border-2 border-[#331A15]' type="submit" value="Update Coffee Details" />
                </div>
            </form>
        </div>
    );
};

export default UpdateCoffee;