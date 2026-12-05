

import UserDetails from '@/Componenets/UserDetails/UserDetails';


export const metadata = {
  title: 'Friend Info',
  description: '...',
}


const FriendDetails = async({params}) => {
  
    const {userID} = await params
 const baseUrl =process.env.NEXT_PUBLIC_BASE_URL ||
'http://localhost:3000'

  const res = await fetch(`${baseUrl}/data.json`, {
    cache: "no-store",
  });
      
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