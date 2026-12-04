'use client'

import React, { useContext, useState } from 'react'
import { TimelineContext } from '@/context/TimelineProvider '
import Image from 'next/image'
import { FiPhoneCall } from 'react-icons/fi'
import { IoMdVideocam } from 'react-icons/io'
import { MdOutlineTextsms } from 'react-icons/md'
import { FaArrowDown } from 'react-icons/fa'



const Timeline = () => {

    const { timelineFriend } = useContext(TimelineContext)
    const [filterType, setFilterType] = useState("all")
    const filterFind = timelineFriend.filter((friend)=>{
        if(filterType==="all"){
            return true
        }
            return friend.action === filterType

    })

    return (
        <div className="p-5">

            <h2 className="text-2xl font-bold mb-5">
                Timeline
            </h2>

            <div>
            <div className="dropdown dropdown-start">
  <div tabIndex={0} role="button" className="btn m-1"><span>Filter Timeline</span> <FaArrowDown />
</div>
  <ul tabIndex={-1} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li>
        <button onClick={() => setFilterType('all')}>
            All
        </button>
    </li>
    <li>
        <button onClick={() => setFilterType('call')}>
            Call
        </button>
    </li>
    <li>
        <button onClick={() => setFilterType('text')}>
            Text
        </button>
    </li>
    <li>
        <button onClick={() => setFilterType('video')}>
            Video
        </button>
    </li>
  </ul>
</div>
        </div>

            

            <div>

                <div className='space-y-6 '>

     

      {timelineFriend.length === 0 ? <div className=" min-h-screen flex justify-center items-center">

    <p className=" text-gray-500 text-lg text-center font-medium">
        No timeline activities
    </p>

</div>
      : 

      
      
      
        filterFind.map((timeFriend, index) =>(
            
       <div key={index} className='space-y-8'>
        
        
         <div className=' flex items-center justify-between p-5'>
          <div className='flex items-center gap-5'>
            <Image src={timeFriend.picture} alt={timeFriend.name} width={70} height={70} className='rounded-2xl'></Image>
            <div>
              <h3 className='text-xl font-bold'>{timeFriend.name}</h3>

              

    {timeFriend.action === 'call' && (
        <>
        <span className='flex items-center gap-2'><FiPhoneCall />
        <p >Call</p>
</span>
        
</>
    )}

    {timeFriend.action === 'text' && (
        <>
        <span className='flex items-center gap-2'><MdOutlineTextsms />

        <p >Text</p>
</span>
        
</>
    )}

    {timeFriend.action === 'video' && (
        <>
        <span className='flex items-center gap-2'><IoMdVideocam />

        <p>Video</p>
</span>
        
</>
    )}


            
            </div>
          </div>
          
        </div>

        
       </div>

                   

        ))
        
      
      
      }

   

    </div>

            </div>

        </div>
    )
}

export default Timeline