import { useEffect, useState } from "react";
import axios from "../api/axios";
import Sidebar from "../components/Sidebar";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // 🔹 EDIT MODAL STATE
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  /* ================= FETCH USERS ================= */
  const fetchUsers = async () => {
    try {
      const res = await axios.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to load users", err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= EDIT USER ================= */
  const openEditModal = (user) => {
    setEditUser(user);
    setForm({
      name: user.name,
      email: user.email,
      address: user.address,
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const updateUser = async () => {
    try {
      await axios.put(`/admin/users/${editUser.id}`, form);
      setEditUser(null);
      fetchUsers();
    } catch {
      alert("Failed to update user");
    }
  };

  /* ================= ROLE CHANGE ================= */
  const changeRole = async (id, role) => {
    if (!window.confirm(`Change role to ${role}?`)) return;

    try {
      await axios.put(`/admin/users/${id}/role`, { role });
      fetchUsers();
    } catch {
      alert("Failed to change role");
    }
  };

  /* ================= DELETE USER ================= */
  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`/admin/users/${id}`);
      fetchUsers();
    } catch {
      alert("Failed to delete user");
    }
  };

  /* ================= FILTER ================= */
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.address.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container mt-4">
        <h2>Admin – User List</h2>

        <input
          className="form-control mb-3"
          placeholder="Search user"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <p>Loading users...</p>
        ) : (
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>Sr</th>
                <th>Name</th>
                <th>Email</th>
                <th>Address</th>
                <th>Role</th>
                <th style={{ width: "180px" }}>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center">
                    No users found
                  </td>
                </tr>
              )}

              {filteredUsers.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.address}</td>

                  {/* ROLE CHANGE */}
                  <td>
                    {user.role === "ADMIN" ? (
                      <select
                        className="form-select form-select-sm"
                        value="ADMIN"
                        disabled
                        title="ADMIN role cannot be changed"
                      >
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    ) : (
                      <select
                        className="form-select form-select-sm"
                        value={user.role}
                        onChange={(e) => changeRole(user.id, e.target.value)}
                      >
                        <option value="USER">USER</option>
                        <option value="OWNER">OWNER</option>
                      </select>
                    )}
                  </td>

                  {/* ACTIONS */}
                  <td className="d-flex gap-2">
                    <button
                      className="btn btn-warning btn-sm"
                      data-bs-toggle="modal"
                      data-bs-target="#editUserModal"
                      onClick={() => openEditModal(user)}
                    >
                      Edit
                    </button>
                    {user.role !== "ADMIN" ? (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteUser(user.id)}
                      >
                        Delete
                      </button>
                    ) : (
                      <button
                        className="btn btn-secondary btn-sm"
                        disabled
                        title="Admin user cannot be deleted"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ================= EDIT USER MODAL ================= */}
      <div
        className="modal fade"
        id="editUserModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Edit User</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              <input
                className="form-control mb-3"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
              />

              <textarea
                className="form-control"
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
              />
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Cancel
              </button>
              <button
                className="btn btn-primary"
                data-bs-dismiss="modal"
                onClick={updateUser}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* ==================================================== */}
    </div>
  );
}
