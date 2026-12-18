function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-[#ececec]/80 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-5 md:px-6 py-4 flex justify-between items-center gap-4">
        {/* Brand */}
        <a href="#home" className="text-lg md:text-xl font-medium tracking-tight text-ink select-none">
          SAQIB RASHID BHAT
        </a>

        {/* Navigation */}
        <ul className="flex items-center gap-6 md:gap-8 text-[15px] text-ink">
          <li className="hidden md:block">
            <a href="#home" className="hover:text-ink/50 transition-colors duration-200">
              Home
            </a>
          </li>
          <li className="hidden md:block">
            <a href="#about" className="hover:text-ink/50 transition-colors duration-200">
              About
            </a>
          </li>
          <li className="hidden md:block">
            <a href="#projects" className="hover:text-ink/50 transition-colors duration-200">
              Projects
            </a>
          </li>
          <li className="hidden md:block">
            <a href="#skills" className="hover:text-ink/50 transition-colors duration-200">
              Skills
            </a>
          </li>
          <li className="hidden md:block">
            <a href="#experience" className="hover:text-ink/50 transition-colors duration-200">
              Journey
            </a>
          </li>

          {/* Pill button with status dot */}
          <li>
            <a
              href="#contact"
              className="flex items-center gap-2.5 bg-white text-ink px-5 py-2.5 rounded-full hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
            >
              <span className="h-2 w-2 rounded-full bg-chip-green" />
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
