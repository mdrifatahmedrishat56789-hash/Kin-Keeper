import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Card = ({friend}) => {
  const {id,status,days_since_contact,email,picture,name,tags}= friend

  const StatusStyle = ()=>{
    if(status=== "overdue"){
      return "bg-red-100 text-red-600"
    }
    else if(status === "on-track"){
      return "bg-yellow-100 text-yellow-600";
    }

  }
  

  return (
    <Link href={`./${id}`}>
      <div className="card bg-base-100 shadow-sm">
        
  <figure className="px-10 pt-10">
    <Image   src={picture}
  alt={name}
  width={100}
  height={100} 
  className='rounded-full'></Image>
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{name}</h2>
    <p className='text-[#64748b]'>{days_since_contact}d ago</p>
    <div className='grid grid-cols-2 gap-1.5' >
      {
        tags.map((tag,index)=> <small className='bg-green-200 text-green-800 font-bold rounded-2xl px-3 py-1 ' key={index}>{tag}</small>)

      }
    </div> 
    <div className="card-actions">
      <p className={`px-3 py-1 rounded-full ${StatusStyle()}`}>{status}</p>
    </div>
  </div>
</div>

    </Link>
  )
}

export default Card