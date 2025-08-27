export const OutlineButton = ({ OutLine, className }) => {
  return (
    <button
      className={`px-6 py-2 border-2 border-white text-white rounded-lg transition-all duration-300 ${className}`}
    >
      {OutLine}
    </button>
  );
};
