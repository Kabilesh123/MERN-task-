import { useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../services/api";

function AddUser() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    name: "",

    email: "",

    hobbies: [],
  });

  const [profileImage, setProfileImage] =
    useState(null);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  // HANDLE IMAGE
  const handleImage = (e) => {

    setProfileImage(
      e.target.files[0]
    );
  };

  // HANDLE HOBBIES CHECKBOX
  const handleHobbies = (e) => {

    const { value, checked } = e.target;

    if (checked) {

      setFormData({

        ...formData,

        hobbies: [
          ...formData.hobbies,
          value,
        ],
      });

    } else {

      setFormData({

        ...formData,

        hobbies:
          formData.hobbies.filter(
            (item) => item !== value
          ),
      });
    }
  };

  // SUBMIT FORM
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = new FormData();

      // FILE
      data.append(
        "profileImage",
        profileImage
      );

      // TEXT
      data.append(
        "name",
        formData.name
      );

      data.append(
        "email",
        formData.email
      );

      // ARRAY
      data.append(
        "hobbies",
        JSON.stringify(formData.hobbies)
      );

      // API CALL
      const response =
        await API.post(
          "/createUser",
          data
        );

      console.log(response.data);

      alert("User Added Successfully");

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      alert("Error adding user");
    }
  };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card p-4">

            <h2 className="mb-4 text-center">
              Add User
            </h2>

            <form onSubmit={handleSubmit}>

              {/* IMAGE */}
              <div className="mb-3">

                <label className="form-label">
                  Profile Image
                </label>

                <input
                  type="file"
                  className="form-control"
                  onChange={handleImage}
                  required
                />

              </div>

              {/* NAME */}
              <div className="mb-3">

                <label className="form-label">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter Name"
                  onChange={handleChange}
                  required
                />

              </div>

              {/* EMAIL */}
              <div className="mb-3">

                <label className="form-label">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter Email"
                  onChange={handleChange}
                  required
                />

              </div>

              {/* HOBBIES */}
              <div className="mb-3">

                <label className="form-label">
                  Hobbies
                </label>

                <div className="form-check">

                  <input
                    type="checkbox"
                    value="Music"
                    className="form-check-input"
                    onChange={handleHobbies}
                  />

                  <label className="form-check-label">
                    Music
                  </label>

                </div>

                <div className="form-check">

                  <input
                    type="checkbox"
                    value="Gaming"
                    className="form-check-input"
                    onChange={handleHobbies}
                  />

                  <label className="form-check-label">
                    Gaming
                  </label>

                </div>

                <div className="form-check">

                  <input
                    type="checkbox"
                    value="Coding"
                    className="form-check-input"
                    onChange={handleHobbies}
                  />

                  <label className="form-check-label">
                    Coding
                  </label>

                </div>

                <div className="form-check">

                  <input
                    type="checkbox"
                    value="Cricket"
                    className="form-check-input"
                    onChange={handleHobbies}
                  />

                  <label className="form-check-label">
                    Cricket
                  </label>

                </div>

              </div>

              {/* BUTTON */}
              <button className="btn btn-primary w-100">

                Add User

              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddUser;