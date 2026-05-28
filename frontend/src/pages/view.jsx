import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import API from "../services/api";

function ViewUser() {

  const { id } = useParams();

  const [user, setUser] = useState(null);

  const fetchUser = async () => {

    const response =
      await API.get(`/users/${id}`);

    setUser(response.data);
  };

  useEffect(() => {

    fetchUser();

  }, []);

  if (!user) return <h3>Loading...</h3>;

  return (

    <div className="container mt-5">

      <div className="card p-4">

        <img
          src={user.profileImage}
          alt=""
          width="120"
        />

        <h3>{user.name}</h3>

        <p>{user.email}</p>

        <p>
          {user.hobbies?.join(", ")}
        </p>

      </div>

    </div>
  );
}

export default ViewUser;