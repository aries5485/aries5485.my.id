import React from 'react';
import { motion } from 'framer-motion';

const skills = [
    { name: 'UI/UX Design', level: 'Advance', percentage: 90 },
    { name: 'Graphic Design', level: 'High', percentage: 85 },
    { name: 'HTML-CSS-JS', level: 'Medium', percentage: 70 },
    { name: 'Video Editing', level: 'High', percentage: 85 },
    { name: 'Motion Graphic', level: 'High', percentage: 80 },
];

const software = [
    'Figma', 'Photoshop', 'Illustrator', 'Premiere', 'After Effect', 'Capcut', 'Coreldraw', 'Blender', 'Sketchup', 'Autodesk Inventor'
];

const About = () => {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Tentang Saya</h2>
                    <div className="w-20 h-1 bg-primary mx-auto"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                            Halo! Saya Ricky Maulana, seorang UI/UX Designer yang berdedikasi lebih dari 5 tahun.
                            Saya memiliki passion dalam menciptakan desain yang tidak hanya estetis
                            tetapi juga memberikan solusi fungsional bagi pengguna. Dengan pengalaman
                            di berbagai bidang desain kreatif, saya siap membantu mewujudkan visi Anda.
                        </p>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Saya percaya bahwa desain yang baik adalah hasil dari pemahaman mendalam
                            tentang kebutuhan pengguna dan tujuan bisnis.
                        </p>

                        <div className="mt-8">
                            <h3 className="font-semibold text-gray-900 mb-4">Software Proficiency</h3>
                            <div className="flex flex-wrap gap-3">
                                {software.map((sw, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-primary hover:text-white transition-colors cursor-default"
                                    >
                                        {sw}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        {skills.map((skill, index) => (
                            <div key={index}>
                                <div className="flex justify-between mb-1">
                                    <span className="text-base font-medium text-gray-700">{skill.name}</span>
                                    <span className="text-sm font-medium text-gray-500">{skill.level}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <motion.div
                                        className="bg-primary h-2.5 rounded-full"
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.percentage}%` }}
                                        transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                                        viewport={{ once: true }}
                                    ></motion.div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
