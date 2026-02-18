import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';

const ContactCTA = () => {
    return (
        <section className="py-20 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute inset-0 bg-primary/90 z-0"></div>
            <div className="absolute top-0 left-0 w-full h-full z-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

            {/* Animated Circles */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl z-0"
            ></motion.div>
            <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 7, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-20 -left-20 w-60 h-60 bg-teal-300/20 rounded-full blur-3xl z-0"
            ></motion.div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        Punya Ide Proyek Menarik? <br />
                        Mari Wujudkan Bersama!
                    </h2>
                    <p className="text-teal-50 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                        Saya siap membantu Anda menciptakan desain yang tidak hanya estetis,
                        tetapi juga berdampak. Diskusikan kebutuhan Anda sekarang.
                    </p>

                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-block"
                    >
                        <a
                            href="https://wa.me/6283873179637"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group bg-white text-primary font-bold py-4 px-10 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-3 text-lg"
                        >
                            <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                            Hubungi WA Saya
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactCTA;
