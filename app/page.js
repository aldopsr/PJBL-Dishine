export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-[#91A4C9]">
      <div className="bg-[#F3E7DE] p-10 rounded-xl shadow-md text-center">
        <h1 className="text-2xl font-semibold text-[#A67C52] mb-4">
          Welcome to
        </h1>
        <img src="/logo.png" alt="Dishine Logo" className="mx-auto w-40 mb-6" />
        <div className="space-x-4">
          <a
            href="/register"
            className="bg-[#A67C52] text-white py-2 px-4 rounded hover:opacity-80"
          >
            Daftar
          </a>
          <a
            href="/login"
            className="bg-[#A67C52] text-white py-2 px-4 rounded hover:opacity-80"
          >
            Masuk
          </a>
        </div>
        <p className="text-xs text-gray-600 mt-6">Kelompok 8 A2 © 2025</p>
      </div>
    </main>
  );
}
