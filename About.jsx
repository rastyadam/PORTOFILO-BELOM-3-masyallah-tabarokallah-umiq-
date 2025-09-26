import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center
                 bg-gradient-to-r from-black via-gray-900 to-blue-900 text-white p-10"
    >
      <h2 className="text-4xl font-bold mb-8">Tentang Saya</h2>
      <p className="max-w-3xl text-center mb-12 leading-relaxed">
        saya siswi sekolah smk negeri 1 purwosari di jurusan rekaya perangkat lunak(RPL) sedang duduk dibangku kelas XI-RPL. Saya pemula. p, mabar rosblok
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {[
          { title: "Sekolah", desc: "SMK Negeri 1 Purwosari" },
          { title: "Tempat Lahir", desc: " mei 07 2009, Pasuruan, Jawa Timur" },
          { title: "Tempat Tinggal", desc: "Pandaan, Jawa Timur" }
        ].map((item, index) => (
          <motion.div
            key={index}
            className="card bg-base-100 shadow-xl text-black"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 + index * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="card-body">
              <h3 className="card-title">{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
