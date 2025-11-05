'use client'

import { useGetProductQuery } from "@/redux/api/productApi";

export default function Home() {
  const { data } = useGetProductQuery()
  return (
    <>
      <div className="grid grid-cols-4 gap-2">
        {data?.map((data, i) => (
          <div key={i}>
            <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <a href="#">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{data?.title}</h5>
              </a>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">{data?.body}</p>
            </div>
          </div>
        ))}
      </div>

    </>
  );
}
