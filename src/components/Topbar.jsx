import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import integrate from '../api/axios';

export default function Topbar() {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async (e) => {
    e.preventDefault();
    await integrate.post('/logout');
    localStorage.removeItem('token');
    setTimeout(() => navigate('/login'), 1500);
    navigate('/login');
  };

  return (
    <header className="flex justify-between items-center px-6 py-[0.85rem] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] sticky top-0 z-10">
      <div className="text-[1.1rem] font-semibold text-[#333]">Dashboard</div>
      <div className="flex items-center gap-3">
        <div className="text-xl">
          <input type="text" placeholder="Search" className="px-4 py-2 border-[1.5px] border-[#ddd] rounded-lg text-sm outline-none focus:border-[#667eea] transition-colors" />
        </div>
        <button className="w-auto bg-transparent border-none text-xl cursor-pointer p-1.5 rounded-full hover:bg-[#f0f4f8] transition-colors" title="Messages">💬</button>
        <button className="w-auto bg-transparent border-none text-xl cursor-pointer p-1.5 rounded-full hover:bg-[#f0f4f8] transition-colors" title="Notifications">🔔</button>
        <div className="relative">
          <div
            className="w-9 h-9 rounded-full bg-[#667eea] text-white flex items-center justify-center text-xs font-bold cursor-pointer select-none"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            Logout
          </div>
          {dropdownOpen && (
            <div className="absolute right-0 top-[calc(100%+8px)] bg-white rounded-lg shadow-[0_4px_16px_rgba(0,0,0,0.12)] min-w-[120px] overflow-hidden z-100">
              <button
                onClick={handleLogout}
                className="w-full px-4 py-[0.65rem] bg-transparent border-none text-[#c0392b] text-sm text-left cursor-pointer rounded-none hover:bg-[#fde8e8] transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
