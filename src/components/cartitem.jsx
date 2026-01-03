import React from 'react'
import { useDispatch } from 'react-redux'
import { remove } from '../store/cartSlice'
import { MdDeleteForever } from "react-icons/md"

function Cartitem({ iteam }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-4 flex gap-4">
      
      <img
        src={iteam.image}
        alt={iteam.title}
        className="h-32 w-32 object-contain rounded-lg"
      />

      <div className="flex flex-col justify-between flex-1">
        <div>
          <p className="font-semibold text-lg text-gray-800 line-clamp-2">
            {iteam.title}
          </p>

          <p className="text-sm text-gray-500">{iteam.category}</p>
        </div>

        <div className="flex items-center justify-between mt-3">
          <p className="text-xl font-bold text-green-600">
            ${iteam.price}
          </p>

          <button
            onClick={() => dispatch(remove(iteam.id))}
            className="text-red-500 hover:text-red-700 transition"
          >
            <MdDeleteForever className="text-3xl" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cartitem
