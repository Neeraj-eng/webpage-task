import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux';
import { add, remove } from '../store/cartSlice'
import toast from 'react-hot-toast';

export default function Product({ id, iteam }) {
    const cart = useSelector((state) => state.cart);

    const dispatch = useDispatch();
    return (
        <div className="shadow-2xl shadow- hover:scale-110 transation duration-300 ease-in rounded-xl flex flex-col justify-center items-center p-4 mt-10 ml-5">
            <div>
                <h1 className='text-gray-700 text-lg truncate w-40 font-bold mt-1'>{iteam.title}</h1>
            </div>
            <div>
                <p className='w-40 text-gray-500 font-normal text-[13px] text-left'>{iteam.description.split(" ").slice(0, 10).join(" ") + ". . ."}</p>
            </div>
            <div className='h-[180px]'>
                <img className="h-full w-full"
                    src={iteam.image} />
            </div>
            
            <div className='flex gap-12 justify-between mt-2 items-center'>
                <p className="text-green-600 text-xl font-semibold">${iteam.price}</p>
                {
                    cart.some((it) => it.id == iteam.id) ?
                        (<button  
                            onClick={() => {
                            toast.error('Remove item')
                            return dispatch(remove(iteam.id))
                        }}  className='border-2  text-gray-700 text-[12px] p-1 px-2 uppercase rounded-full  font-semibold p-1 hover:bg-black hover:text-white hover:scale-110 transaction duration-300'>remove item</button>) :
                        (<button onClick={() => {
                            toast.success('Add to Cart')
                            return dispatch(add(iteam))
                        }
                        } className='border-2  text-gray-700 text-[12px] p-1 px-2 uppercase rounded-full  font-semibold p-1 hover:bg-black hover:text-white hover:scale-110 transaction duration-300'> add to cart</button>)
                }
            </div>
        </div>
    );
}