"use client";
import { GetUserCartResponse } from '@/interfaces'
import { Button, Separator } from "@/components";
import { formatPrice } from "@/helpers/currency";
import Link from "next/link";
import CartProduct from "@/components/products/CartProduct";
import { Loader2, Trash2 } from "lucide-react";
import React, { useContext, useEffect, useState } from 'react'
import { apiServices } from "@/services/api";
import toast from "react-hot-toast";
import { cartContext } from '@/context/cartContext';


interface InnerCartProps{
    cartData: GetUserCartResponse;
}

export default function InnerCart({cartData} : InnerCartProps) {
    const [innerCartData, setInnerCartData] = useState<GetUserCartResponse>(cartData);
   const [isClearingCart, setIsClearingCart] = useState(false);
   const {setCartCount} = useContext(cartContext);
   const [checkoutLoading, setCheckoutLoading] = useState(false);

   useEffect(() =>{
    setCartCount!(innerCartData.numOfCartItems);


   }, [innerCartData]);

   async function updateCart() {
            const newCartData = await apiServices.getUserCart();
            setInnerCartData(newCartData);
    
   }



     async function handlRemoveCartItem(
        productId: string, 
        setIsRemovingProduct: (value: boolean) => void
    ){
            setIsRemovingProduct(true);
            const response = await apiServices.removeCartProduct(productId);
            console.log(response);
            toast.success("Product removed successfully",{
                position: "bottom-right",
            });
            setIsRemovingProduct(false);
            updateCart();
    
        }

        async function handlClearCart(){
            setIsClearingCart(true);
            const response = await apiServices.clearCart();
             setIsClearingCart(false);
             updateCart();
           
           
        }

        async function handlupdateProductCartCount(
            productId: string,
             count: number
            ){
                const response = await apiServices.updateCartPtoductCount(productId, count);
                console.log(response);
                updateCart();


        }

        async function handlCheckOut(){
          setCheckoutLoading(true);
          const response = await apiServices.checkout(cartData.cartId);
          
          setCheckoutLoading(false);
          location.href = response.session.url;
        }
    



  return (
   <>
   {/* Header */}
         <div className="mb-8">
           <h1 className="text-3xl font-bold mb-4">Shopping Cart</h1>
           { innerCartData.numOfCartItems > 0 && (
            <p className="text-muted-foreground">
             {innerCartData.numOfCartItems} item
             {innerCartData.numOfCartItems !== 1 ? "s" : ""} in your cart
           </p>
        )}
         </div>
   
         {innerCartData.numOfCartItems > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Cart Items */}
           <div className="lg:col-span-2">
             <div className="space-y-4">
               {/* {innerCartData.data.products.map((item) => (
                   <CartProduct handlRemoveCartItem={handlRemoveCartItem} item={item} 
                   handlupdateProductCartCount={handlupdateProductCartCount}/>
                 
               ))} */}
               {innerCartData.data.products.map((item) => (
  <CartProduct
    key={item.product._id}  
    handlRemoveCartItem={handlRemoveCartItem}
    item={item}
    handlupdateProductCartCount={handlupdateProductCartCount}
  />
))}
             </div>
   
             {/* Clear Cart */}
             <div className="mt-6">
               <Button disabled={isClearingCart}
                onClick={handlClearCart} 
                variant="outline">
              { isClearingCart ? (<Loader2 className="animate-spin mr-2"/>
               ): ( <Trash2 className="h-4 w-4 mr-2" />

               )}
                 Clear Cart
               </Button>
             </div>
           </div>
   
           {/* Order Summary */}
           <div className="lg:col-span-1">
             <div className="border rounded-lg p-6 sticky top-20">
               <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
   
               <div className="space-y-2 mb-4">
                 <div className="flex justify-between">
                   <span>Subtotal ({innerCartData.numOfCartItems} items)</span>
                   <span>{formatPrice(innerCartData.data.totalCartPrice)}</span>
                 </div>
                 <div className="flex justify-between">
                   <span>Shipping</span>
                   <span className="text-green-600">Free</span>
                 </div>
               </div>
   
               <Separator className="my-4" />
   
               <div className="flex justify-between font-semibold text-lg mb-6">
                 <span>Total</span>
                 <span>{formatPrice(innerCartData.data.totalCartPrice)}</span>
               </div>
   
               <Button 
               disabled={checkoutLoading}
               onClick={handlCheckOut}className="w-full" size="lg">

               { checkoutLoading && <Loader2 className="animate-spin"/>}
                 Proceed to Checkout
               </Button>
   
               <Button variant="outline" className="w-full mt-2" asChild>
                 <Link href="/products">Continue Shopping</Link>
               </Button>
             </div>
           </div>
         </div>
         ) : (
            <div className="text-center">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">
                    No Products in your Cart
                    </h2>
                    <Button variant="outline" className="w-fit mt-2" asChild>
                 <Link href="/products">Add Products to your Cart</Link>
               </Button>
            </div>
         )
         
        }
   </>
  )
}
