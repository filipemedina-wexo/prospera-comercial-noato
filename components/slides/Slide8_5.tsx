
import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { Globe, MessageSquare, ShoppingBag, Zap, Users, Star } from 'lucide-react';

export const Slide8_5: React.FC<SlideProps> = ({ isActive }) => {
    const upgrades = [
        {
            icon: <Globe />,
            title: "Domínio Próprio",
            desc: "Sua empresa com endereço exclusivo (.com.br) para autoridade imediata."
        },
        {
            icon: <MessageSquare />,
            title: "Chatbot Inteligente",
            desc: "Atendimento 24/7 para tirar dúvidas e realizar agendamentos automáticos."
        },
        {
            icon: <ShoppingBag />,
            title: "Catálogo Avançado",
            desc: "Organização profissional para grandes volumes de produtos com filtros e buscas."
        },
        {
            icon: <Zap />,
            title: "Automações de Chat",
            status: "Em breve",
            desc: "Respostas automáticas no WhatsApp e Direct para não perder nenhuma venda."
        },
        {
            icon: <Users />,
            title: "CRM de Clientes",
            status: "Em breve",
            desc: "Gestão completa da sua base de contatos com histórico e organização."
        },
        {
            icon: <Star />,
            title: "Fidelidade & Feedback",
            status: "Em breve",
            desc: "Sistema para premiar clientes recorrentes e coletar avaliações reais."
        }
    ];

    return (
        <div className="max-w-6xl w-full flex flex-col items-center py-1 px-1 space-y-3 md:space-y-6">
            <div className="text-center space-y-1 sm:space-y-2">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isActive ? { opacity: 1, scale: 1 } : {}}
                    className="bg-emerald-100 text-emerald-700 px-3 py-0.5 rounded-full text-[9px] md:text-xs font-bold w-fit mx-auto uppercase tracking-widest border border-emerald-200"
                >
                    Potencialize seu Resultado
                </motion.div>
                <motion.h2
                    className="text-xl sm:text-3xl md:text-4xl font-black text-emerald-950 tracking-tight leading-none"
                    initial={{ y: 20, opacity: 0 }}
                    animate={isActive ? { y: 0, opacity: 1 } : {}}
                >
                    Upgrades <span className="text-emerald-600">Disponíveis</span>
                </motion.h2>
                <motion.p className="text-[10px] md:text-base text-slate-500 max-w-2xl mx-auto px-4"
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2 }}
                >
                    Recursos avançados para quem deseja ir <span className="text-emerald-900 font-bold italic">ainda mais longe.</span>
                </motion.p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3 w-full">
                {upgrades.map((item, i) => (
                    <motion.div
                        key={i}
                        className="group bg-white p-2 md:p-4 rounded-xl md:rounded-[1.5rem] border border-slate-100 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-0.5 relative overflow-hidden flex flex-col justify-between h-full min-h-[90px] md:min-h-[140px]"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={isActive ? { scale: 1, opacity: 1 } : {}}
                        transition={{ delay: 0.3 + i * 0.1 }}
                    >
                        <div>
                            <div className="flex justify-between items-start mb-1 md:mb-3">
                                <div className="bg-emerald-50 text-emerald-600 w-6 h-6 md:w-9 md:h-9 rounded-lg md:rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                    {React.cloneElement(item.icon as React.ReactElement, { size: 14, className: "md:w-[18px] md:h-[18px]" })}
                                </div>
                                {item.status && (
                                    <span className="bg-slate-100 text-slate-500 px-1.5 py-0.5 md:px-3 md:py-1 rounded-full text-[7px] md:text-[9px] font-black uppercase tracking-tighter">
                                        {item.status}
                                    </span>
                                )}
                            </div>

                            <div className="space-y-1 md:space-y-2 relative z-10">
                                <h4 className="text-xs md:text-lg font-black text-emerald-950 leading-tight">
                                    {item.title}
                                </h4>
                                <p className="hidden md:block text-slate-500 text-[11px] md:text-xs leading-relaxed font-medium">
                                    {item.desc}
                                </p>
                            </div>
                        </div>

                        <div className="absolute -bottom-6 -right-6 opacity-0 group-hover:opacity-[0.04] transition-opacity">
                            <img src="/assets/symbol.png" alt="" className="w-24 rotate-12" />
                        </div>

                        <div className="hidden md:block mt-2 pt-2 border-t border-slate-50 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-emerald-600 font-black text-[10px] flex items-center gap-1 uppercase tracking-widest">
                                Saiba Mais <span className="text-[14px]">→</span>
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
