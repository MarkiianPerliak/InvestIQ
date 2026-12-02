import { collection, addDoc, getDoc, getDocs } from "firebase/firestore"; 
import type { newTransaction, transaction } from "./transactions/transaction.types";
import { database } from "../firebase/firebase";

// const docRef = await addDoc(collection(db, "cities"), {
//   name: "Tokyo",
//   country: "Japan"
// });

export async function addTransaction(id:string, data:newTransaction):Promise<transaction> {
    const docRef = await addDoc(collection(database, "users", id, "transactions"), {
        ...data,
    });
    return {
        id: docRef.id,
        ...data
    }
}

export async function getTransaction({id}:{id:string}):Promise<transaction[]> {
    const docRef = await getDocs(collection<newTransaction>(database, "users", id, "transactions"))
    const transactions = docRef.docs.map(transc => {
        return {...transc.data(), id: transc.id}
    })
    return docRef.docs.map((doc): transaction => ({
        ...doc.data(),
        id: doc.id,
    }));
}