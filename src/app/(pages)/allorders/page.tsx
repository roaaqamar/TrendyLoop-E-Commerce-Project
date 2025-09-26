"use client";

import { useState, useEffect } from "react";
import { apiServices } from "@/services/api";
import { Order, OrdersResponse } from "@/interfaces";
import { LoadingSpinner } from "@/components";
import { Button } from "@/components/ui/button";
import { PackageX } from "lucide-react";
import Link from "next/link";

export default function AllOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  async function fetchOrders() {
    setLoading(true);
    try {
      const res: OrdersResponse | Order[] = await apiServices.getAllOrders();
      console.log("Orders Response:", res);

      let ordersData: Order[] = [];

      // لو الـ API رجع Array مباشرة
      if (Array.isArray(res)) {
        ordersData = res;
      }
      // لو رجع شكل Response بالـ status و data
      else if (res && Array.isArray(res.data)) {
        ordersData = res.data;
      }

      setOrders(ordersData);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mx-auto px-4 py-8">
      {orders.length > 0 ? (
        <div className="space-y-8 max-w-full sm:max-w-[80%] mx-auto">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-card shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl p-4 sm:p-6 border text-card-foreground"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b pb-3 mb-4 bg-muted rounded-lg px-3 py-2 gap-2">
                <h2 className="text-base sm:text-lg font-semibold">
                  Order #{order._id.slice(-6)}
                </h2>
                <span className="text-xs sm:text-sm text-muted-foreground">
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>
              </div>

              {/* Status */}
              <div className="flex flex-wrap gap-2 sm:gap-3 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-sm ${
                    order.isPaid
                      ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                      : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                  }`}
                >
                  {order.isPaid ? "Paid" : "Unpaid"}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-sm ${
                    order.isDelivered
                      ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                      : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                  }`}
                >
                  {order.isDelivered ? "Delivered" : "Pending"}
                </span>
              </div>

              {/* Shipping */}
              <div className="mb-4 text-sm bg-muted rounded-xl p-3 space-y-1">
                <p>
                  <b>City:</b> {order.shippingAddress?.city || "N/A"}
                </p>
                <p>
                  <b>Phone:</b> {order.shippingAddress?.phone || "N/A"}
                </p>
                <p>
                  <b>Details:</b> {order.shippingAddress?.details || "N/A"}
                </p>
              </div>

              {/* Products */}
              <div className="mb-4">
                <h3 className="font-semibold mb-2">Products</h3>
                <ul className="space-y-2">
                  {order.cart?.products?.map((item, index) => (
                    <li
                      key={index}
                      className="flex justify-between text-xs sm:text-sm border-b border-dashed border-border pb-1"
                    >
                      <span className="pr-2">
                        {item.product.title} × {item.count}
                      </span>
                      <span className="text-muted-foreground">
                        {item.price} EGP
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Total */}
              <div className="text-right font-bold text-lg sm:text-xl mt-4 border-t pt-3">
                Total: {order.totalOrderPrice ?? 0} EGP
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 sm:py-20 text-center px-4">
          <div className="bg-muted rounded-full p-6 shadow-sm">
            <PackageX className="w-12 h-12 sm:w-16 sm:h-16 text-muted-foreground" />
          </div>
          <h2 className="mt-6 text-xl sm:text-2xl font-semibold">
            You have not placed any orders yet.
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground">
            When you start shopping, you will find all your Orders here.
          </p>
          <Button className="my-3 text-sm sm:text-base">
            <Link href="/products">Choose your favorite products</Link>
          </Button>
        </div>
      )}
    </div>
  );
}



// "use client";

// import { useState, useEffect } from "react";
// import { apiServices } from "@/services/api";
// import { Order } from "@/interfaces";
// import { LoadingSpinner } from "@/components";
// import { Button } from "@/components/ui/button";
// import { PackageX } from "lucide-react";
// import Link from "next/link";

// export default function AllOrdersPage() {
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [loading, setLoading] = useState(false);

//   async function fetchOrders() {
//     setLoading(true);
//     try {
//       const res = await apiServices.getAllOrders();
//       console.log("Orders Response:", res); 
//       const ordersData: Order[] =
//         Array.isArray(res)
//           ? res
//           : Array.isArray((res as any)?.data)
//           ? (res as any).data
//           : [];
//       setOrders(ordersData);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   if (loading) return <LoadingSpinner />;

//   return (
//     <div className="container mx-auto px-4 py-8">
//       {orders.length > 0 ? (
//         <div className="space-y-8 max-w-full sm:max-w-[80%] mx-auto">
//           {orders.map((order) => (
//             <div
//               key={order._id}
//               className="bg-card shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl p-4 sm:p-6 border text-card-foreground"
//             >
//               {/* Header */}
//               <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b pb-3 mb-4 bg-muted rounded-lg px-3 py-2 gap-2">
//                 <h2 className="text-base sm:text-lg font-semibold">
//                   Order #{order._id.slice(-6)}
//                 </h2>
//                 <span className="text-xs sm:text-sm text-muted-foreground">
//                   {new Date(order.createdAt).toLocaleDateString()}
//                 </span>
//               </div>

//               {/* Status */}
//               <div className="flex flex-wrap gap-2 sm:gap-3 mb-4">
//                 <span
//                   className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-sm ${
//                     order.isPaid
//                       ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
//                       : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
//                   }`}
//                 >
//                   {order.isPaid ? "Paid" : "Unpaid"}
//                 </span>
//                 <span
//                   className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-sm ${
//                     order.isDelivered
//                       ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
//                       : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
//                   }`}
//                 >
//                   {order.isDelivered ? "Delivered" : "Pending"}
//                 </span>
//               </div>

//               {/* Shipping */}
//               <div className="mb-4 text-sm bg-muted rounded-xl p-3 space-y-1">
//                 <p>
//                   <b>City:</b> {order.shippingAddress?.city || "N/A"}
//                 </p>
//                 <p>
//                   <b>Phone:</b> {order.shippingAddress?.phone || "N/A"}
//                 </p>
//                 <p>
//                   <b>Details:</b> {order.shippingAddress?.details || "N/A"}
//                 </p>
//               </div>

//               {/* Products */}
//               <div className="mb-4">
//                 <h3 className="font-semibold mb-2">Products</h3>
//                 <ul className="space-y-2">
//                   {order.cart?.products?.map((item, index) => (
//                     <li
//                       key={index}
//                       className="flex justify-between text-xs sm:text-sm border-b border-dashed border-border pb-1"
//                     >
//                       <span className="pr-2">
//                         {item.product.title} × {item.count}
//                       </span>
//                       <span className="text-muted-foreground">
//                         {item.price} EGP
//                       </span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               {/* Total */}
//               <div className="text-right font-bold text-lg sm:text-xl mt-4 border-t pt-3">
//                 Total: {order.totalOrderPrice ?? 0} EGP
//               </div>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <div className="flex flex-col items-center justify-center py-16 sm:py-20 text-center px-4">
//           <div className="bg-muted rounded-full p-6 shadow-sm">
//             <PackageX className="w-12 h-12 sm:w-16 sm:h-16 text-muted-foreground" />
//           </div>
//           <h2 className="mt-6 text-xl sm:text-2xl font-semibold">
//             You have not placed any orders yet.
//           </h2>
//           <p className="mt-2 text-sm sm:text-base text-muted-foreground">
//             When you start shopping, you will find all your Orders here.
//           </p>
//           <Button className="my-3 text-sm sm:text-base">
//             <Link href="/products">Choose your favorite products</Link>
//           </Button>
//         </div>
//       )}
//     </div>
//   );
// }





