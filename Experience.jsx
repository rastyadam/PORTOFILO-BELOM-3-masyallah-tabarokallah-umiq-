import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    "Membuat aplikasi sederhana berbasis web menggunakan React & Tailwind.",
    "Berpartisipasi dalam project sekolah berbasis CRUD dengan MySQL.",
    "Mempelajari dasar UI/UX dan mencoba desain menggunakan Figma.",
    "Mengikuti pengalaman BCC ITS.",
    "Mengikuti pengalaman di Dicoding."
  ];

  return (
    <section
      id="experience"
      className="min-h-screen w-full flex flex-col justify-center items-center
                 bg-gradient-to-r from-black via-gray-900 to-blue-900 text-white p-8"
    >
      <motion.div
        className="max-w-3xl"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold mb-6 text-blue-400">Pengalaman</h2>
        <ul className="list-disc list-inside space-y-3 text-lg">
          {experiences.map((item, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.3 }}
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
