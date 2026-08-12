import { useEffect } from "react";
import axios from "axios";
import {useDispatch} from "react-redux";
import { setOtherUsers } from "../redux/userSlice";


const useGetOtherUser = () => {

    const dispatch=useDispatch();

    useEffect(() => {
  const fetchOtherUsers = async () => {
 try {
  const res = await axios.get(
     "http://localhost:8080/api/v1/user/",
           {
         withCredentials: true,
               }
                );
                //store.js mai store krenge
                dispatch(setOtherUsers(res.data));                         
            } catch (error) {
                console.log(error);
            }
        };

        fetchOtherUsers();
    }, []);
};

export default useGetOtherUser;