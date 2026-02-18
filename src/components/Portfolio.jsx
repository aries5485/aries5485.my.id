import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, PlayCircle } from 'lucide-react';

const categories = ['All', 'UI/UX Design', 'Graphic Design', 'Motion Graphic'];

const portfolioItems = [
    // Motion Graphic
    { id: 30, title: 'Lora', category: 'Motion Graphic', image: '/portfolio/lora.mp4', type: 'video', desc: 'Animasi karakter Lora dengan teknik motion graphic modern. Menggunakan transisi dinamis dan efek visual untuk menghadirkan cerita yang menarik secara visual.' },
    { id: 31, title: 'Motion Graphic 1', category: 'Motion Graphic', image: '/portfolio/motiongraph1.m4v', type: 'video', desc: 'Video motion graphic dengan konsep infografis animasi. Menggabungkan data visualization dan animasi kinetik untuk menyampaikan informasi secara efektif dan engaging.' },
    { id: 32, title: 'Motion Graphic 2', category: 'Motion Graphic', image: '/portfolio/motiongraph2.m4v', type: 'video', desc: 'Proyek motion graphic dengan pendekatan storytelling visual. Menggunakan elemen grafis bergerak, tipografi animasi, dan color grading untuk memperkuat pesan brand.' },
    { id: 33, title: 'Motion Graphic 3', category: 'Motion Graphic', image: '/portfolio/motiongraph3.m4v', type: 'video', desc: 'Animasi explainer video dengan gaya flat design. Menampilkan transisi smooth dan ilustrasi animasi untuk menjelaskan konsep kompleks secara sederhana dan menarik.' },
    // UI/UX Design
    { id: 20, title: 'BIG', category: 'UI/UX Design', image: '/portfolio/BIG.png', desc: 'Desain antarmuka untuk platform BIG (Badan Informasi Geospasial). Fokus pada penyajian data geospasial yang intuitif dengan dashboard interaktif dan navigasi yang user-friendly.' },
    { id: 21, title: 'BMKG IBF - Mobile', category: 'UI/UX Design', image: '/portfolio/BMKG IBF - mobile.png', desc: 'Versi mobile dari aplikasi Impact-Based Forecasting BMKG. Dioptimalkan untuk pengalaman pengguna di perangkat mobile dengan layout responsif dan akses cepat ke informasi peringatan cuaca.' },
    { id: 22, title: 'BMKG IBF', category: 'UI/UX Design', image: '/portfolio/BMKG IBF.png', desc: 'Desain UI/UX dashboard Impact-Based Forecasting untuk BMKG. Menampilkan peta interaktif, sistem peringatan dini berbasis dampak, dan visualisasi data meteorologi real-time.' },
    { id: 23, title: 'Envicast - Mobile', category: 'UI/UX Design', image: '/portfolio/Envicast - mobile.png', desc: 'Desain mobile app Envicast untuk monitoring lingkungan. Interface yang clean dan modern dengan fokus pada kemudahan akses data kualitas udara dan prakiraan cuaca di genggaman.' },
    { id: 24, title: 'Envicast', category: 'UI/UX Design', image: '/portfolio/Envicast.png', desc: 'Platform web Envicast untuk pemantauan kondisi lingkungan dan cuaca. Mengintegrasikan dashboard analitik, grafik real-time, dan sistem notifikasi untuk pengambilan keputusan berbasis data.' },
    { id: 25, title: 'IHDC - Mobile', category: 'UI/UX Design', image: '/portfolio/IHDC - mobile.png', desc: 'Aplikasi mobile IHDC (Indonesia Hydrological Data Center) dengan desain yang mengutamakan aksesibilitas data hidrologi. Navigasi sederhana untuk akses cepat ke data tinggi muka air dan debit sungai.' },
    { id: 26, title: 'IHDC', category: 'UI/UX Design', image: '/portfolio/IHDC.png', desc: 'Desain web platform Indonesia Hydrological Data Center. Menyajikan data hidrologi nasional melalui peta interaktif, grafik time-series, dan tabel data yang komprehensif.' },
    { id: 27, title: 'Trisari', category: 'UI/UX Design', image: '/portfolio/Trisari.png', desc: 'Desain UI/UX untuk website perusahaan Trisari. Menampilkan profil perusahaan, layanan, dan portofolio dengan estetika modern, clean layout, dan pengalaman pengguna yang profesional.' },
    // Graphic Design
    { id: 10, title: 'Brochure Design', category: 'Graphic Design', image: '/portfolio/gd_brochure.jpg', desc: 'Desain brosur profesional dengan layout yang informatif dan menarik. Mengkombinasikan tipografi modern, palet warna yang harmonis, dan hierarki visual yang jelas untuk komunikasi produk yang efektif.' },
    { id: 11, title: 'Car Branding', category: 'Graphic Design', image: '/portfolio/gd_car-branding.jpg', desc: 'Desain car branding dengan konsep wrapping kendaraan yang eye-catching. Mengaplikasikan identitas visual brand pada media kendaraan untuk meningkatkan brand awareness secara mobile.' },
    { id: 12, title: 'Company Profile', category: 'Graphic Design', image: '/portfolio/gd_compro1.jpg', desc: 'Desain company profile yang elegan dan profesional. Menampilkan visi, misi, dan layanan perusahaan dengan tata letak yang rapi, fotografi berkualitas, dan branding yang konsisten.' },
    { id: 13, title: 'Flyer Envicast', category: 'Graphic Design', image: '/portfolio/gd_flyer-envicast.jpg', desc: 'Desain flyer promosi untuk produk Envicast. Menyajikan informasi fitur dan keunggulan produk dengan visual yang menarik, call-to-action yang jelas, dan desain yang memorable.' },
    { id: 14, title: 'Logo Bison', category: 'Graphic Design', image: '/portfolio/gd_logo-bison.jpg', desc: 'Perancangan logo untuk brand Bison dengan pendekatan modern dan bold. Menggunakan bentuk geometris yang tegas untuk merepresentasikan kekuatan dan keandalan brand.' },
    { id: 15, title: 'Logo Simurah', category: 'Graphic Design', image: '/portfolio/gd_logo-simurah.jpg', desc: 'Desain logo Simurah dengan konsep yang clean dan memorable. Menggabungkan elemen visual yang relevan dengan identitas brand untuk menciptakan logo yang mudah dikenali dan versatile.' },
    { id: 16, title: 'Vexel Art', category: 'Graphic Design', image: '/portfolio/gd_vexel1.jpg', desc: 'Karya seni vexel art dengan teknik vector tracing detail tinggi. Menghasilkan ilustrasi realistis dengan layer warna yang kompleks dan presisi tinggi pada setiap detail wajah dan tekstur.' },
];

