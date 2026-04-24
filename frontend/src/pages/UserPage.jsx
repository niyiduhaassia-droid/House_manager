import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function UserPage() {
  const [user, setUser] = useState({ name: "", age: "", location: "" });
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", age: "", location: "" });

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/users');
      setUsers(res.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const submitUser = async () => {
    if (!user.name.trim() || !user.age || !user.location.trim()) {
      alert("Please fill in all fields // Uzuza ibisabwa byose");
      return;
    }
    try {
      await axios.post('http://localhost:5000/register', user);
      alert("User Created // Umukoresha aremwe");
      setUser({ name: "", age: "", location: "" });
      fetchUsers();
    } catch (error) {
      console.error('Error creating user:', error);
      alert("Failed to create user");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      await axios.delete(`http://localhost:5000/users/${id}`);
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      alert("Failed to delete user");
    }
  };

  const startEditing = (u) => {
    setEditingUser(u._id);
    setEditForm({ name: u.name, age: u.age, location: u.location });
  };

  const cancelEditing = () => {
    setEditingUser(null);
    setEditForm({ name: "", age: "", location: "" });
  };

  const saveEdit = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/user/update/${id}`, editForm);
      setEditingUser(null);
      fetchUsers();
    } catch (error) {
      console.error('Error updating user:', error);
      alert("Failed to update user");
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Manage Users</h1>
      <p className="text-gray-600 mb-6">Add and manage workers and household members.</p>

      {/* Add User Form */}
      <div className="bg-white shadow-md rounded-2xl p-6 mb-8 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">Add User Profile // Ongera Umwirondoro</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            className="border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Name // Izina"
            value={user.name}
            onChange={e => setUser({ ...user, name: e.target.value })}
          />
          <input
            className="border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="number"
            placeholder="Age // Imyaka"
            value={user.age}
            onChange={e => setUser({ ...user, age: e.target.value })}
          />
          <input
            className="border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Location // Aho atuye"
            value={user.location}
            onChange={e => setUser({ ...user, location: e.target.value })}
          />
        </div>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white p-3 mt-4 rounded-xl font-medium transition-colors w-full md:w-auto"
          onClick={submitUser}
        >
          Save Profile // Ubika
        </button>
      </div>

      {/* Users Table */}
      <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">Name // Izina</th>
                <th className="p-4 font-semibold">Age // Imyaka</th>
                <th className="p-4 font-semibold">Location // Aho atuye</th>
                <th className="p-4 font-semibold">Joined</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">
                    No users yet. Add your first user above!
                  </td>
                </tr>
              )}
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                  {editingUser === u._id ? (
                    <>
                      <td className="p-4">
                        <input
                          className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={editForm.name}
                          onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                        />
                      </td>
                      <td className="p-4">
                        <input
                          className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          type="number"
                          value={editForm.age}
                          onChange={e => setEditForm({ ...editForm, age: e.target.value })}
                        />
                      </td>
                      <td className="p-4">
                        <input
                          className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={editForm.location}
                          onChange={e => setEditForm({ ...editForm, location: e.target.value })}
                        />
                      </td>
                      <td className="p-4 text-sm text-gray-500">
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '-'}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => saveEdit(u._id)}
                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                          >
                            Save
                          </button>
                          <button
                            onClick={cancelEditing}
                            className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="p-4 text-gray-800 font-medium">{u.name}</td>
                      <td className="p-4 text-gray-600">{u.age}</td>
                      <td className="p-4 text-gray-600">{u.location}</td>
                      <td className="p-4 text-sm text-gray-500">
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '-'}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => startEditing(u)}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(u._id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

