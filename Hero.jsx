import TypeWriter from "../components/TypeWriter";
import SocialLinks from "../components/SocialLinks";

export default function Hero() {
  return (
    <section className="hero min-h-[60vh] 
                        bg-gradient-to-r from-black via-gray-900 to-blue-900 
                        rounded-box">
      <div className="hero-content flex-col md:flex-row-reverse text-white">
        <img
          src="https://www.smkn1purwosari.sch.id/public/img/fav.png"
          alt="Hero"
          className="max-w-sm rounded-lg shadow-2xl"
        />
        <div>
          <h1 className="mb-4">
            <TypeWriter />
          </h1>

          <p className="py-6">
            Saya RASTY AMALIA BERSADA DARI KELAS XI RPL SMK NEGERI 1 PURWOSARI
          </p>

          {/* 🔗 Sosial Media */}
          <SocialLinks />

          <a
            href="#contact"
            className="btn bg-blue-600 border-none hover:bg-blue-500 text-white shadow-lg transition-all duration-300"
          >
            Lihat Project
          </a>
        </div>
      </div>
    </section>
  );
}
