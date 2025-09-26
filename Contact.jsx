export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen w-full flex flex-col justify-center items-center
                 bg-gradient-to-r from-black via-gray-900 to-blue-900 text-white p-8"
    >
      <h2 className="text-3xl font-bold mb-6 text-center">Hubungi Saya</h2>
      <form className="space-y-6 w-full max-w-md bg-gray-800 p-6 rounded-lg shadow-lg">
        
        {/* Nama */}
        <div className="flex flex-col">
          <label htmlFor="name" className="mb-2 font-semibold">Nama</label>
          <input
            type="text"
            id="name"
            placeholder="Masukkan nama Anda"
            className="input input-bordered w-full"
            required
          />
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label htmlFor="email" className="mb-2 font-semibold">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Masukkan email Anda"
            className="input input-bordered w-full"
            required
          />
        </div>

        {/* Pesan */}
        <div className="flex flex-col">
          <label htmlFor="message" className="mb-2 font-semibold">Pesan</label>
          <textarea
            id="message"
            placeholder="Tulis pesan Anda di sini"
            className="textarea textarea-bordered w-full"
            required
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary w-full">
          Kirim Pesan
        </button>
      </form>
    </section>
  );
}
