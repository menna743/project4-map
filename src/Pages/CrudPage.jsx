import { useState } from "react"

export default function CrudPage() {
    const [phones, setPhones] = useState([
        { name: 'Iphone x', price: '400', qty: '4' },
        { name: 'Iphone 11', price: '500', qty: '7' },
        { name: 'Iphone 12', price: '700', qty: '9' },
    ]);
    const addNewPhone = () => {
        let newPhone = {
            name: prompt('Enter New Name'),
            price: +prompt('Enter New Price'),
            qty: +prompt('Enter New Qty'),
        }

        let copy = [...phones];
        copy.push(newPhone);
        setPhones(copy);
    }
    const removePhone = (index) => {
        let confirmDelete = confirm('Are u Sure?');
        if (confirmDelete == true) {
            let copy = [...phones];
            copy.splice(index, 1);
            setPhones(copy);

        }
    }
    const editPhone = (index) => {
        let newPhone = {
            name: prompt('Enter New Phone Name'),
            price: +prompt('Enter New Phone price'),
            qty: +prompt('Enter New Phone qty'),
        }
        let copy = [...phones];
        copy[index] = newPhone;
        setPhones(copy);
    }
    return (
        <div className='w-full h-full flex justify-center py-4'>
            <div className="container">
            <button onClick={addNewPhone} className="btn btn-primary">Add New Phone</button>
            <table className="table">
                <thead>
                    <tr>
                        <th>-</th>
                        <th>Item Name</th>
                        <th>Item price</th>
                        <th>Item Qty</th>
                        <th>Item Total</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        phones.map((el, index) => {
                            return (
                                <tr>
                                    <td>{index + 1}</td>
                                    <td>{el.name}</td>
                                    <td>{el.price}</td>
                                    <td>{el.qty}</td>
                                    <td>{el.qty * el.price}</td>
                                    <td>
                                        <button className="btn btn-warning m-2" onClick={() => {
                                            editPhone(index)
                                        }}>Edit</button>
                                        <button className="btn btn-error" onClick={() => {
                                            removePhone(index)
                                        }}>Delete</button>

                                    </td>

                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>

        </div></div>
    )
}
