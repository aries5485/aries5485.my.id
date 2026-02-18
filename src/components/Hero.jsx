import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/bg-hero.jpg')" }}
            ></div>
            {/* Gradient Overlay */}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right bottom, rgb(255 255 255 / 70%), rgb(156 193 187 / 70%))' }}></div>
            <div className="container mx-auto px-6 flex flex-col-reverse md:flex-row items-center relative z-10">
                <div className="w-full md:w-1/2 text-center md:text-left mt-10 md:mt-0">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-xl md:text-2xl text-primary font-semibold mb-2"
                    >
                        Halo, saya
                    </motion.h2>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-6xl font-bold text-gray-900 mb-4"
                    >
                        Ricky Maulana
                    </motion.h1>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-2xl md:text-3xl text-gray-600 mb-6"
                    >
                        UI/UX Designer & Visual Creative
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="text-gray-500 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed"
                    >
                        Saya menciptakan pengalaman digital yang menarik dan fungsional. Mari berkolaborasi untuk mewujudkan ide Anda menjadi desain yang luar biasa.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <a
                            href="https://wa.me/6283873179637"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-primary hover:bg-teal-600 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                            Hubungi WA saya
                            <ArrowRight size={20} />
                        </a>
                    </motion.div>
                </div>

                <div className="w-full md:w-1/2 flex justify-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="relative w-64 h-64 md:w-96 md:h-96"
                    >
                        <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl filter animate-blob"></div>
                        <div className="relative w-full h-full bg-gray-200 rounded-full overflow-hidden border-4 border-white shadow-2xl flex items-center justify-center">
                            <img src="/profile.jpg" alt="Ricky Maulana" className="w-full h-full object-cover" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
