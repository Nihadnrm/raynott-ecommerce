import React, { useEffect, useState } from "react";
import { getUsersApi } from "../../services/AllApi";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Users from API
  const loadUsers = async () => {
    try {
      const res = await getUsersApi();
      if (res.status === 200) {
        setUsers(res.data);
      }
    } catch (err) {
      console.log("Failed to load users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="w-full px-6 py-10  bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-extrabold text-blue-900 mb-6">Users</h1>

      {/* Loading */}
      {loading && (
        <p className="text-center text-gray-600 text-lg">Loading users...</p>
      )}

      {/* No Users */}
      {!loading && users.length === 0 && (
        <p className="text-center text-gray-600 text-lg">
          No users found.
        </p>
      )}

      {/* USERS TABLE */}
      {!loading && users.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm bg-white rounded-xl shadow-lg overflow-hidden border border-gray-300">

            {/* TABLE HEAD */}
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Email</th>
              </tr>
            </thead>

            {/* TABLE BODY */}
            <tbody>
              {users.map((u, i) => (
                <tr
                  key={i}
                  className="border-b hover:bg-blue-50 transition"
                >
                  {/* NAME */}
                  <td className="p-4 font-semibold text-gray-800">
                    {u.username}
                  </td>

                  {/* EMAIL */}
                  <td className="p-4 text-gray-700">
                    {u.email}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
};

export default Users;
