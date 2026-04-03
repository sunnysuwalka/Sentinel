<nav className="fixed top-0 left-0 z-50 w-full flex flex-col items-center">

  <div className="mt-2 w-[95%] max-w-7xl min-h-[8vh] bg-secondary rounded-md grid grid-cols-[3fr_1fr_1fr]">

    {/* LOGO */}
    <div className="flex items-center pl-2">
      <img src={logo} className="h-10" />
    </div>

    {/* Menu */}
    <div className="flex justify-center items-center">
      <button
        className="flex flex-col gap-1.5"
        onClick={() => setOpen(!open)}
      >
        <span className="w-6 h-1 bg-white" />
        <span className="w-6 h-1 bg-white" />
        <span className="w-6 h-1 bg-white" />
      </button>
    </div>

    {/* Profile */}
    <div className="flex items-center justify-center">
      <img src={profile} className="h-12" />
    </div>
  </div>

  {/* Dropdown */}
  <div
    className={`md:hidden w-[92vw] bg-secondary rounded-b-xl text-white
    origin-top transform transition-all duration-300 ease-in-out
    ${open ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"}`}
  >
    <ul className="ml-8 py-3 flex flex-col gap-2">
      <li>Home</li>
      <li>Products</li>
      <li>Use Cases</li>
      <li>Know us</li>
    </ul>
  </div>

</nav>
