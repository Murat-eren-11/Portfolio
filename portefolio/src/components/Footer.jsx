export default function Footer({ darkMode }) {
  const borderColor = darkMode ? "border-white/10" : "border-black/10";
  const secondaryTextColor = darkMode ? "text-gray-400" : "text-gray-600";
  const textColor = darkMode ? "text-white" : "text-black";

  return (
    <footer className={`border-t ${borderColor} py-8 px-6`}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className={`${secondaryTextColor} text-sm font-mono`}>
          © 2026 Murat Eren
        </p>
      </div>
    </footer>
  );
}
