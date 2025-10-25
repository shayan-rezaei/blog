import { useQuery } from "@tanstack/react-query";
import { OrbitProgress } from "react-loading-indicators";

import Header from "../components/Header";
import Title from "../components/Title";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

const Post = () => {
  const queryKey = ["Users"];
  const queryFn = () =>
    fetch("https://jsonplaceholder.typicode.com/users").then((res) =>
      res.json(),
    );

  const { data, isPending } = useQuery<User[]>({ queryKey, queryFn });

  return (
    <div>
      <Header />
      <Title />
      {isPending ? (
        <div className="container mx-auto my-5 text-center">
          <OrbitProgress
            variant="track-disc"
            color="#615fff"
            size="small"
            text=""
            textColor=""
          />
        </div>
      ) : (
        <div className="container mx-auto my-5 grid justify-around text-xl md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data?.map((user) => (
            <div key={user.id}>
              <div className="p-3">
                <h1 className="h-14 rounded-t-lg bg-gray-200 p-3 font-semibold">
                  {user.name}
                </h1>
                <div className="h-32 border border-gray-200 p-5">
                  <h1>
                    <span className="text-xl font-semibold">Username:</span>{" "}
                    {user.username}
                  </h1>
                  <h1>
                    <span className="text-xl font-semibold">Email:</span>{" "}
                    {user.email}
                  </h1>
                  <h1>
                    <span className="text-xl font-semibold">City:</span>{" "}
                    {user.address.city}
                  </h1>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Post;
