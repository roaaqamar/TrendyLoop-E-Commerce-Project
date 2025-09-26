export interface Order {
  _id: string;
  user: string;
  cart: {
    _id: string;
    products: OrderProduct[];
    totalPrice: number; // ممكن يكون موجود بس مش دايماً
  };
  shippingAddress: {
    details: string;
    phone: string;
    city: string;
  };
  paymentMethod: string; // لو API رجع paymentMethodType بدلاً من هذا بنغيره بالاسم الجديد
  paymentMethodType?: string; // 👈 أضفناه بناءً على الريسبونس
  totalOrderPrice: number; // 👈 السعر الأساسي اللي لازم نعرضه
  taxPrice?: number;
  shippingPrice?: number;
  isPaid: boolean;
  isDelivered: boolean;
  paidAt?: string;
  deliveredAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderProduct {
  count: number;
  price: number;
  product: {
    _id: string;
    title: string;
    imageCover: string;
    price: number;
  };
}

export interface CreateOrderRequest {
  shippingAddress: {
    details: string;
    phone: string;
    city: string;
  };
  paymentMethod: string;
}

export interface OrdersResponse {
  status: string;
  results: number;
  data: Order[];
}

export interface SingleOrderResponse {
  status: string;
  data: Order;
}




// export interface Order {
//   _id: string;
//   user: string;
//   cart: {
//     _id: string;
//     products: OrderProduct[];
//     totalPrice: number;
    
//   };
//   shippingAddress: {
//     details: string;
//     phone: string;
//     city: string;
//   };
//   paymentMethod: string;
//   isPaid: boolean;
//   isDelivered: boolean;
//   paidAt?: string;
//   deliveredAt?: string;
//   createdAt: string;
//   updatedAt: string;
// }

// export interface OrderProduct {
//   count: number;
//   price: number;
//   product: {
//     _id: string;
//     title: string;
//     imageCover: string;
//     price: number;
//   };
// }

// export interface CreateOrderRequest {
//   shippingAddress: {
//     details: string;
//     phone: string;
//     city: string;
//   };
//   paymentMethod: string;
// }

// export interface OrdersResponse {
//   status: string;
//   results: number;
//   data: Order[];
// }

// export interface SingleOrderResponse {
//   status: string;
//   data: Order;
// }



