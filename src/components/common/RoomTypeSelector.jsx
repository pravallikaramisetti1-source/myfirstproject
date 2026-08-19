import React, { useEffect } from 'react';
import { getRoomTypes } from '../utils/ApiFunctions';

const RoomTypeSelector = ({ handleRoomInputChange, newRoom }) => {
    const [roomTypes, setRoomTypes] = React.useState([]);
    const [isLoading, setIsLoading] = React.useState(true);
    const [showNewRoomTypeInput, setShowNewRoomTypeInput] = React.useState(false);
    const [newRoomType, setNewRoomType] = React.useState('');

    useEffect(() => {
        setIsLoading(true);
        getRoomTypes()
            .then((data) => {
                if (Array.isArray(data)) setRoomTypes(data);
            })
            .catch(() => {
                setRoomTypes([]);
            })
            .finally(() => setIsLoading(false));
    }, []);

    const handleNewRoomTypeInputChange = (e) => {
        setNewRoomType(e.target.value);
    };

    const handleAddNewRoomType = () => {
        const trimmed = newRoomType.trim();
        if (trimmed !== '') {
            const updated = [...roomTypes, trimmed];
            setRoomTypes(updated);
            // set the newly added type as selected in parent form
            handleRoomInputChange({ target: { name: 'roomType', value: trimmed } });
            setNewRoomType('');
            setShowNewRoomTypeInput(false);
        }
    };

    return (
        <>
            <div>
                <select
                    id="roomType"
                    name="roomType"
                    value={newRoom.roomType}
                    onChange={(e) => {
                        if (e.target.value === 'ADD_NEW') {
                            setShowNewRoomTypeInput(true);
                        } else {
                            handleRoomInputChange(e);
                        }
                    }}
                    className="form-select"
                >
                    {isLoading ? (
                        <option value="">Loading...</option>
                    ) : roomTypes.length === 0 ? (
                        <>
                            <option value="">No room types found</option>
                            <option value="ADD_NEW">Add New</option>
                        </>
                    ) : (
                        <>
                            <option value="">Select a room type</option>
                            <option value="ADD_NEW">Add New</option>
                            {roomTypes.map((type, index) => (
                                <option key={index} value={type}>
                                    {type}
                                </option>
                            ))}
                        </>
                    )}
                </select>

                {showNewRoomTypeInput && (
                    <div className="form-control mt-2 d-flex gap-2">
                        <input
                            className="form-control"
                            type="text"
                            placeholder="Enter new room type"
                            value={newRoomType}
                            onChange={handleNewRoomTypeInputChange}
                        />
                        <button className="btn btn-primary" type="button" onClick={handleAddNewRoomType}>
                            Add
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default RoomTypeSelector;
