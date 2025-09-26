
import { Product } from "@/interfaces";
import { apiServices } from "@/services/api";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

 export const getAllProducts = createAsyncThunk("products/getAllProducts", async () =>{
    const{ data } = await apiServices.getAllProducts()
    return data
})

const initialState: { products: Product[]} ={
    products: []
}


const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers:{},
    extraReducers: (builder) => {
        builder.addCase(getAllProducts.pending, () =>{
            console.log("pending");
        })
        builder.addCase(getAllProducts.rejected, () =>{
            console.log("rejected");
        })
        builder.addCase(getAllProducts.fulfilled, (state, action) =>{
            console.log("fulfilled");
            state.products = action.payload;
        })
    }
})

export const productsReducer = productsSlice.reducer;