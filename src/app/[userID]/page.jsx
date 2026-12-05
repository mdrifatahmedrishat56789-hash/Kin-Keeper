

import UserDetails from '@/Componenets/UserDetails/UserDetails';


export const metadata = {
  title: 'Friend Info',
  description: '...',
}


const FriendDetails = async({params}) => {
  
    const {userID} = await params
    const res = await fetch("http://localhost:3000/data.json"
)
      
    const friends = await res.json()
    const friend = friends.find(
        (friend) => friend.id === Number(userID)
    )
      

      

  return (
    <div>
       <UserDetails friend= {friend}></UserDetails>
    </div>
  )
}

export default FriendDetails