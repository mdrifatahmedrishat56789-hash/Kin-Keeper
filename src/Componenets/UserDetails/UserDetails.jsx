"use client";

import React from 'react'
import Image from 'next/image'
import { BiSolidPhoneCall } from 'react-icons/bi'

import { FaArchive,  FaTrash, FaVideo } from 'react-icons/fa'
import { FiEdit2 } from 'react-icons/fi'
import { MdOutlineTextsms } from 'react-icons/md'
import { PiBellSimpleZBold } from 'react-icons/pi'
import { toast } from 'react-toastify'
import Link from 'next/link';

const UserDetails = ({friend}) => {
    const {status,days_since_contact,picture,name,tags,email,bio}= friend
    const StatusStyle = ()=>{
    if(status=== "overdue"){
      return "bg-red-200 text-red-600"
    }
    else if(status === "on-track"){
      return "bg-yellow-200 text-yellow-600";
    }

  }
   const handleCall =()=>{
      toast.success(`Calling ${name} Successful`)
    }
   const handletext =()=>{
      toast.success(`Text ${name} Successful`)
    }
   const handlevideo =()=>{
      toast.success(`Video Call ${name} Successful`)
    }
  return (
    <div>
        <div className="min-h-screen bg-[#f8f9fb] p-4 md:p-8">

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3">

       
        <div className="bg-white border border-gray-100 rounded-lg p-5 text-center shadow-sm space-y-2.5">
          <Image
            src={picture}
            alt={name}
            width={100}
            height={100}
            className=" rounded-full  mx-auto mb-2"
          />

          <h3 className="text-sm font-semibold text-gray-800">
            {name}
          </h3>

        <div className='space-y-1.5'>
            <p className={` rounded-full ${StatusStyle()}`}>{status}</p>

         <div className='grid grid-cols-2 gap-1.5' >
      {
        tags.map((tag,index)=> <small className='bg-green-200 text-green-800 font-bold rounded-2xl ' key={index}>{tag}</small>)

      }
        </div>
    </div>

          <p className="text-gray-500 text-xs mt-3">
            {bio}
          </p>

          <p className="text-gray-400 text-[10px] mt-1">
            Preferred : {email}
          </p>
        </div>

        
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white border border-gray-100 rounded-lg p-4 text-center shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-800">{days_since_contact}</h2>
            <p className="text-[10px] text-gray-500 mt-2">
              Days Since Contact
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-lg p-4 text-center shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-800">30</h2>
            <p className="text-[10px] text-gray-500 mt-2">
              Goal (Days)
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-lg p-3 text-center shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mt-1">
              Feb 27, 2026
            </h3>
            <p className="text-[10px] text-gray-500 mt-3">
              Next Due
            </p>
          </div>
        </div>

       
        <div className="bg-white border border-gray-100 rounded-lg p-3 shadow-sm flex flex-col gap-1">
          <button className="flex items-center gap-2 text-xs text-gray-600 p-2 hover:bg-gray-50 rounded">
            <PiBellSimpleZBold/>
            Snooze 2 weeks
          </button>

          <button className="flex items-center gap-2 text-xs text-gray-600 p-2 hover:bg-gray-50 rounded">
            <FaArchive />
            Archive
          </button>

          <button className="flex items-center gap-2 text-xs text-rose-500 p-2 hover:bg-rose-50 rounded">
            <FaTrash />
            Delete
          </button>
        </div>

       
        <div className="flex flex-col gap-3">

        
          <div className="bg-white border border-gray-100 rounded-lg p-4 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-sm font-semibold text-gray-800">
                Relationship Goal
              </h4>

              <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-700">
                <FiEdit2 />
                Edit
              </button>
            </div>

            <p className="text-xs text-gray-500">
              Connect every <span className='font-bold'>30 days</span>
            </p>
          </div>

          
          <div className="bg-white border border-gray-100 rounded-lg p-4 shadow-sm">
            <h4 className="text-sm font-semibold text-gray-800 mb-3">
              Quick Check-ins
            </h4>

            <div className="grid grid-cols-3 gap-2">

             <button onClick={handleCall} className="btn ">
              <BiSolidPhoneCall/>
                Call</button>

              <button onClick={handletext} className="btn ">
              <MdOutlineTextsms />
                Text</button>

             <button onClick={handlevideo} className="btn ">
              <FaVideo  />
                Video</button>

            </div>
          </div>

        </div>

      </div>
    </div>
    </div>
  )
}

export default UserDetails
