"use client";

import { motion } from "framer-motion";
import { TEAM } from "@/constants/data";
import { Code2, Briefcase } from "lucide-react";

export const TeamSection = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#080810]">
      <div className="max-w-350 mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white font-display mb-6">
            The Team
          </h2>
          <p className="text-[#8888AA] text-lg max-w-2xl">
            Engineers, designers, and infrastructure experts focused on shipping
            excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl p-6 hover:border-[#7B5CFA]/50 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[#7B5CFA]/20 border border-[#7B5CFA]/50 rounded-xl flex items-center justify-center text-white font-bold text-2xl mb-4">
                {member.avatar}
              </div>
              <h3 className="text-lg font-bold text-white mb-1">
                {member.name}
              </h3>
              <p className="text-[#8888AA] text-sm mb-2">{member.role}</p>
              <p className="text-[#8888AA] text-xs mb-4">{member.specialty}</p>

              <div className="flex gap-2">
                <a
                  href={member.github}
                  className="p-2 bg-[#161625] rounded-lg hover:bg-[#7B5CFA]/20 transition-all"
                  title="GitHub"
                >
                  <Code2 className="w-4 h-4 text-[#8888AA]" />
                </a>
                <a
                  href={member.twitter}
                  className="p-2 bg-[#161625] rounded-lg hover:bg-[#7B5CFA]/20 transition-all"
                  title="Portfolio"
                >
                  <Briefcase className="w-4 h-4 text-[#8888AA]" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
