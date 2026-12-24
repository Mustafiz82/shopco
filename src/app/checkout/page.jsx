"use client";
import { CartContext } from "@/context/cartContext";
import { newArrivalData } from "@/Data/newArrivals";
import useFetch from "@/hook/useFetch";
import { authClient } from "@/lib/auth-client";
import axiosPublic from "@/service/axios";
import React, { useContext, useEffect } from "react";

const page = () => {

  const {
    data: session,
    isPending, //loading state
    error, //error object
    //refetch the session
  } = authClient.useSession();

  const { data, refetch } = useFetch(`/cart/${session?.user?.email}`)


  const { quantityObj, setQuantityObj } = useContext(CartContext)

  useEffect(() => {
    refetch()
  }, [session?.user?.email])

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const phone = e.target.phone.value;
    const state = e.target.state.value;
    const address = e.target.address.value;
    const paymentMethod = e.target.paymentMethod.value;
    const products = data.map(item => ({
      productID: item?._id,
      quantity: item?.quantity,
      email: item?.email,
      color: item?.color,
      size: item?.size
    }))



    const payload = {
      userName: name,
      userEmail: email,
      userPhone: phone,
      userState: state,
      userAddress: address,

      productData : products , 
      loggedInEmail : session?.user?.email , 

      paymentMethod : paymentMethod , 
      orderStatus : "pending",
      paymentStatus : "pending"
    }



    axiosPublic.post("/order" , payload)
    .then(res => console.log(res.data))
    .catch(err => console.log(error))


    console.log(payload)


  };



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

  const countTotal = () => {
    return quantityObj.reduce((acc, cv) => (acc + (cv.price * cv.quantity)), 0)
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-4xl lg:text-5xl font-anton ">Checkout</h2>

      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-5">
        <div className="flex-2">
          <fieldset className="fieldset mt-5">
            <legend className="fieldset-legend text-base">
              Enter Your Full Name
            </legend>
            <input
              type="text"
              name="name"
              className="input w-full input-lg"
              placeholder="Jhon Doe"
            />
          </fieldset>
          <fieldset className="fieldset mt-5">
            <legend className="fieldset-legend text-base">
              Enter Your Email
            </legend>
            <input
              type="text"
              name="email"
              className="input w-full input-lg"
              placeholder="email@example.com"
            />
          </fieldset>
          <fieldset className="fieldset mt-5">
            <legend className="fieldset-legend text-base">
              Enter Your Phone
            </legend>
            <input
              type="text"
              name="phone"
              className="input w-full input-lg"
              placeholder="+88017*******"
            />
          </fieldset>
          <fieldset className="fieldset mt-5">
            <legend className="fieldset-legend text-base">
              Enter Your State
            </legend>
            <input
              type="text"
              name="state"
              className="input w-full input-lg"
              placeholder="new York "
            />
          </fieldset>
          <fieldset className="fieldset mt-5">
            <legend className="fieldset-legend text-base">
              Address
            </legend>
            <input
              type="text"
              name="address"
              className="input w-full input-lg"
              placeholder="24/2 panthpath signal "
            />
          </fieldset>
        </div>

        <div className="flex-1 space-y-2 mt-14">
          {data?.map((item, idx) => (
            <div className="flex items-center gap-3 lg:gap-5" key={idx}>
              <img className="w-16 h-16 object-cover" src={item?.imageUrls?.[0]} alt="" />

              <div className="flex-1">
                <h3 className="text-lg font-semibold">{item?.productName}</h3>
                <p>quantity : {quantityObj.find(card => card.id == item?._id)?.quantity}</p>
              </div>

              <h3>${item.discountPrice * (quantityObj.find(card => card.id == item?._id)?.quantity)}</h3>
            </div>
          ))}

          <hr className="mt-5" />

          <div className="flex  justify-between mt-3 text-lg">
            <h3 className="font-semibold text-base">SubTotal : </h3>
            <p>${countTotal()}</p>
          </div>
          {/* <div className="flex  justify-between mt-3 text-lg">
            <h3 className="font-semibold text-base">Discount : </h3>
            <p>- $20</p>
          </div> */}
          <div className="flex  justify-between mt-3 text-lg">
            <h3 className="font-semibold text-base">Delivery Charge : </h3>
            <p>+ $15</p>
          </div>

          <hr className="mt-5" />

          <div className="flex items-center justify-between mt-5 text-lg">
            <h3 className="font-semibold">Total : </h3>
            <p>{countTotal() + 15}</p>
          </div>

          <div className="mt-5">
            <h2 className="text-xl font-semibold"> Select Payment Method</h2>

            <div className="flex gap-2 items-center mt-4">
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                id="cod"
                className="radio"
                defaultChecked
              />
              <label htmlFor="cod">Cash On Delivery</label>
            </div>
            <div className="flex gap-2 items-center mt-4">
              <input
                type="radio"
                name="paymentMethod"
                value={"ssl"}
                id="ssl"
                className="radio"
                defaultChecked
              />
              <label htmlFor="ssl">Pay With SSL Commersz</label>
            </div>
            <div className="flex gap-2 items-center mt-4">
              <input
                type="radio"
                name="paymentMethod"
                value={"stripe"}
                id="stripe"
                className="radio"
                defaultChecked
              />
              <label htmlFor="stripe">Pay With Stripe</label>
            </div>

            <button className="btn w-full lg:w-auto btn-neutral mt-5">Confirm Order</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default page;
