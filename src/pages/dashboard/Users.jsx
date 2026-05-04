import { useEffect, useState } from 'react';
import integrate from '../../api/axios';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    integrate.get('/getAllUsers', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
      .then(res => setUsers(res.data))
      .catch(() => setError('Failed to load users.'))
      .finally(() => setLoading(false));
  }, []);

  const handleView = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const handleEdit = (user) => {
    console.log('Edit user:', user);
  };

  const handleDelete = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      // integrate.delete(`/deleteUser/${userId}`, {
      //   headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      // })
        // .then(() => {
        //   setUsers(users.filter(u => u._id !== userId));
        // })
        // .catch(() => setError('Failed to delete user.'));
        
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedUser(null);
  };

  return (
    <div>
      <h2 className="text-[1.4rem] text-[#333] mb-5 font-semibold">Users</h2>
      {loading && <p className="text-[#666]">Loading...</p>}
      {error && <p className="px-4 py-2.5 rounded-lg text-sm text-center bg-[#fde8e8] text-[#c0392b]">{error}</p>}
      {!loading && !error && (
        <table className="w-full border-collapse bg-white rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.07)] text-[0.9rem]">
          <thead className="bg-[#667eea] text-white">
            <tr>
              {['No', 'Name', 'Email', 'Type', 'Location', 'Date of Birth', 'Phone', 'Actions'].map(h => (
                <th key={h} className="px-4 py-[0.85rem] text-left font-semibold tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u._id} className="border-b border-[#f0f0f5] last:border-none hover:bg-[#f5f7ff] transition-colors">
                <td className="px-4 py-[0.8rem] text-[#999] text-xs font-semibold w-12 text-center">{i + 1}</td>
                <td className="px-4 py-[0.8rem] text-[#444]">{u.fullName}</td>
                <td className="px-4 py-[0.8rem] text-[#444]">{u.email}</td>
                <td className="px-4 py-[0.8rem] text-[#444]">{u.type}</td>
                <td className="px-4 py-[0.8rem] text-[#444]">{u.location}</td>
                <td className="px-4 py-[0.8rem] text-[#444]">{u.date_of_birth ? new Date(u.date_of_birth).toLocaleDateString() : '—'}</td>
                <td className="px-4 py-[0.8rem] text-[#444]">{u.phoneNumber}</td>
                <td className="px-4 py-[0.8rem]">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleView(u)}
                      className="px-3 py-1 text-xs font-medium text-white bg-[#667eea] rounded hover:bg-[#5568d3] transition-colors"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleEdit(u)}
                      className="px-3 py-1 text-xs font-medium text-white bg-[#f59e0b] rounded hover:bg-[#d97706] transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(u._id)}
                      className="px-3 py-1 text-xs font-medium text-white bg-[#ef4444] rounded hover:bg-[#dc2626] transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showModal && selectedUser && (
        <div className="fixed inset-0 bg-black/40 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[90%] max-w-md shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-[#333]">User Details</h3>
              <button
                onClick={closeModal}
                className="text-[#666] hover:text-[#333] text-2xl leading-none"
              >
                ×
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-[#666] font-medium">Name:</span>
                <span className="text-[#333]">{selectedUser.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666] font-medium">Email:</span>
                <span className="text-[#333]">{selectedUser.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666] font-medium">Type:</span>
                <span className="text-[#333]">{selectedUser.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666] font-medium">Location:</span>
                <span className="text-[#333]">{selectedUser.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666] font-medium">Date of Birth:</span>
                <span className="text-[#333]">{selectedUser.date_of_birth ? new Date(selectedUser.date_of_birth).toLocaleDateString() : '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666] font-medium">Phone:</span>
                <span className="text-[#333]">{selectedUser.phoneNumber}</span>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-[#667eea] text-white rounded-lg hover:bg-[#5568d3] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
