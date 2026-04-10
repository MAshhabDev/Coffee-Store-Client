import { Link } from 'react-router';
import Swal from 'sweetalert2';

const CoffeCard = ({ coffee, coffees, setCoffees }) => {


    const handleDelete = (_id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                // URL-e slash (/) add kora hoyeche
                fetch(`http://localhost:5000/coffees/${_id}`, {
                    method: "DELETE",
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your coffee has been deleted.",
                                icon: "success"
                            });

                            const remaining = coffees.filter(cof => cof._id !== _id);
                            setCoffees(remaining);

                            // TODO: Ekhane state update korun jeno UI theke item-ti chole jay
                        }
                    })
                    .catch(error => {
                        console.error("Error deleting:", error);
                        Swal.fire("Error", "Something went wrong!", "error");
                    });
            }
        });
    };


    const { _id, name, quantity, photo, details, taste, supplier } = coffee;
    return (
        <div>
            <div className="card card-side bg-base-100 shadow-sm">
                <figure>
                    <img
                        src={photo}
                        alt="Movie" />
                </figure>
                <div className=" flex w-full pr-4 justify-between">
                    <div >
                        <h2 className="card-title">Name: {name}</h2>
                        <p>{taste}</p>
                        <p>
                            {supplier}
                        </p>
                    </div>
                    <div className="card-actions justify-end ">
                        <div className="btn-group grid space-y-4">
                            <button className="btn btn-primary">View</button>

                            <Link to={`/updateCoffee/${_id}`}><button className="btn btn-secondary">Edit</button>
                            </Link>
                            <button onClick={() => handleDelete(_id)} className="btn btn-active">X</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoffeCard;