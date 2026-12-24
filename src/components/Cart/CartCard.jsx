import { newArrivalData } from '@/Data/newArrivals';
import axiosPublic from '@/service/axios';
import React, { useState } from 'react';
import { CgLayoutGrid } from 'react-icons/cg';
import { FaMinus, FaPlus, FaTrash } from 'react-icons/fa6';
import Swal from 'sweetalert2';

const CartCard = ({ item, index, quantityObj, setQuantityObj , refetch }) => {


    const handleDelete = () => {
       
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed)

                axiosPublic.delete(`/cart/${item?.cartID}`)
                    .then(res => {
                        refetch()
                        Swal.fire({
                            title: "Deleted!",
                            text: "Your file has been deleted.",
                            icon: "success"
                        })
                    }
                    )
                    .catch(err => console.log(err))


        });
    }



    const handleIncreaseQuantity = () => {

        const selectedCard = quantityObj.find(card => card.id == item._id)
        selectedCard.quantity = selectedCard.quantity + 1
        const NotSelectedCard = quantityObj.filter(card => card.id !== item._id)
        setQuantityObj([selectedCard, ...NotSelectedCard])

    }
    const handleDecreaseQuantity = () => {

        const selectedCard = quantityObj.find(card => card.id == item._id)
        selectedCard.quantity = selectedCard.quantity > 1 ? selectedCard.quantity - 1 : selectedCard.quantity
        const NotSelectedCard = quantityObj.filter(card => card.id !== item._id)
        setQuantityObj([selectedCard, ...NotSelectedCard])

    }

    console.log(quantityObj)





    return (
        <div>
            <div
                className={`flex mt-5 ${newArrivalData.length - 1 != index && "border-b pb-5"} border-black/40  relative gap-4`}
            >
                <img className="w-24 h-auto" src={item.imageUrls[0]} alt="" />

                <div className="flex w-full items-end justify-between">
                    <div className="w-full">
                        <h2 className="text-lg md:text-2xl font-semibold">
                            {item?.productName}
                        </h2>
                        <p>
                            Size : <span className="text-black/70">{item.size}</span>
                        </p>
                        <p className="flex gap-2">
                            Color : <span style={{ backgroundColor: item?.color }} className="text-black/70 w-8 h-8 rounded-full block"></span>
                        </p>

                        <div className="flex justify-between">
                            <h3 className="text-2xl font-semibold">${item.discountPrice * (quantityObj.find(card => card.id == item?._id)?.quantity)}</h3>

                            <div className="w-[150px] px-5 py-2 flex justify-between items-center rounded-full bg-base-300">
                                <FaMinus onClick={() => handleDecreaseQuantity()} />
                                <span>{quantityObj.find(card => card.id == item?._id)?.quantity}</span>
                                <FaPlus onClick={() => handleIncreaseQuantity()} />
                            </div>
                        </div>
                    </div>
                </div>

                <FaTrash onClick={handleDelete} className="absolute right-0 top-0 text-red-500" />
            </div>
        </div>
    );
};

export default CartCard;