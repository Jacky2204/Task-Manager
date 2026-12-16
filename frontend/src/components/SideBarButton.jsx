const SideBarButton = ({ name, icon, onClick, isActive }) => {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center justify-center gap-3
        text-xl font-medium p-3
        text-[var(--sidebar-text)]
        transition-all duration-200 cursor-pointer
        ${
          isActive
            ? "bg-[var(--primary)] text-white"
            : "hover:bg-[var(--primary-hover)]"
        }
      `}
    >
      {icon}
      {name}
    </button>
  );
};

export default SideBarButton;
