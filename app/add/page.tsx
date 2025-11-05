'use client'

import { useAddProductMutation } from '@/redux/api/productApi'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { toast } from 'react-toastify'

export default function AddProduct() {

    const [title, setTitle] = useState('')
    const [body, setBody] = useState('')

    const [addProduct] = useAddProductMutation()

    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault() 
        const newProduct = await addProduct({title, body}).unwrap();
        router.push('/')
        toast.success("Product added successfully.")
        console.log("added product", newProduct)
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="max-w-sm mx-auto shadow-2xl rounded-xl p-4 mt-4">
                <div className="mb-5">
                    <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Title</label>
                    <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)} id="text" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="" required />
                </div>
                <div className="mb-5">
                    <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Description</label>
                    <input type="text" value={body} onChange={(e)=>setBody(e.target.value)} id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
                </div> 
                <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
            </form>
        </>
    )
}
