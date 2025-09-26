export default function Navbar() {
  return (
    <div className="navbar shadow-sm bg-gradient-to-r from-black via-gray-900 to-blue-900 text-white">
      <div className="flex-1">
        <a className="btn btn-ghost normal-case text-xl text-white">
          Rasty's Corner
        </a>
      </div>
      <div className="flex-none space-x-2">
        <a href="#about" className="btn btn-ghost text-white hover:bg-blue-800">
          About
        </a>
        <a href="#experience" className="btn btn-ghost text-white hover:bg-blue-800">
          Experience
        </a>
        <a href="#contact" className="btn btn-ghost text-white hover:bg-blue-800">
          Contact
        </a>
        <button className="btn btn-square btn-ghost text-white hover:bg-blue-800">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="inline-block w-6 h-6 stroke-current"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
