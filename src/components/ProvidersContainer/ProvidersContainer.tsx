"use client";
import CartContextProvider from "@/context/cartContext";
import { WishlistProvider } from "@/context/wishlistContext";

import { store } from "@/redux/store";
import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react"
import { Provider } from "react-redux";


export default function ProvidersContainer({
    children,
}:{
    children: ReactNode;
}) {
  return (
    <SessionProvider>
      <Provider store={store}>
        <CartContextProvider>
         <WishlistProvider>
          {children}
          </WishlistProvider> 
          </CartContextProvider>
      </Provider>
      
    </SessionProvider>
  
  );
}
