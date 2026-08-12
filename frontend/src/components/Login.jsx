import React, { useState } from 'react'
import {Link,useNavigate} from "react-router-dom";
import axios from 'axios';
import toast from 'react-hot-toast';
import {useDispatch} from "react-redux";
import { setAuthUser } from '../redux/userSlice';

const Login = () => {

  const [user, setUser] = useState({
    username:"",
    password:"",
  });

  const dispatch=useDispatch();

  const navigate = useNavigate();

const onSubmitHandler=async (e)=>{
  e.preventDefault();
  try{
   

const res=await axios.post("http://localhost:8080/api/v1/user/login",user,{
  headers:{
    'Content-Type':'application/json',
  },
  withCredentials:true
 });
 if(res.data.success){
  navigate("/");
  dispatch(setAuthUser(res.data));
  toast.success(res.data.message);

 }
  }
  catch (error) {
  toast.error(error.response?.data?.message || "Something went wrong");
}
  setUser({
       username:"",
    password:"",
  })
}

  return (
   <div className="min-w-96 mx-auto">
         <div className='w-full p-6 rounded-lg shadow-md bg-gray-300 bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 border border-gray-500'>
          
           <h1 className='text-3xl font-bold text-center text-gray-500 '>Login</h1>
           
           <form onSubmit={onSubmitHandler} action="">
   
   
             <div>
               <label className='label p-2'>
                 <span className='text-base label-text'>Username</span>
               </label>
               <input
                 className='w-full input input-bordered h-10'
                 value={user.username}
                 onChange={(e)=> setUser({...user,username:e.target.value}) }
                 type="text"
                 placeholder='Username' />
             </div>
   
   
             <div>
               <label className='label p-2'>
                 <span className='text-base label-text'>Password</span>
               </label>
               <input
                 className='w-full input input-bordered h-10'
                 value={user.password}
                 onChange={(e)=>setUser({...user,password:e.target.value})}
                 type="password"
                 placeholder='Password' />
             </div>
   

   
             <p className='text-center my-2'>Don't have an account? Click to <Link to="/signup"> Signup </Link></p>
            
             <div>
               <button type='submit' className='btn btn-block btn-sm mt-2 border border-slate-200 text-bold text-sm'>LOGIN</button>
             </div>
   
   
           </form>
   
   
         </div>
       </div>                     
  )
}

export default Login
