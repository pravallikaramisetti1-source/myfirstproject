import React from "react";
import { addRoom } from "../utils/ApiFunctions";
import RoomTypeSelector from "../common/RoomTypeSelector";


const AddRoom = () => {
    const [newRoom,setNewRoom] = React.useState({
        photo:null,
        roomType:"",
        roomPrice:""
    })
    const[imagePreview,setImagePreview] = React.useState("")
    const[successMessage,setSuccessMessage] = React.useState("")
    const[errorMessage,setErrorMessage] = React.useState("")

    const handleRoomInputChange = (e) => {
        const name = e.target.name
        let value = e.target.value
        if (name === "roomPrice") {
            // keep only digits for price
            const digits = String(value).replace(/[^0-9]/g, "");
            value = digits;
        }
        setNewRoom(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const handleImageChange = (e) => {
        const selectedImage = e.target.files[0];
        setNewRoom({
            ...newRoom,
            photo:selectedImage
        })
        setImagePreview(URL.createObjectURL(selectedImage))

    }

    const handleSubmit=async (e)=>{
        e.preventDefault(); 
        try{
            const success = await addRoom(newRoom.photo,newRoom.roomType,newRoom.roomPrice)
            if (success !== undefined) {
                setSuccessMessage("Room added successfully");
                setNewRoom({
                    photo: null,
                    roomType: "",
                    roomPrice: ""
                });
                setImagePreview("");
                setErrorMessage("");
            } else {
                setErrorMessage("Failed to add room");
            }
        }catch(error){
            setErrorMessage(error.message)
        }
        setTimeout(() => {
            setSuccessMessage("");
            setErrorMessage("");
        }, 3000);
    }



    return (
        <>
        <section className="container">
            <div className="row justify-content-center">
                <div className="col-12 d-flex justify-content-center">
                    <div className="center-box">
                        <h2 className="mb-2">Add New Room</h2>
                        {successMessage && <div className="alert alert-success" role="alert">{successMessage}</div>}
                        {errorMessage && <div className="alert alert-danger" role="alert">{errorMessage}</div>}
                        <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label  htmlFor="roomType" className="form-label">Room Type</label>
                            <div>
                               <RoomTypeSelector handleRoomInputChange={handleRoomInputChange} newRoom={newRoom} />

                            </div>
                        </div> 
                        <div className="mb-3">
                            <label  htmlFor="roomPrice" className="form-label">Room Price</label>
                            <input className="form-control"
                            required
                            id="roomPrice"
                            name="roomPrice"
                            value={newRoom.roomPrice}
                            onChange={handleRoomInputChange}
                            />
                        </div>
                        <div className="mb-3">
                            <label  htmlFor="photo" className="form-label">Room Photo</label>
                            <input 
                            id="photo"
                            name="photo"
                            type="file"
                            className="form-control"
                            onChange={handleImageChange}
                            />
                            {imagePreview && (
                                <img src={imagePreview} alt="Room Preview" className="mb-3" style={{maxWidth:"400px",maxHeight:"400px"}}/>
                            )}
                        </div>
                        <div className="d-grid d-flex mt-2">
                            <button type="submit" className="btn btn-primary ml-5">Save Room</button>
                        </div>

                        </form>
                    </div>
                </div>
            </div>
        </section>
        </>
    );
}

export default AddRoom;