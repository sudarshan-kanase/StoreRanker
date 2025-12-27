import { useEffect, useState } from "react";
import axios from "../api/axios";
import Sidebar from "../components/Sidebar";

export default function Profile() {
  const [profile, setProfile] = useState({});
  const [oldPassword, setOld] = useState("");
  const [newPassword, setNew] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const res = await axios.get("/profile");
    setProfile(res.data);
  };

  const updatePassword = async () => {
    await axios.put("/profile/password", {
      oldPassword,
      newPassword,
    });
    alert("Password updated");
    setOld("");
    setNew("");
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container mt-4 col-md-6">
        <h3>My Profile</h3>

        {/* READ ONLY INFO */}
        <input className="form-control mb-2" value={profile.name} disabled />
        <input className="form-control mb-2" value={profile.email} disabled />
        <input className="form-control mb-2" value={profile.address} disabled />
        <input className="form-control mb-4" value={profile.role} disabled />

        {/* PASSWORD UPDATE */}
        <h5>Change Password</h5>

        <input
          type="password"
          className="form-control mb-2"
          placeholder="Old Password"
          value={oldPassword}
          onChange={(e) => setOld(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNew(e.target.value)}
        />

        <button className="btn btn-primary" onClick={updatePassword}>
          Update Password
        </button>
      </div>
    </div>
  );
}
