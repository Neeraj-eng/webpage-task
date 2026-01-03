import React, { useEffect, useState } from 'react'
import Product from './product'
import Spinner from './spinner';
import axios from 'axios'

function Home() {
    const[loading,setloading] = useState(true);
    const[iteam,setiteam] = useState([]);

    async function finditeam(){
        setloading(true);
        try{
            const data = await axios.get('https://fakestoreapi.com/products');
            // const data = await res.json();
            console.log(data.data);
            setiteam(data.data);
        }catch(error){
            console.log(error);
        }
        setloading(false);
    }

    useEffect(()=>{
        finditeam();
    },[])
    return (
        <div className='mt-10'>
            {
                (loading==false) ? (
                (iteam.length > 0 ) ? (
                    <div className="grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-4 max-w-6xl mx-auto gap-5 min-h-[80vh]">

                        {
                            iteam.map((iteam,idx)=>(
                                <Product key={idx} iteam={iteam}/>
                            ))
                        }
                    </div>
                ) : (
                    <div className='flex justify-center items-center'>
                        <h1>please call a valid api</h1>
                    </div>
                )
             ) : (<div className='flex justify-center mt-25'><Spinner/></div>)
            }
        </div>
    )
}

export default Home
