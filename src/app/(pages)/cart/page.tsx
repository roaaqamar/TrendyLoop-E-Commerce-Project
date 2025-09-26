import { Button, Separator } from "@/components";
import { formatPrice } from "@/helpers/currency";
import { apiServices } from "@/services/api";
import { Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import CartProduct from "@/components/products/CartProduct";
import InnerCart from "./InnerCart";

export default async function Cart() {
  async function fetchCart() {
    const response =  await apiServices .getUserCart();
    return response;
  }

  const response = await fetchCart();
  


  return (
    <div className="container mx-auto px-4 py-8">
     <InnerCart  cartData={response}/> 
    </div>
  );
}

