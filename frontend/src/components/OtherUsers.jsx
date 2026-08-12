import React from "react";
import OtherUser from "./OtherUser";
import useGetOtherUser from "../hooks/useGetOtherUser";
import { useSelector } from "react-redux";

const OtherUsers = () => {
//custom hook call
  useGetOtherUser();

  const {otherUsers} = useSelector(store=> store.user);
  if(!otherUsers) return;
  

  return (
<div>
  {
    otherUsers?.map((user)=>{
      return(
        <OtherUser key={user._id} user={user}/>

      )
    })
  }
</div>
  )
}

export default OtherUsers;
