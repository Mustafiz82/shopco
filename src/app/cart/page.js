"use client";
import CartCard from "@/components/Cart/CartCard";
import { CartContext } from "@/context/cartContext";
import { newArrivalData } from "@/Data/newArrivals";
import useFetch from "@/hook/useFetch";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import {
  FaArrowRight,
  FaMinus,
  FaPlus,
  FaTicket,
  FaTrash,
} from "react-icons/fa6";
import { IoPricetagOutline } from "react-icons/io5";

const page = () => {


  const {
    data: session,
    isPending, //loading state
    error, //error object
    //refetch the session
  } = authClient.useSession();



  const { data, refetch , loading} = useFetch(`/cart/${session?.user?.email}`)


  const { quantityObj, setQuantityObj } = useContext(CartContext)






  useEffect(() => {


    if (quantityObj.length == 0) {

      setQuantityObj(data.map(item => {
        return {
          id: item._id,
          quantity: item.quantity,
          price: item.discountPrice
        }
      }))
    }

  }, [data])

  console.log(quantityObj)


  useEffect(() => {
    refetch()
  }, [session?.user?.email])



  const countTotal = () => {
    return quantityObj.reduce((acc, cv) => (acc + (cv.price * cv.quantity)), 0)
  }


  return (
    <div className="container px-4 mx-auto py-14">
      <h2 className="text-4xl lg:text-5xl font-anton ">Your Cart</h2>

      <div className="flex flex-col lg:flex-row items-start gap-5 py-5">
        <div className="border w-full lg:w-[60%] p-5 pt-0 rounded-xl border-black/40">

        {
          loading ? <div className="p-10 text-center">Loading..</div> : data?.map((item, index) => (
            <CartCard refetch={refetch} setQuantityObj={setQuantityObj} quantityObj={quantityObj} item={item} index={index} />
          ))
        }
    
        </div>

        <div className="border w-full max-w-full lg:max-w-[40%] p-5 space-y-3 border-black/40 rounded-xl">
          <h2 className="text-xl font-semibold">Order Summary</h2>

          <div className="flex  justify-between">
            <span className="text-black/60">Subtotal </span>
            <span className="text-black font-semibold text-xl">${

              countTotal()
            } </span>
          </div>
          {/* <div className="flex  justify-between">
            <span className="text-black/60 ">Discount (-20%) </span>
            <span className="text-black font-semibold text-xl text-red-500">
              -$113{" "}
            </span>
          </div> */}
          <div className="flex  justify-between">
            <span className="text-black/60">Delivery Fee </span>
            <span className="text-black font-semibold text-xl">$15 </span>
          </div>
          <hr className="text-black/40" />
          <div className="flex  justify-between">
            <span className="text-black">Total </span>
            <span className="text-black font-semibold text-2xl">${countTotal() + 15} </span>
          </div>

          <div className="flex gap-3">
            <div className="flex lg:flex-1  py-3 px-3 md:px-4 text-base md:text-lg items-center gap-2 bg-base-300 rounded-full">
              <IoPricetagOutline className="-rotate-90" />
              <input
                className="focus:outline-0"
                type="text"
                placeholder="Add Promo Code"
              />
            </div>
            <button className="px-5 md:px-8 py-2 bg-black text-white  rounded-full">
              Apply
            </button>
          </div>
          <Link href={"/checkout"} className="px-8 block text-center py-3 w-full bg-black text-white  rounded-full">
            Go To Checkout <FaArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
