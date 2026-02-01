export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚡</span>
            <span className="text-2xl font-bold text-blue-600">LUMA</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
              <span>🔍</span>
              <span>Каталог</span>
            </a>
            <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
              <span>💬</span>
              <span>Поддержка</span>
            </a>
            <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
              <span>👤</span>
              <span>Профиль</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}