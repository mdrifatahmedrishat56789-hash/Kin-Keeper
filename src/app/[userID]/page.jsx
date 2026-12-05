import UserDetails from "@/Componenets/UserDetails/UserDetails";

export const metadata = {
  title: "Friend Info",
  description: "...",
};


const FriendDetails = async ({ params }) => {
  const { userID } = await params;

  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    process.env.URL ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

  const res = await fetch(`${baseUrl}/data.json`, {
    cache: "no-store",
  });

  const friends = res.ok ? await res.json() : [];
  const friend = friends.find((friend) => friend.id === Number(userID));

  if (!friend) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold">Friend not found</h2>
      </div>
    );
  }

  return (
    <div>
      <UserDetails friend={friend}></UserDetails>
    </div>
  );
};

export default FriendDetails;