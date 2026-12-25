import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Download } from 'lucide-react';

const experiences = [
    {
        role: 'UI/UX Designer',
        company: 'PT Trisari Tigaputra Utama',
        period: 'Oktober 2022 - Sekarang',
        description: 'Membuat konsep dari produk digital yang ingin dikembangkan, menuangkannya dalam bentuk visual dari berupa sitemap/wireframe, lalu lanjut ke mockup dan protoype design dan mempresentasikannya ke atasan dan department lain yang terkait. Setelah itu design akan dihandover ke pihak developer dan membantu mereka dalam kebutuhan aset desain yang dibutuhkan.'
    },
    {
        role: 'Visual Designer',
        company: 'PT Superkiosk Teknoretail Indonesia',
        period: 'Juli 2018 - Mei 2022',
        description: 'Mengerjakan semua kebutuhan Visual Design perusahaan baik digital dan cetak seperti desain logo, social media content, videoshoot, photoshoot, video editing, animation, desain spanduk, brosur, desain tampilan aplikasi mobile dan website. Mendesain Wireframe, Mockup, dan protoype Website/Aplikasi Mobile Membuat design user flow untuk Aplikasi Mobile Mengerjakan HTML(CSS,JS) aplikasi hybrid dengan framework Ionic Mengerjakan HTML(CSS,JS) website perusahaan dengan CSS framework Bootstrap 3D modeling produk-produk retail untuk aplikasi dan web perusahaan.'
    },
    {
        role: 'UI/UX Designer',
        company: 'PT Integrasi Media Kreasi',
        period: 'Oktober 2016 - Juni 2018',
        description: 'Mendesain Wireframe dan Mockup Website/Aplikasi Mobile Mengerjakan HTML(CSS,JS) aplikasi hybrid dengan framework Ionic Mengerjakan HTML(CSS,JS) website perusahaan dengan framework Bootstrap'
    },
    {
        role: 'Owner',
        company: 'Devira Computer',
        period: '2014 - Oktober 2016',
        description: 'Menjalankan usaha sendiri di bidang jasa desain grafis, percetakan, dan software/hardware PC troubleshooting.'
    },
    {
        role: 'Operator/Graphic Designer',
        company: 'Freedom Computer',
        period: '2011 - 2014',
        description: 'Mendesain brosur, spanduk, buku tahunan, dsb. Troubleshoot Hardware/Software PC.'
    },
    {
        role: 'Operator/Graphic Designer',
        company: 'Dizka Computer',
        period: '2008 - 2011',
        description: 'Mendesain brosur, spanduk, buku tahunan, dsb. Troubleshoot Hardware/Software PC.'
    },
];

const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Pengalaman Kerja</h2>
                    <div className="w-20 h-1 bg-primary mx-auto"></div>
                </motion.div>

                <div className="mx-auto">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative pl-8 md:pl-0"
                        >
                            {/* Timeline Line */}
                            <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2"></div>

                            {/* Timeline Dot */}
                            <div className="absolute left-0 md:left-[50%] top-0 w-4 h-4 bg-primary rounded-full md:-translate-x-1/2 mt-1.5 ring-4 ring-white"></div>

                            <div className={`md:flex items-start justify-between mb-12 group ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                <div className="md:w-[45%] mb-2 md:mb-0">
                                    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-left">
                                        <h3 className="text-xl font-bold text-gray-900">{exp.role}</h3>
                                        <h4 className="text-lg text-primary font-medium mb-2">{exp.company}</h4>
                                        <p className="text-gray-500 text-sm mb-4 flex items-center gap-2 justify-start">
                                            <span><Briefcase size={14} /></span>
                                            {exp.period}
                                        </p>
                                        <p className="text-gray-600">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>
                                <div className="md:w-[45%]"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Download CV Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-center mt-8"
                >
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <a
                            href="/CV_Ricky_Maulana_2026.pdf"
                            download="CV Ricky Maulana 2026.pdf"
                            className="inline-flex items-center justify-center gap-3 w-64 px-8 py-4 border-2 border-primary bg-primary text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                        >
                            <Download size={20} />
                            Download CV
                        </a>
                        <a
                            href="/Portfolio_Ricky_Maulana_2026.pdf"
                            download="Portfolio Ricky Maulana 2026.pdf"
                            className="inline-flex items-center justify-center gap-3 w-64 px-8 py-4 border-2 border-primary text-primary font-semibold rounded-xl shadow-lg hover:bg-primary hover:text-white hover:shadow-xl hover:scale-105 transition-all duration-300"
                        >
                            <Download size={20} />
                            Download Portfolio
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Experience;
