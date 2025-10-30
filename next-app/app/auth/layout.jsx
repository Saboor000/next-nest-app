export default function AuthLayout({ children }) {
  return (
    <div className="bg-gray-50 h-[100vh] flex justify-center items-center">
      <div className="text-black flex justify-center h-[600px] bg-neutral-200 w-[700px] rounded-[10px] shadow-lg shadow-neutral-400">
        {children}
      </div>
    </div>
  );
}
