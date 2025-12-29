import { Link } from "react-router-dom"
import AddtoCart from "./AddtoCart"

const Header = () => {
    
  return (
    <div className="flex h-15 w-full bg-gray-700 items-center justify-between p-5   ">
        <div>
            <Link to='/' className="text-3xl">MyShop</Link>
        </div>
        <div className="p-5 gap-x-15 flex">
            <Link to='/' className="text-xl">
            Home
            </Link>
           
            <AddtoCart/>
        </div>
    </div>
  )
}

export default Header