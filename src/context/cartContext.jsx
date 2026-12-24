"use client"

import { createContext, useState } from "react";

export const CartContext = createContext(null)

export const CartProvider = ({children}) => {

     const [quantityObj, setQuantityObj] = useState([])


    return  <CartContext.Provider value={
        {
            quantityObj , setQuantityObj
        }
    }>{children}</CartContext.Provider>
}