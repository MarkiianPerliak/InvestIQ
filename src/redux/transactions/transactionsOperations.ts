import { createAsyncThunk } from "@reduxjs/toolkit";
import type { newTransaction, transaction } from "../../features/transactions/transaction.types";
import { addTransaction, getTransaction } from "../../features/transactionServices";

export const createTransaction = createAsyncThunk<transaction, {id:string, data:newTransaction}, {rejectValue:string}>("transactions/add", 
    async ({id, data}, {rejectWithValue}) => {
        try {
            const result = await addTransaction(id, data)
            console.log(result)
            return result
        } catch (error) {
            return rejectWithValue("Transactions did not go thru")
        }
    }
)

export const getTransactions = createAsyncThunk<transaction[], {id:string}, {rejectValue:string}>("transactions/get", 
    async (id, {rejectWithValue}) => {
        try {
            const result = await getTransaction(id)
            console.log(result)
            return result
        } catch (error) {
            return rejectWithValue("Transactions did not go thru")
        }
    }
)