const Portfolio = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedItem, setSelectedItem] = useState(null);

    const filteredItems = activeCategory === 'All'
        ? portfolioItems
        : portfolioItems.filter(item => item.category === activeCategory);

    return (
        <section id="portfolio" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Portofolio</h2>
                    <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>

                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2 rounded-full transition-all duration-300 ${activeCategory === cat
                                    ? 'bg-primary text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    layout
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredItems.map((item) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3 }}
                                key={item.id}
                                className="group relative overflow-hidden rounded-xl shadow-md cursor-pointer"
                                onClick={() => setSelectedItem(item)}
                            >
                                {item.type === 'video' ? (
                                    <video
                                        src={item.image}
                                        muted
                                        loop
                                        playsInline
                                        onMouseOver={e => e.target.play()}
                                        onMouseOut={e => { e.target.pause(); e.target.currentTime = 0; }}
                                        className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                ) : (
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                )}
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
                                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                    <p className="text-sm text-gray-300">{item.category}</p>
                                    {item.type === 'video' && <PlayCircle className="mt-4" size={48} />}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedItem && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                        onClick={() => setSelectedItem(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="bg-white rounded-xl overflow-hidden max-w-4xl w-full max-h-[90vh] relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedItem(null)}
                                className="absolute top-4 right-4 bg-white rounded-full p-2 text-gray-900 hover:text-red-500 z-10 shadow-lg"
                            >
                                <X size={24} />
                            </button>

                            <div className="h-[60vh] bg-gray-100 flex items-center justify-center">
                                {selectedItem.type === 'video' ? (
                                    <video
                                        src={selectedItem.image}
                                        controls
                                        autoPlay
                                        className="w-full h-full object-contain"
                                    />
                                ) : (
                                    <img
                                        src={selectedItem.image}
                                        alt={selectedItem.title}
                                        className="w-full h-full object-contain"
                                    />
                                )}
                            </div>

                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedItem.title}</h3>
                                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                                    {selectedItem.category}
                                </span>
                                <p className="mt-4 text-gray-600">
                                    {selectedItem.desc}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Portfolio;
