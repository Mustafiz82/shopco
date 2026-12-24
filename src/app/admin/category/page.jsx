"use client";

import useFetch from "@/hook/useFetch";
import axiosPublic from "@/service/axios";
import { useState } from "react";
import { FiPlus, FiTrash2, FiX } from "react-icons/fi";
import Swal from "sweetalert2";



export default function AdminCategoryPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: categories, refetch, loading } = useFetch("/category")

  // Modal form states
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setName("");
    setImageUrl("");
  };

  const handleAddCategory = (e) => {
    e.preventDefault();

    const inputData = {
      name: name.trim(),
      imageUrl: imageUrl.trim(),
    };

    // Console log all the given inputs
    console.log("Add Category Input:", inputData);

    axiosPublic.post("/category", inputData)
      .then(res => {
        console.log(res.data)
        refetch()
      })
      .catch(err => console.log(err))

    handleCloseModal();
  };

  const handleDeleteCategory = (id) => {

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

        axiosPublic.delete(`/category/${id}`)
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
    <div className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 flex flex-col gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">
              Categories
            </h1>
            <p className="mt-1 text-sm text-neutral-500">
              Manage your store categories ({categories.length} total)
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenModal}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
          >
            <FiPlus className="h-4 w-4" />
            Add Category
          </button>
        </div>

        {/* Category Grid */}
        {categories.length === 0 && !loading ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-neutral-50 py-20 text-center">
            <p className="text-base font-medium text-black">
              No categories found
            </p>
            <p className="mt-1 text-sm text-neutral-500">
              Click the button above to create your first category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

            {
              loading ? Array.from({ length: 6 }).map(item => <div className="w-full aspect-[4/3] skeleton"></div>) : categories.map((category) => (
                <div
                  key={category.id}
                  className="group relative overflow-hidden rounded-xl border border-neutral-200 bg-white transition hover:border-black"
                >
                  {/* Top-Right Delete Icon */}
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(category._id)}
                    aria-label={`Delete ${category.name}`}
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/95 text-black shadow-sm transition hover:border-black hover:bg-black hover:text-white"
                  >
                    <FiTrash2 className="h-4 w-4" />
                  </button>

                  {/* Category Image */}
                  <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                    <img
                      src={category.imageUrl}
                      alt={category.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Category Name */}
                  <div className="p-4">
                    <h2 className="truncate text-base font-semibold text-black">
                      {category.name}
                    </h2>
                  </div>
                </div>
              ))
            }
            { }
          </div>
        )}
      </div>

      {/* Add Category Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="mb-5 flex items-center justify-between border-b border-neutral-100 pb-4">
              <h2 className="text-lg font-semibold text-black">
                Add New Category
              </h2>
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-neutral-500 transition hover:bg-neutral-100 hover:text-black"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleAddCategory} className="space-y-4">
              <div>
                <label
                  htmlFor="category-name"
                  className="mb-1.5 block text-sm font-medium text-black"
                >
                  Category Name
                </label>
                <input
                  id="category-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Electronics"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder-neutral-400 transition focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>

              <div>
                <label
                  htmlFor="category-image-url"
                  className="mb-1.5 block text-sm font-medium text-black"
                >
                  Image URL
                </label>
                <input
                  id="category-image-url"
                  type="url"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder-neutral-400 transition focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-black transition hover:bg-neutral-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
                >
                  Add Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}