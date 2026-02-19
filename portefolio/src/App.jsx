import { useState } from "react";
import { motion } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  const projects = [
    {
      title: "Marché des Aventuriers - Site Web",
      description:
        "Création d'un jeu RPG textuel intégré au chat Twitch via un bot intelligent. L'écosystème comprend un serveur de jeu gérant les interactions en direct et une plateforme web permettant aux joueurs de suivre leur progression, d'équiper leur personnage et de gérer leur inventaire de manière dynamique.",
      stack: [
        "React",
        "MongoDB",
        "Tailwind",
        "Cloudinary",
        "Node.js",
        "WebSocket",
        "Twitch API",
        "Express",
      ],
      link: "https://marche-des-aventuriers.pages.dev/",
      img: "/marche_aventurier.png",
      features: [
        "Blog CMS",
        "Job Board",
        "Admin Dashboard",
        "SEO Optimized",
        "WebSocket Sync",
        "Twitch OAuth",
        "Interactive Commands",
      ],
    },
    {
      title: "Site de mon activité précédente : Recruteur Freelance",
      description:
        "Conception d'un site vitrine haute performance incluant un moteur de blog et un système de gestion d'offres d'emploi. L'application intègre un Back-office complet pour l'administration des contenus, une gestion des candidatures avec automatisation d'emails et une optimisation poussée pour la conversion de leads.",
      stack: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "Nodemailer",
        "MongoDB",
        "Express",
        "Markdown",
        "JWT Authentication",
      ],
      link: "https://murateren.fr",
      img: "/murateren.png",
      features: [
        "Clean Design",
        "Fast Loading",
        "Contact Forms",
        "Lead Management",
        "SEO Optimized",
        "Admin Dashboard",
        "Markdown Blog",
      ],
    },
  ];

  const techStack = {
    frontend: [
      {
        name: "React",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
        color: "#61DAFB",
      },
      {
        name: "Next.js",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg",
        color: "#000000",
      },
      {
        name: "TypeScript",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
        color: "#3178C6",
      },
      {
        name: "Tailwind",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg",
        color: "#06B6D4",
      },
      {
        name: "Vue.js",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vuejs/vuejs-original.svg",
        color: "#4FC08D",
      },
    ],
    backend: [
      {
        name: "Node.js",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
        color: "#339933",
      },
      {
        name: "Express",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg",
        color: "#000000",
      },
      {
        name: "NestJS",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nestjs/nestjs-original.svg",
        color: "#E0234E",
      },
      {
        name: "PHP",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/php/php-original.svg",
        color: "#777BB4",
      },
      {
        name: "Symfony",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/symfony/symfony-original.svg",
        color: "#000000",
      },
    ],
    database: [
      {
        name: "PostgreSQL",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg",
        color: "#4169E1",
      },
      {
        name: "MongoDB",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg",
        color: "#47A248",
      },
      {
        name: "Redis",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg",
        color: "#DC382D",
      },
      {
        name: "Prisma",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/prisma/prisma-original.svg",
        color: "#2D3748",
      },
    ],
    tools: [
      {
        name: "Git",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg",
        color: "#F05032",
      },
      {
        name: "Docker",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg",
        color: "#2496ED",
      },
      {
        name: "Cloudflare",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/cloudflare/cloudflare-original.svg",
        color: "#F38020",
      },
      {
        name: "GitHub",
        img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg",
        color: "#181717",
      },
    ],
  };

  const experiences = [
    {
      role: "Développeur Fullstack",
      company: "Projets Personnels",
      period: "2025 - Présent",
      description:
        "Développement de plateformes web complètes : site de recrutement IT, bot Twitch interactif, et applications SaaS (en cours). Stack principale : Next.js, Node.js, PostgreSQL, mongoDB.",
      tech: ["Next.js", "Node.js", "PostgreSQL", "WebSocket"],
    },
  ];

  const bgColor = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-black";
  const secondaryTextColor = darkMode ? "text-gray-400" : "text-gray-600";
  const borderColor = darkMode ? "border-white/10" : "border-black/10";

  return (
    <div
      className={`${bgColor} ${textColor} min-h-screen transition-colors duration-500`}
    >
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div
          className={`absolute inset-0 ${darkMode ? "opacity-10" : "opacity-5"}`}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(${darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"} 1px, transparent 1px), linear-gradient(90deg, ${darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"} 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500 rounded-full blur-[120px] opacity-20 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Accueil */}
      <section
        id="hero"
        className="min-h-screen flex items-center justify-center px-6 pt-20"
      >
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8 inline-block">
              <span
                className={`px-4 py-2 rounded-full text-sm font-medium ${darkMode ? "bg-white/10" : "bg-black/10"} backdrop-blur-sm`}
              >
                💼 Disponible pour rejoindre vos équipe en alternance
              </span>
            </div>

            <h1 className="text-7xl md:text-9xl font-black mb-6 leading-tight tracking-tight">
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
                Fullstack
              </span>
              <br />
              <span>Developer</span>
            </h1>

            <p
              className={`text-xl md:text-2xl ${secondaryTextColor} mb-12 max-w-3xl mx-auto leading-relaxed`}
            >
              Développeur passionné par l'écosystème JavaScript, je conçois des
              applications performantes avec{" "}
              <span className="font-mono">React & Node.js.</span>
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="#projects"
                className={`group px-8 py-4 rounded-lg font-medium transition-all flex items-center gap-2 ${
                  darkMode
                    ? "bg-white text-black hover:shadow-white/20"
                    : "bg-black text-white hover:shadow-black/20"
                } hover:shadow-2xl hover:scale-105`}
              >
                Voir mes projets
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
              <a
                href="#contact"
                className={`px-8 py-4 rounded-lg font-medium transition-all border-2 ${
                  darkMode
                    ? "border-white hover:bg-white hover:text-black"
                    : "border-black hover:bg-black hover:text-white"
                }`}
              >
                Me contacter
              </a>
            </div>
          </motion.div>
          <motion.div
            className="mt-24 flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            {[
              "TypeScript",
              "React",
              "Node.js",
              "Next.js",
              "MongoDB",
              "Tailwind",
            ].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0.5, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className={`px-4 py-2 rounded-full text-sm font-mono border ${borderColor} ${darkMode ? "bg-white/5" : "bg-black/5"}`}
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* A propos */}
      <section id="about" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black mb-16 tracking-tight">
              À propos<span className="text-purple-500">.</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-16 items-start">
              {/* Colonne Gauche : Narration */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-purple-400">
                    Qui suis-je ?
                  </h3>
                  <p
                    className={`text-xl ${secondaryTextColor} leading-relaxed`}
                  >
                    Je ne me contente pas d'écrire du code : je conçois des
                    <span className="text-white font-medium">
                      {" "}
                      expériences numériques{" "}
                    </span>
                    complètes, fluides et centrées sur l'utilisateur.
                  </p>
                </div>

                <p className={`text-lg ${secondaryTextColor} leading-relaxed`}>
                  Spécialisé dans l'écosystème JavaScript, j'interviens sur
                  chaque couche de vos projets : du design d'interfaces
                  réactives avec{" "}
                  <span className="px-2 py-1 rounded bg-purple-500/10 font-mono text-purple-400 border border-purple-500/20">
                    React/Next.js
                  </span>
                  , à l'architecture d'APIs scalables sous{" "}
                  <span className="px-2 py-1 rounded bg-cyan-500/10 font-mono text-cyan-400 border border-cyan-500/20">
                    Node.js
                  </span>
                  , sans oublier la gestion rigoureuse de vos données via{" "}
                  <span className="px-2 py-1 rounded bg-emerald-500/10 font-mono text-emerald-400 border border-emerald-500/20">
                    MongoDB/PostgreSQL
                  </span>
                  .
                </p>

                <div className="flex gap-6 border-l-2 border-purple-500/30 pl-6 italic">
                  <p className={`${secondaryTextColor}`}>
                    "Mon crédo : transformer la complexité technique en
                    simplicité d'utilisation."
                  </p>
                </div>
              </div>

              {/* Colonne Droite : Infos clés */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4">
                {[
                  {
                    icon: "🎯",
                    title: "Objectif 2026",
                    desc: "Alternance Fullstack / Software Engineer",
                    color: "border-purple-500/30",
                  },
                  {
                    icon: "🎓",
                    title: "Formation",
                    desc: "Développement Web & Mobile Expert",
                    color: "border-blue-500/30",
                  },
                  {
                    icon: "⚡",
                    title: "Disponibilité",
                    desc: "Rythme alternance à définir",
                    color: "border-yellow-500/30",
                  },
                  {
                    icon: "🛠️",
                    title: "Mindset",
                    desc: "Clean Code & Architecture orientée composant",
                    color: "border-emerald-500/30",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 10, scale: 1.02 }}
                    className={`p-6 rounded-2xl border ${item.color} ${darkMode ? "bg-white/5" : "bg-black/5"} backdrop-blur-md transition-all`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-3xl filter drop-shadow-sm">
                        {item.icon}
                      </span>
                      <div>
                        <h4 className="font-bold text-lg">{item.title}</h4>
                        <p className={`text-sm ${secondaryTextColor}`}>
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* logos des tech que je connais/maîtrise */}
      <section
        id="stack"
        className={`min-h-screen flex items-center px-6 py-20 ${darkMode ? "bg-white/5" : "bg-black/5"}`}
      >
        <div className="max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black mb-16 tracking-tight">
              Stack technique<span className="text-cyan-500">.</span>
            </h2>

            <div className="space-y-16">
              {Object.entries(techStack).map(([category, technologies]) => (
                <div key={category}>
                  <h3
                    className={`text-2xl font-bold mb-8 capitalize ${secondaryTextColor}`}
                  >
                    {category}
                  </h3>
                  <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                    {technologies.map((tech, index) => (
                      <motion.div
                        key={tech.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.15, y: -5 }}
                        viewport={{ once: true }}
                        className={`group relative aspect-square p-3 rounded-xl backdrop-blur-sm cursor-pointer transition-all duration-300 flex flex-col items-center justify-center gap-1.5 ${
                          darkMode
                            ? "bg-white/5 hover:bg-white/10"
                            : "bg-black/5 hover:bg-black/10"
                        }`}
                        style={{
                          borderWidth: "2px",
                          borderStyle: "solid",
                          borderColor: darkMode
                            ? "rgba(255,255,255,0.1)"
                            : "rgba(0,0,0,0.1)",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = tech.color;
                          e.currentTarget.style.boxShadow = `0 0 20px ${tech.color}40`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = darkMode
                            ? "rgba(255,255,255,0.1)"
                            : "rgba(0,0,0,0.1)";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      >
                        <div className="w-8 h-8 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <img
                            src={tech.img}
                            alt={tech.name}
                            className="w-full h-full object-contain"
                            style={{
                              filter:
                                darkMode &&
                                (tech.color === "#000000" ||
                                  tech.name === "Next.js" ||
                                  tech.name === "Express" ||
                                  tech.name === "Symfony" ||
                                  tech.name === "GitHub")
                                  ? "invert(1)"
                                  : "none",
                            }}
                          />
                        </div>
                        <span className="font-semibold text-[10px] text-center leading-tight">
                          {tech.name}
                        </span>
                        <div
                          className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 blur-md -z-10"
                          style={{
                            background: `radial-gradient(circle at center, ${tech.color}, transparent 70%)`,
                          }}
                        ></div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Les projets */}
      <section id="projects" className="min-h-screen px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black mb-16 tracking-tight">
              Projets<span className="text-pink-500">.</span>
            </h2>

            <div className="space-y-12">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block p-8 md:p-12 rounded-3xl border ${borderColor} ${
                      darkMode
                        ? "bg-white/5 hover:bg-white/10"
                        : "bg-black/5 hover:bg-black/10"
                    } backdrop-blur-sm transition-all duration-500 hover:scale-[1.02]`}
                  >
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="md:w-1/3">
                        <div
                          className={`aspect-square rounded-2xl bg-gradient-to-br ${project.img} relative overflow-hidden`}
                        >
                          <img
                            src={project.img}
                            alt={project.title}
                            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                      </div>
                      <div className="md:w-2/3 space-y-4">
                        <div className="flex items-start justify-between">
                          <h3 className="text-3xl font-bold group-hover:text-purple-500 transition-colors">
                            {project.title}
                          </h3>
                          <span className="text-2xl group-hover:translate-x-2 transition-transform">
                            →
                          </span>
                        </div>

                        <p
                          className={`text-lg ${secondaryTextColor} leading-relaxed`}
                        >
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.features.map((feature) => (
                            <span
                              key={feature}
                              className={`px-3 py-1 rounded-full text-xs font-medium border ${borderColor} ${
                                darkMode ? "bg-white/5" : "bg-black/5"
                              }`}
                            >
                              ✓ {feature}
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2 pt-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 font-mono text-sm font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mes xp */}
      <section
        id="experience"
        className={`min-h-screen flex items-center px-6 py-20 ${darkMode ? "bg-white/5" : "bg-black/5"}`}
      >
        <div className="max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black mb-16 tracking-tight">
              Expérience<span className="text-emerald-500">.</span>
            </h2>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative pl-8 md:pl-12 pb-12 border-l-2 ${darkMode ? "border-white/20" : "border-black/20"}`}
                >
                  <div className="absolute left-0 top-0 w-4 h-4 -translate-x-[9px] rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap justify-between items-start gap-2">
                      <h3 className="text-2xl md:text-3xl font-bold">
                        {exp.role}
                      </h3>
                      <span
                        className={`px-4 py-1 rounded-full text-sm font-medium ${darkMode ? "bg-white/10" : "bg-black/10"}`}
                      >
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-xl font-semibold text-purple-500">
                      {exp.company}
                    </p>
                    <p
                      className={`text-lg ${secondaryTextColor} leading-relaxed`}
                    >
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className={`px-3 py-1 rounded-lg border ${borderColor} ${darkMode ? "bg-white/5" : "bg-black/5"} font-mono text-sm`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mail et contact */}
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center px-6 py-20"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tight">
              Let's build something
              <br />
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
                amazing together
              </span>
            </h2>

            <p
              className={`text-xl ${secondaryTextColor} mb-16 max-w-2xl mx-auto`}
            >
              Disponible en alternance dès maintenant. Si vous cherchez un
              développeur fullstack passionné et autonome, discutons !
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a
                href="mailto:muren.pro@gmail.com"
                className={`group px-8 py-4 rounded-lg font-medium transition-all inline-flex items-center justify-center gap-3 ${
                  darkMode
                    ? "bg-white text-black hover:shadow-white/20"
                    : "bg-black text-white hover:shadow-black/20"
                } hover:shadow-2xl hover:scale-105`}
              >
                <span className="text-xl">✉️</span>
                muren.pro@gmail.com
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>

            <div className="flex gap-6 justify-center">
              {[
                {
                  name: "LinkedIn",
                  img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/linkedin/linkedin-original.svg",
                  url: "https://www.linkedin.com/in/murat-eren-719127220/",
                  color: "#0077B5",
                },
                {
                  name: "GitHub",
                  img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg",
                  url: "https://github.com/murat-eren-11",
                  color: "#181717",
                },
                ,
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group p-4 rounded-xl border ${borderColor} ${
                    darkMode
                      ? "bg-white/5 hover:bg-white/10"
                      : "bg-black/5 hover:bg-black/10"
                  } transition-all hover:scale-110`}
                >
                  <span className="text-2xl group-hover:scale-125 inline-block transition-transform">
                    <img
                      src={social.img}
                      alt={social.name}
                      className="w-8 h-8 group-hover:scale-125 transition-transform"
                      style={{
                        filter:
                          darkMode && social.name === "GitHub"
                            ? "invert(1)"
                            : "none",
                      }}
                    />
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer darkMode={darkMode} />
    </div>
  );
}
