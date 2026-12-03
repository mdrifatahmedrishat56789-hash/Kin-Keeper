import React, { Suspense } from 'react'

const FriendDetails = async({params}) => {
  'use cache'
    const {userID} = await params
    const res = await fetch("http://localhost:3000/data.json")
      
    const friends = await res.json()
    const friend = friends.find(
        (friend) => friend.id === Number(userID)
    )
      const {status,days_since_contact,email,picture,name,tags}= friend

  return (
   <Suspense fallback={<span className="loading loading-spinner text-info"></span>
}>
     <div>
      <h2>{name}</h2>
    </div>
   </Suspense>
  )
}

export default FriendDetails