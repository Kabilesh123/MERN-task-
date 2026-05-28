import {
  useEffect,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import API from "../services/api";

function Dashboard() {

  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {

    try {

      const response =
        await API.get("/users");

      setUsers(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchUsers();

  }, []);

  return (

    <div className="container mt-5">

     <div className="d-flex justify-content-between align-items-center mb-4">

  <h2>User List</h2>

  <Link
    to="/add-user"
    className="btn btn-primary"
  >
    Add User
  </Link>

</div>

      <table className="table table-bordered">

        <thead>

          <tr>

            <th>Image</th>
            <th>Name</th>
            <th>Email</th>
            <th>Hobbies</th>
            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {users.map((user) => (

            <tr key={user._id}>

              <td>

                <img
                  src={user.profileImage}
                  alt=""
                  width="60"
                  height="60"
                />

              </td>

              <td>{user.name}</td>

              <td>{user.email}</td>

              <td>
                {user.hobbies?.join(", ")}
              </td>

              <td>

                <Link
                  to={`/view/${user._id}`}
                  className="btn btn-info btn-sm me-2"
                >
                  View
                </Link>
<Link
  to={`/edit/${user._id}`}
  className="btn btn-warning btn-sm"
>
  Edit
</Link>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Dashboard;