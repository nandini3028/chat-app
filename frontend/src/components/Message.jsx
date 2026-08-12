import React from 'react'
import { useDispatch, useSelector } from 'react-redux'


const Message = ({message}) => {
     
const dispatch=useDispatch();

    return (
    <div>
      <div className="chat chat-end">
  <div className="chat-image avatar">
    <div className="w-10 rounded-full">
      <img
        alt="Tailwind CSS chat bubble component"
        src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
      />
    </div>
  </div>
  <div className="chat-header">
  
   <time className="text-xs opacity-50 text-black font-bold">
  {new Date(message?.createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })}
</time>
  </div>
  <div className="chat-bubble bg-gray-300">{message?.message}</div>
</div>


    </div>
  )}

export default Message
