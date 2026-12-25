import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Layout, Video, Code, Printer, Box } from 'lucide-react';

const services = [
    {
        icon: <Layout size={40} />,
        title: 'UI/UX Design',
        description: 'Desain tampilan/antarmuka Website dan Aplikasi Mobile. Landing Page, user interface aplikasi android/iOS.'
    },
    {
        icon: <Palette size={40} />,
        title: 'Graphic Design',
        description: 'Desain logo, Konten Sosial Media, Banner Digital, Spanduk, Company Profile, Kartu Nama, Kop Surat, Stempel, ID Card, Brosur, Flyer, dll.'
    },
    {
        icon: <Video size={40} />,
        title: 'Photo & Video Editing',
        description: 'Edit Foto & Video untuk Sosial Media, Ads, Events, Foto Vector Portrait, Video Motion Grafis/animasi, dsb.'
    },
    {
        icon: <Code size={40} />,
        title: 'Website Development',
        description: 'Membuat landing page website untuk usaha atau profil Anda dengan tampilan modern dan responsif.'
    },
    {
        icon: <Printer size={40} />,
        title: 'Print & Scan',
        description: 'Print Digital seperti spanduk, brosur, x-banner, roll banner, sticker, kartu nama, dsb. Scan dokumen dan lainnya.'
    },
    {
        icon: <Box size={40} />,
        title: '3D CAD Design',
        description: 'Desain 3D CAD dengan ukuran presisi untuk casing/enclosure elektronik, komponen mekanik, prototipe siap cetak 3D, dan lainnya.'
    },
];

const Services = () => {
    return (
        <section id="services" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Layanan</h2>
                    <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Solusi kreatif dan digital yang saya tawarkan untuk membantu bisnis dan personal branding Anda.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                        >
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
