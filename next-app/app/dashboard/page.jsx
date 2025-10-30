"use client";

import { useEffect, useState, useCallback } from "react";
import { DeleteUserById, GetUserById, GetUserDetails } from "../api/user/route";
import Link from "next/link";
import debounce from "lodash/debounce";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [searchId, setSearchId] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch all users initially
  useEffect(() => {
    fetchAllUsers();
  }, []);

  async function fetchAllUsers() {
    setLoading(true);
    try {
      const data = await GetUserDetails();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Search a specific user by ID
  async function searchUser(id) {
    if (!id.trim()) {
      fetchAllUsers();
      return;
    }

    try {
      const user = await GetUserById(id);
      if (!user || Object.keys(user).length === 0) {
        alert(`User with ID ${id} not found`);
        fetchAllUsers();
        return;
      }
      setUsers([user]);
    } catch (err) {
      alert(`User with ID ${id} not found`);
      fetchAllUsers();
    }
  }

  // ✅ Debounced version of searchUser
  const debouncedSearch = useCallback(
    debounce((value) => {
      searchUser(value);
    }, 500),
    []
  );

  // Trigger debounce on input change
  useEffect(() => {
    if (searchId !== "") {
      debouncedSearch(searchId);
    } else {
      fetchAllUsers();
    }
  }, [searchId, debouncedSearch]);

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await DeleteUserById(id);
      alert("User deleted successfully!");
      fetchAllUsers();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-amber-100">
        <p className="text-lg font-semibold text-amber-900">Loading users...</p>
      </div>
    );

  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen bg-amber-100">
        <p className="text-red-600 text-lg font-medium">{error}</p>
      </div>
    );

  return (
    <>
      <nav className="bg-purple-950 flex justify-between items-center text-white">
        <h1 className="mx-8 text-2xl py-3">
          <Link href={"/"}>Dashboard</Link>
        </h1>
        <ul className="flex justify-end space-x-8 mx-8 text-2xl py-3">
          <li>
            <Link href={"/"}>Logout</Link>
          </li>
        </ul>
      </nav>

      <div className="flex items-center justify-center bg-gradient-to-br from-amber-200 to-amber-100 m-8">
        <div className="bg-white shadow-2xl rounded-2xl w-[100vw] border border-amber-300 flex items-center justify-center flex-col">
          {/* Search Section */}
          <div className="flex flex-col items-center justify-center mb-8 p-3">
            <input
              type="text"
              placeholder="Enter user ID..."
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="p-3 border border-amber-300 rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-md">
            {users.length > 0 ? (
              <table className="m-1 text-center">
                <thead className="bg-amber-900 text-white">
                  <tr>
                    <th className="p-8">ID</th>
                    <th className="p-8">First Name</th>
                    <th className="p-8">Last Name</th>
                    <th className="p-8">Email</th>
                    <th className="p-8">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr
                      key={u.id}
                      className="border-b hover:bg-amber-50 transition duration-150"
                    >
                      <td className="py-3 px-4 text-gray-700">{u.id}</td>
                      <td className="py-3 px-4 text-gray-700">{u.firstname}</td>
                      <td className="py-3 px-4 text-gray-700">{u.lastname}</td>
                      <td className="py-3 px-4 text-gray-700">{u.email}</td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleDelete(u.id)}
                          className="bg-amber-800 text-black rounded-lg px-4 py-1 hover:bg-amber-700 transition duration-200"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-center text-gray-600 py-6">No users found.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
