import React from 'react'
import SendInput from './SendInput'
import Messages from './Messages'
import { useSelector } from 'react-redux'


const MessageContainer = () => {
  const {selectedUser} = useSelector(store=>store.user)
  return (
  
<div className='md:min-w-125 flex flex-col'>
      <div className="flex items-center gap-2 px-7 py-2  bg-zinc-500 text-white ">
        <div className="avatar avatar-online">
          <div className="w-12 rounded-full">
            <img
  src={selectedUser?.profilePhoto}
  alt="User"
/>
          </div>
        </div>

        <div className="flex flex-col flex-1">
            <div className="flex justify-between gap-2">
              <p className="font-semibold">{selectedUser?.fullName}</p>
            </div>
        </div>
      </div>
      
      <Messages/>
      
      <SendInput/>
      
     
    </div>
  
  )
}

export default MessageContainer




  
  
