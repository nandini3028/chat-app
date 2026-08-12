import React from 'react'
import {BiSearchAlt2} from "react-icons/bi" ;         
import OtherUsers from './OtherUsers';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from "axios";

const Sidebar = () => {

const navigate=useNavigate();

    const logoutHandler = async (e)=>{
        try{
  const res= await axios.get("http://localhost:8080/api/v1/user/logout");
 navigate("/login");
  toast.success(res.data.message);
  
        }
        catch(error){
            console.log(error );
        }
    }

  return (
    <div className='border-r border-slate-500 p-4 flex flex-col h-159 w-89'>
            <form action="" className='flex items-center gap-2'>
                <input
                    className='input input-bordered rounded-md text-black font-bold' 
                    type="text"
                    placeholder='Search...'
                />
                <button type='submit' className='btn bg-zinc-700 text-white rounded-4xl'>
                    <BiSearchAlt2 className='w-6 h-6 outline-none '/>
                </button>
            </form>
            <div className="divider px-3"> </div> 
        
             <div className="flex-1 overflow-y-auto">
        <OtherUsers />
      </div>
            

                <button onClick={logoutHandler} className='btn bg-gray-300 mt-2 hover:bg-red-800'>Logout</button>
            
        </div>
    )
}

export default Sidebar