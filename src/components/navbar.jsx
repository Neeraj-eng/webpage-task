import { NavLink } from "react-router-dom";
import { FaCartPlus } from "react-icons/fa6";
import { useSelector } from "react-redux";

export default function Navbar() {
    const cart = useSelector((state) => state.cart);
    return (
            <nav className="bg-black h-20 text-white flex justif items-center max-w-6xl mx-auto">
                <div>
                    <h1 className="text-2xl font-semibold">EXCLUSIVE</h1>
                </div>

                <div className="flex text-xl justify-center ml-190 gap-x-11">
                    <NavLink to="/">
                        <h1 className=" text-center ">Home</h1>
                    </NavLink>
                    <NavLink to="/signup">
                        <h1 className=" text-center ">Sign Up</h1>
                    </NavLink>
                <NavLink to="/cart" className="relative">
                    <FaCartPlus className="text-4xl" />
                    {cart.length > 0 && (
                        <span className="absolute -top-2 -right-2 bg-green-600 text-white
                           w-6 h-6 flex items-center justify-center
                           rounded-full">
                            {cart.length}
                        </span>
                    )}

                </NavLink>
                </div>
        </nav>
    )
};