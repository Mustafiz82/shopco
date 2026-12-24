"use client"
import useFetch from '@/hook/useFetch';
import axiosPublic from '@/service/axios';
import Link from 'next/link';
import React from 'react';
import Swal from 'sweetalert2';

const page = () => {

  const { data: productsData, loading, error , refetch} = useFetch("/product")


  const handleDeleteProduct = (id) => {

    console.log(id)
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

        axiosPublic.delete(`/product/${id}`)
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
  };

  return (
    <div>
      <div className=" h-screen overflow-x-auto">


        {
          loading ? <div className='h-[300px] flex justify-center items-center'>
            <p>Loading ...</p>
          </div> : <table className="table table-pin-rows">
            {/* head */}
            <thead>
              <tr className='bg-zinc-500 text-white'>
                <th>Sn</th>
                <th>Name</th>
                <th>Original Price</th>
                <th>Sell Price</th>
                <th>Rating</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>


              {
                productsData.map((item, index) => <tr className="hover:bg-base-300">
                  <th>{index + 1}</th>
                  <td className='flex gap-2'>
                    <img src={item?.imageUrls?.[0]} className='h-10 w-10' alt="" />
                    <h2>{item.name}</h2>
                  </td>
                  <td>{item.originalPrice || item.price}</td>
                  <td>{item.discountPrice}</td>
                  <td>{item.rating}</td>
                  <td className='flex gap-2'>
                    <Link href={`/admin/products/edit/${item?._id}`} className='btn btn-neutral'>Edit</Link>
                    <button onClick={() => handleDeleteProduct(item._id)} className='btn bg-red-500 text-white'>Delete</button>
                  </td>
                </tr>)
              }






            </tbody>
          </table>
        }

      </div>
    </div>
  );
};

export default page;