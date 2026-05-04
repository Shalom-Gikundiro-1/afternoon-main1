import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <Navbar />
      <div className="flex flex-col items-center justify-center text-center px-6 py-24 text-white">
        <h1 className="text-5xl font-extrabold max-w-xl leading-tight mb-5">
          Dress Like You Own, <span className="text-yellow-400">Enjoy the Life</span>
        </h1>
        <p className="text-lg max-w-md leading-relaxed opacity-90 mb-10">
          Discover more than just fashion. Rent the latest styles, save money, and reduce waste. Join our community of fashion lovers today!
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => navigate('/register')}
            className="w-auto px-8 py-3 bg-[#667eea] text-white border-2 border-[#667eea] rounded-lg text-base cursor-pointer hover:bg-[#5a6fd6] hover:border-[#5a6fd6] transition-colors"
          >
            Get Started
          </button>
          <button
            onClick={() => navigate('/login')}
            className="w-auto px-8 py-3 bg-transparent text-white border-2 border-white rounded-lg text-base cursor-pointer hover:bg-white hover:text-[#667eea] transition-colors"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
