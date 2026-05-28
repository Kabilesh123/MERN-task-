import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import API from "../services/api";

function EditUser() {

  const navigate = useNavigate();

  const { id } = useParams();

  const [formData, setFormData] = useState({

    name: "",

    email: "",

    hobbies: [],
  });

  const [profileImage, setProfileImage] =
    useState(null);

  const [preview, setPreview] =
    useState("");

  // FETCH USER
  const fetchUser = async () => {

    try {

      const response =
        await API.get(`/edit/${id}`);

      const user =
        response.data;

      setFormData({

        name: user.name,

        email: user.email,

        hobbies: user.hobbies || [],
      });

      setPreview(
        user.profileImage
      );

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchUser();

  }, []);

  // HANDLE INPUT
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

    setPreview(
      URL.createObjectURL(
        e.target.files[0]
      )
    );
  };

  // HANDLE HOBBIES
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

  // UPDATE USER
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = new FormData();

      // OPTIONAL IMAGE
      if (profileImage) {

        data.append(
          "profileImage",
          profileImage
        );
      }

      data.append(
        "name",
        formData.name
      );

      data.append(
        "email",
        formData.email
      );

      data.append(
        "hobbies",
        JSON.stringify(
          formData.hobbies
        )
      );

      await API.put(
        `/edit/${id}`,
        data
      );

      alert(
        "User Updated Successfully"
      );

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      alert("Error updating user");
    }
  };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card p-4">

            <h2 className="mb-4 text-center">
              Edit User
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
                />

              </div>

              {/* PREVIEW */}
              {preview && (

                <img
                  src={preview}
                  alt=""
                  width="100"
                  className="mb-3"
                />
              )}

              {/* NAME */}
              <div className="mb-3">

                <label className="form-label">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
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
                  value={formData.email}
                  onChange={handleChange}
                />

              </div>

              {/* HOBBIES */}
              <div className="mb-3">

                <label className="form-label">
                  Hobbies
                </label>

                {[
                  "Music",
                  "Gaming",
                  "Coding",
                  "Cricket",
                ].map((hobby) => (

                  <div
                    className="form-check"
                    key={hobby}
                  >

                    <input
                      type="checkbox"
                      value={hobby}
                      className="form-check-input"
                      checked={
                        formData.hobbies.includes(
                          hobby
                        )
                      }
                      onChange={handleHobbies}
                    />

                    <label className="form-check-label">
                      {hobby}
                    </label>

                  </div>
                ))}

              </div>

              {/* BUTTON */}
              <button className="btn btn-warning w-100">

                Update User

              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EditUser;