"use client";

import useFetch from "@/hook/useFetch";
import { authClient } from "@/lib/auth-client";
import React, { useEffect } from "react";

const Page = () => {
  const {
    data: session,
    isPending,
    error,
  } = authClient.useSession();

  const { data, refetch } = useFetch(
    session?.user?.email ? `/order/${session.user.email}` : ""
  );

  useEffect(() => {
    if (session?.user?.email) {
      refetch();
    }
  }, [session?.user?.email]);

  const orders = Array.isArray(data) ? data : [];

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getOrderTotal = (products = []) => {
    return products.reduce((sum, item) => {
      const unitPrice = item.discountPrice ?? item.originalPrice ?? 0;
      return sum + unitPrice * (item.quantity || 1);
    }, 0);
  };

  const getStatusBadgeStyle = (status = "") => {
    const normalized = status.toLowerCase();
    if (normalized === "delivered" || normalized === "paid" || normalized === "completed") {
      return "bg-black text-white border-black";
    }
    if (normalized === "cancelled" || normalized === "failed") {
      return "bg-white text-neutral-500 border-neutral-300 line-through";
    }
    return "bg-white text-black border-neutral-900";
  };

  return (
    <div className="min-h-screen bg-white text-black py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="border-b border-neutral-200 pb-6 mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-1">
              Account
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-black">
              My Orders
            </h1>
          </div>
          {!isPending && (
            <p className="text-sm text-neutral-500">
              {orders.length} {orders.length === 1 ? "order" : "orders"} placed
            </p>
          )}
        </div>

        {/* Error State */}
        {error && (
          <div className="border border-black bg-neutral-50 p-4 mb-6 text-sm text-black">
            Unable to load your session. Please refresh the page.
          </div>
        )}

        {/* Loading State */}
        {isPending && (
          <div className="space-y-6">
            {[1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="border border-neutral-200 rounded-xl p-6 animate-pulse"
              >
                <div className="h-5 w-48 bg-neutral-200 rounded mb-4" />
                <div className="h-24 w-full bg-neutral-100 rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isPending && orders.length === 0 && (
          <div className="border border-neutral-200 rounded-xl py-16 px-6 text-center bg-neutral-50/50">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full border border-neutral-300 flex items-center justify-center bg-white">
              <svg
                className="w-5 h-5 text-neutral-700"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
                />
              </svg>
            </div>
            <h2 className="text-lg font-semibold text-black">No orders yet</h2>
            <p className="text-sm text-neutral-500 mt-1">
              When you place an order, its details and status will appear here.
            </p>
          </div>
        )}

        {/* Orders List */}
        {!isPending && orders.length > 0 && (
          <div className="space-y-8">
            {orders.map((order) => {
              const orderTotal = getOrderTotal(order.productData);

              return (
                <div
                  key={order._id}
                  className="border border-neutral-200 rounded-xl overflow-hidden bg-white shadow-xs"
                >
                  {/* Order Metadata Header */}
                  <div className="bg-neutral-50 border-b border-neutral-200 px-5 py-4 sm:px-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8 text-sm">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">
                          Order ID
                        </p>
                        <p className="font-mono text-xs sm:text-sm font-semibold text-black mt-0.5 break-all">
                          #{order._id}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">
                          Order Date
                        </p>
                        <p className="text-black font-medium mt-0.5">
                          {formatDate(order.createdAt)}
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">
                          Total Amount
                        </p>
                        <p className="text-black font-bold mt-0.5">
                          ${orderTotal.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Status Badges */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border capitalize ${getStatusBadgeStyle(
                          order.orderStatus
                        )}`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        Order: {order.orderStatus || "Pending"}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border capitalize ${getStatusBadgeStyle(
                          order.paymentStatus
                        )}`}
                      >
                        Payment: {order.paymentStatus || "Pending"}
                        {order.paymentMethod ? ` (${order.paymentMethod.toUpperCase()})` : ""}
                      </span>
                    </div>
                  </div>

                  {/* Products List */}
                  <div className="divide-y divide-neutral-200">
                    {order.productData?.map((product, index) => {
                      const unitPrice =
                        product.discountPrice ?? product.originalPrice ?? 0;
                      const lineTotal = unitPrice * (product.quantity || 1);
                      const hasDiscount =
                        product.originalPrice &&
                        product.discountPrice &&
                        product.discountPrice < product.originalPrice;

                      return (
                        <div
                          key={`${product._id || product.productID}-${index}`}
                          className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
                        >
                          {/* Product Image */}
                          <div className="w-24 h-28 shrink-0 rounded-lg overflow-hidden border border-neutral-200 bg-neutral-100">
                            {product.imageUrls?.[0] ? (
                              <img
                                src={product.imageUrls[0]}
                                alt={product.productName}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400">
                                No image
                              </div>
                            )}
                          </div>

                          {/* Product Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                              <div>
                                {product.category && (
                                  <p className="text-[11px] uppercase tracking-wider text-neutral-500 mb-0.5">
                                    {product.category}
                                  </p>
                                )}
                                <h3 className="text-base font-semibold text-black leading-snug">
                                  {product.productName}
                                </h3>
                              </div>

                              {/* Price */}
                              <div className="sm:text-right shrink-0">
                                <p className="text-base font-bold text-black">
                                  ${lineTotal.toFixed(2)}
                                </p>
                                <div className="flex sm:justify-end items-center gap-1.5 text-xs text-neutral-500">
                                  <span>${unitPrice} each</span>
                                  {hasDiscount && (
                                    <span className="line-through text-neutral-400">
                                      ${product.originalPrice}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Selected Options: Size, Color, Quantity */}
                            <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs">
                              {/* Selected Color */}
                              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md border border-neutral-200 bg-neutral-50 text-black">
                                <span className="text-neutral-500">Color:</span>
                                <span
                                  className="w-3.5 h-3.5 rounded-full border border-neutral-400 shrink-0"
                                  style={{
                                    backgroundColor:
                                      product.selectedColor || "#000000",
                                  }}
                                  title={product.selectedColor}
                                />
                                <span className="font-mono font-medium">
                                  {product.selectedColor || "N/A"}
                                </span>
                              </div>

                              {/* Selected Size */}
                              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-neutral-200 bg-neutral-50 text-black">
                                <span className="text-neutral-500">Size:</span>
                                <span className="font-medium capitalize">
                                  {product.selectedSize || "N/A"}
                                </span>
                              </div>

                              {/* Quantity */}
                              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-neutral-200 bg-neutral-50 text-black">
                                <span className="text-neutral-500">Qty:</span>
                                <span className="font-semibold">
                                  {product.quantity || 1}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;