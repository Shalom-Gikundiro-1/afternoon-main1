import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-white/12 backdrop-blur-sm sticky top-0 z-100">
      <div className="text-xl font-bold text-white cursor-pointer tracking-wide" onClick={() => navigate('/')}>
         Style Confidently
      </div>
      <div className="flex gap-3">
        <button
          onClick={() => navigate('/login')}
          className="w-auto px-5 py-2 text-sm bg-transparent text-white border-2 border-white rounded-lg cursor-pointer hover:bg-white hover:text-[#667eea] transition-colors"
        >
          Login
        </button>
        <button
          onClick={() => navigate('/register')}
          className="w-auto px-5 py-2 text-sm bg-[#667eea] text-white border-2 border-[#667eea] rounded-lg cursor-pointer hover:bg-[#5a6fd6] hover:border-[#5a6fd6] transition-colors"
        >
          Register
        </button>
      </div>
    </nav>
  );
}
