"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export const RecommendationQuizSection = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    budget: "",
    timeline: "",
    goals: "",
  });
  const [recommendation, setRecommendation] = useState<string | null>(null);

  const questions = [
    {
      id: "budget",
      title: "What's your budget range?",
      options: [
        { value: "startup", label: "$10-50k", desc: "Early-stage project" },
        { value: "growth", label: "$50-150k", desc: "Growth phase" },
        { value: "enterprise", label: "$150k+", desc: "Enterprise scale" },
      ],
    },
    {
      id: "timeline",
      title: "What's your timeline?",
      options: [
        { value: "rapid", label: "< 3 months", desc: "ASAP" },
        { value: "standard", label: "3-6 months", desc: "Standard" },
        { value: "flexible", label: "6+ months", desc: "Flexible" },
      ],
    },
    {
      id: "goals",
      title: "What's your primary goal?",
      options: [
        { value: "mvp", label: "Launch MVP", desc: "Get to market fast" },
        {
          value: "scale",
          label: "Scale existing",
          desc: "Growth & optimization",
        },
        {
          value: "redesign",
          label: "Redesign/Refactor",
          desc: "Better architecture",
        },
      ],
    },
  ];

  const handleAnswer = (value: string) => {
    const newAnswers = {
      ...answers,
      [questions[step].id]: value,
    };
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Generate recommendation
      generateRecommendation(newAnswers);
    }
  };

  const generateRecommendation = (finalAnswers: typeof answers) => {
    const recs: { [key: string]: string } = {
      startupmvp: "Custom Software",
      startupscale: "Cloud & DevOps",
      startupdesign: "UI/UX Design",
      growthmvp: "Mobile Development",
      growthscale: "AI & Automation",
      growthdesign: "Digital Strategy",
      enterprisemvp: "Full-stack Development",
      enterprisescale: "Cloud & DevOps",
      enterprisedesign: "Digital Strategy",
    };

    const key = `${finalAnswers.budget}${finalAnswers.goals}`;
    setRecommendation(recs[key] || "Custom Software");
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers({ budget: "", timeline: "", goals: "" });
    setRecommendation(null);
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-[#080810]">
      <div className="max-w-[800px] mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white font-display mb-6">
            Find Your Perfect Fit
          </h2>
          <p className="text-[#8888AA] text-lg">
            Answer a few quick questions to get personalized service
            recommendations.
          </p>
        </motion.div>

        {!recommendation ? (
          <motion.div
            key={step}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl p-12"
          >
            <div className="mb-8">
              <div className="flex gap-2 mb-4">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full ${
                      i <= step ? "bg-[#7B5CFA]" : "bg-[#161625]"
                    }`}
                  />
                ))}
              </div>
              <p className="text-[#8888AA] text-sm">
                Step {step + 1} of {questions.length}
              </p>
            </div>

            <h3 className="text-2xl font-bold text-white mb-12">
              {questions[step].title}
            </h3>

            <div className="space-y-4">
              {questions[step].options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className="w-full bg-[#161625] border border-[rgba(255,255,255,0.06)] rounded-xl p-6 hover:border-[#7B5CFA]/50 hover:bg-[#7B5CFA]/5 transition-all duration-300 text-left group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold text-lg group-hover:text-[#7B5CFA] transition-colors">
                        {option.label}
                      </p>
                      <p className="text-[#8888AA] text-sm">{option.desc}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#7B5CFA] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-gradient-to-br from-[#7B5CFA]/10 to-transparent border border-[#7B5CFA]/30 rounded-2xl p-12 text-center"
          >
            <div className="text-6xl mb-6">🎯</div>
            <h3 className="text-3xl font-bold text-white mb-4">
              We recommend:{" "}
              <span className="text-[#7B5CFA]">{recommendation}</span>
            </h3>
            <p className="text-[#8888AA] text-lg mb-8 max-w-md mx-auto">
              Based on your needs, this service aligns perfectly with your
              goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/#contact"
                className="px-8 py-3 bg-[#7B5CFA] text-white rounded-full font-semibold hover:scale-105 transition-transform"
              >
                Start a Project
              </a>
              <button
                onClick={resetQuiz}
                className="px-8 py-3 bg-[#161625] text-white rounded-full font-semibold hover:border-[#7B5CFA]/50 border border-[rgba(255,255,255,0.06)] transition-all"
              >
                Try Again
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
