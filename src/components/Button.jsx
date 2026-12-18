export const Button = ({ icon, onClick, isActive }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        hidden md:flex items-center justify-center
        rounded-lg text-2xl px-4 py-4 font-semibold
        shadow-md transition-all duration-200 cursor-pointer
        text-(--sidebar-text)
        ${
          isActive
            ? "bg-[var(--primary)] text-white"
            : "text-black hover:bg-[var(--primary-hover)] hover:text-white"
        }
      `}
    >
      {icon}
    </button>
  );
};

export const Button2 = ({ icon, onClick, isActive }) => {
  return (
    <button
      type="button"
      className={`md:hidden rounded-full  px-4 py-4 font-semibold hover:bg-[var(--primary-hover)] shadow-md transition-all duration-200 cursor-pointer block mx-auto ${
        isActive
          ? "bg-[var(--primary)] text-white"
          : " text-(--sidebar-text) hover:bg-[var(--primary-hover)] hover:text-white"
      }
      `}
      onClick={onClick}
    >
      {icon}
    </button>
  );
};
