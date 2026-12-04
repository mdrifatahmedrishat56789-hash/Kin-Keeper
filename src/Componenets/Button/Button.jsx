import { TimelineContext } from '@/context/TimelineProvider '
import React, { useContext } from 'react'
import { MdOutlineTextsms } from 'react-icons/md'
import { toast } from 'react-toastify'
import { BiSolidPhoneCall } from 'react-icons/bi'
import { FaVideo } from 'react-icons/fa'


const Button = ({friend}) => {

    const {timelineFriend, setTimeLineFriend} = useContext(TimelineContext)
    console.log(timelineFriend)

    const isExist = timelineFriend.find(item=> item.id=== friend.id)

    const handleCall =()=>{
         if (isExist) {
        toast.warning(`${friend.name} Already Added`)
        return
    }
          toast.success(`Calling ${friend.name} Successful`)
          console.log("handle Install Now")
          setTimeLineFriend([...timelineFriend, {...friend, action: 'call'}])
          return
        }
       const handletext =()=>{
         if (isExist) {
        toast.warning(`${friend.name} Already Added`)
        return
    }
        console.log("handle Install Now")
          toast.success(`Text ${friend.name} Successful`)
          setTimeLineFriend([...timelineFriend, {...friend, action: 'text'}])
          return
          
        }
       const handlevideo =()=>{
         if (isExist) {
        toast.warning(`${friend.name} Already Added`)
        return
    }
        console.log("handle Install Now")
          toast.success(`Video Call ${friend.name} Successful`)
          setTimeLineFriend([...timelineFriend, {...friend, action: 'video'}])
          return
        }
  return (
    <div className="grid grid-cols-3 gap-2">
         <button onClick={handleCall} className="btn ">
              <BiSolidPhoneCall/>
                Call</button>

              <button onClick={handletext} className="btn ">
              <MdOutlineTextsms />
                Text</button>

             <button onClick={()=>handlevideo()} className="btn ">
              <FaVideo  />
                Video</button>
    </div>
  )
}

export default Button