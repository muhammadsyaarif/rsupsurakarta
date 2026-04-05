import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">

   {/* ✅ Navbar */}
<nav className="w-full px-6 py-4 bg-gray-800 text-white shadow-md flex justify-between items-center">
  
  {/* 🔹 Logo + Nama */}
  <div className="flex items-center gap-4">
    <div className="bg-white p-1 rounded-lg">
      <Image
        src="/rssurakarta.png"
        alt="Logo"
        width={100}
        height={100}
        className="object-contain"
        priority
      />
    </div>
    <h1 className="text-xl font-semibold tracking-wide">
      Website Pengisian Data
    </h1>
  </div>

  {/* 🔹 Menu */}
  <div className="hidden sm:flex gap-6 text-sm">
    <a  className="hover:text-gray-300 transition">RSUP SURAKARTA</a>
   
  </div>

</nav>

      {/* ✅ Main Content */}
      <main className="flex flex-col flex-1 items-center pt-10 px-4">
        <div className="flex flex-col items-center gap-10 p-6 sm:p-10 bg-white rounded-xl shadow-md w-full max-w-5xl">

          {/* ✅ Gambar (PUTIH & CLEAN) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
            
            {[
              { src: "/rssurakarta.png", alt: "gambar 1" },
              { src: "/aklak.png", alt: "gambar 2" },
              { src: "/melayani.png", alt: "gambar 3" },
            ].map((img, index) => (
              <div
                key={index}
                className="w-full h-40 flex items-center justify-center bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={250}
                  height={250}
                  className="object-contain h-full w-full p-3 transition-transform duration-300 hover:scale-105"
                  priority={index === 0}
                />
              </div>
            ))}

          </div>

          {/* ✅ Button (ABU-ABU MODERN) */}
          <div className="flex flex-col gap-4 w-full max-w-md">

            <a href="https://forms.gle/wZ5UUBkCPjXeE7b6A" target="_blank" rel="noopener noreferrer">
              <button className="w-full py-3 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 active:scale-95 transition-all duration-200 font-medium shadow-sm hover:shadow-md">
                Form Pendataan
              </button>
            </a>

            <a href="https://drive.google.com/file/d/1osQDcaEKqdvyaUDig-puFeu-p1lHAxjI/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
              <button className="w-full py-3 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 active:scale-95 transition-all duration-200 font-medium shadow-sm hover:shadow-md">
                Pengoperasian C-ARM
              </button>
            </a>

            <a href="https://drive.google.com/file/d/1pQRAg_dm5K-575C1QMF-0nKyRZVez2Cb/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
              <button className="w-full py-3 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 active:scale-95 transition-all duration-200 font-medium shadow-sm hover:shadow-md">
                Pemakaian Alat Pelindung Radiasi Di Ruang Operasi
              </button>
            </a>

             <a href="https://drive.google.com/file/d/1pQRAg_dm5K-575C1QMF-0nKyRZVez2Cb/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
              <button className="w-full py-3 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 active:scale-95 transition-all duration-200 font-medium shadow-sm hover:shadow-md">
                Buku Panduan 
              </button>
            </a>

          </div>

        </div>
      </main>

     {/* ✅ Footer */}
<footer className="w-full text-center py-4 bg-gray-800 text-gray-200 text-sm mt-10">
  © 2026 Website Instansi
</footer>

    </div>
  );
}