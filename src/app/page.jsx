import AddFriend from "@/Componenets/AddFriend/AddFriend";
import Card from "@/Componenets/Card/Card";

export const metadata = {
  title: "Home",
  description: "...",
};


const Home = async () => {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

  const res = await fetch(`${baseUrl}/data.json`, {
    cache: "no-store",
  });

  const friends = res.ok ? await res.json() : [];
  console.log(friends);

  return (
    <div className="">
      <AddFriend></AddFriend>

      <div>
        <h2 className="text-2xl font-bold">Your Friend</h2>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 ">
        {friends.map((friend, index) => (
          <Card friend={friend} key={index}></Card>
        ))}
      </div>
    </div>
  );
};

export default Home;