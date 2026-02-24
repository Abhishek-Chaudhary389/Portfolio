 import React from "react";
import myphoto from "./assets/myphoto.jpg"; 
import { FaLinkedin, FaGithub } from "react-icons/fa";

const App = () => {
    return (
        <div className="font-sans bg-[#000000] text-white min-h-screen">
            {/* Header */}
            <header className="flex justify-between items-center px-8 py-5 bg-[#000000] fixed top-0 left-0 right-0 z-50 shadow-md border-b border-[#B4121B]">
                <h1 className="text-2xl font-bold text-[#B4121B]">MyPortfolio</h1>

                <nav className="space-x-6 hidden md:flex items-center">
                    <a href="#about" className="hover:text-[#B4121B] transition">About</a>
                    <a href="#education" className="hover:text-[#B4121B] transition">Education</a>
                    <a href="#skills" className="hover:text-[#B4121B] transition">Skills</a>
                    <a href="#projects" className="hover:text-[#B4121B] transition">Projects</a>

                    {/* Social Links */}
                    <a
                        href="https://www.linkedin.com/in/abhishek-chaudhary-aa08b3360/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-[#B4121B] transition"
                    >
                        <FaLinkedin size={30} />
                    </a>
                    <a
                        href="https://github.com/Abhishek-Chaudhary389"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-[#B4121B] transition"
                    >
                        <FaGithub size={30} />
                    </a>
                </nav>
            </header>

            
            <section className="flex flex-col items-center justify-center text-center pt-32 pb-24">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#B4121B]">Hi, I’m Abhishek Kr Chaudhary </h2>
                <div className="text-lg max-w-2xl text-gray-300">
                    <p>I’m a passionate <span className="text-[#B4121B] font-bold">Full Stack Developer</span></p>
                    <p> I’m a dedicated Full Stack Developer with a strong focus on creating efficient, responsive, and visually appealing web applications</p>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="px-8 md:px-16 py-24 bg-[#111111] rounded-t-3xl border-t border-[#B4121B]">
                <h3 className="text-3xl font-semibold text-[#B4121B] text-center mb-12">About Me</h3>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    <div className="flex justify-center">
                        <div className="bg-[#000000] p-2 rounded-2xl shadow-lg shadow-[#B4121B]/40 hover:scale-105 transition-transform duration-300">
                            <img
                                src={myphoto}
                                alt="Abhishek"
                                className="w-70 h-90 rounded-2xl object-cover"
                            />
                        </div>
                    </div>

                    {/* Text */}
                    <div className="text-gray-300 space-y-4">
                        <h4 className="text-2xl font-semibold text-white">Turning Ideas into Reality </h4>
                        <p>
                            I’m <span className="text-[#B4121B] font-semibold">Abhishek Kumar Chaudhary</span>, a creative web developer who loves
                            blending clean design with modern technology. My focus is on building
                            fast, accessible, and beautiful digital products.
                        </p>
                        <p>
                            I specialize in <span className="text-[#B4121B] font-semibold">Fullstack developer </span> and I’m always learning
                            new tools to improve my Skill.
                        </p>

                        {/* Resume Download Link */}
                        <a
                            href="https://drive.google.com/file/d/1Rz6VEMOkdKkFn3PPiQ0pon-ZnHXmPz-1/view?usp=sharing" 
                            download="Abhishek_Resume.pdf"
                            className="mt-4 inline-block px-6 py-2 bg-[#B4121B] text-white rounded-xl hover:bg-white hover:text-[#B4121B] transition font-bold"
                        >
                            Download Resume
                        </a>
                    </div>
                </div>
            </section>

            {/* Education Section */}
            <section id="education" className="px-8 md:px-16 py-20 bg-[#000000]">
                <h3 className="text-3xl font-semibold mb-6 text-[#B4121B]">Education</h3>
                <div className="space-y-6">
                    <div className="bg-[#111111] p-6 rounded-xl shadow-lg border-l-4 border-[#B4121B] hover:shadow-[#B4121B]/20 transition">
                        <h4 className="text-xl font-semibold">B.Tech in Computer Science & Engineer </h4>
                        <p className="text-gray-400">Buddha Institute Of Technology | 2022 - 2026</p>
                        <p className="text-[#B4121B] font-bold">Percentage - 72.70%</p>
                    </div>
                    <div className="bg-[#111111] p-6 rounded-xl shadow-lg border-l-4 border-[#B4121B] hover:shadow-[#B4121B]/20 transition">
                        <h4 className="text-xl font-semibold">High School</h4>
                        <p className="text-gray-400">Ganna Vikas School | 2019 - 2020</p>
                        <p className="text-[#B4121B] font-bold">Percentage - 75%</p>
                    </div>
                </div>
            </section>

            {/* Skill Section */}
            <section id="skills" className="px-8 md:px-16 py-20 bg-[#111111] rounded-t-3xl border-t border-[#B4121B]">
                <h3 className="text-3xl font-semibold mb-6 text-[#B4121B]">Skills</h3>
                <div className="space-y-6">
                    <div className="bg-[#000000] p-6 rounded-xl shadow-lg border border-[#B4121B]/20 transition">
                        <h4 className="text-xl font-semibold text-white">Technical Skills</h4>
                        <ul className="list-disc list-inside text-gray-400 mt-2">
                            <li> <span className="text-[#B4121B] font-bold"> Programming Languages - </span> Python, Java, C, javaScript, SQL, PHP.</li>
                            <li> <span className="text-[#B4121B] font-bold"> Developer Tools - </span> VS Code, Github, Zypyter, online PlatForm.</li>
                            <li> <span className="text-[#B4121B] font-bold"> Web Development - </span> HTML, CSS, React JS, Node JS, Express JS.</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="px-8 md:px-16 py-20 bg-[#000000]">
                <h3 className="text-3xl font-semibold mb-6 text-[#B4121B]">Projects</h3>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-[#111111] p-6 rounded-xl shadow-lg border-t-2 border-[#B4121B] hover:shadow-[#B4121B]/20 transition">
                        <h4 className="text-xl font-semibold mb-2">CodeXpert</h4>
                        <p className="text-[#B4121B] font-bold mb-2">React + Tailwind CSS, Nodejs, Express, Animation.</p>
                        <p className="text-gray-300">
                            Description:- Developed a web-based platform designed to connect blood donors and recipients efficiently. The website allows users to search for available blood donors based on city and blood group, making it easier for people in need to find compatible donors quickly. The platform promotes community-driven blood donation and saves critical time during medical emergencies.
                        </p>
                    </div>
                    <div className="bg-[#111111] p-6 rounded-xl shadow-lg border-t-2 border-[#B4121B] hover:shadow-[#B4121B]/20 transition">
                        <h4 className="text-xl font-semibold mb-2">Donate4life</h4>
                        <p className="text-[#B4121B] font-bold mb-2">Html, CSS, JavaScript, SQL, PHP.</p>
                        <p className="text-gray-300">
                            Description: Built a collaborative web platform that enables developers to enhance code, review projects, and collaborate in teams. Users can access basic code enhancement and review tools without logging in, while registered admins can create teams, assign tasks, and send notifications to their employees. Employees can then access requests, share updates, and work together on assigned projects in real time.
                        </p>
                    </div>
                </div>
            </section>

            {/* Connect Section */}
            <section id="contact" className="px-4 md:px-16 py-20 bg-[#111111] rounded-t-3xl border-t border-[#B4121B]">
                <h3 className="text-3xl font-semibold mb-8 text-[#B4121B] text-center">
                    Connect With Me
                </h3>

                <div className="max-w-3xl mx-auto bg-[#000000] p-6 md:p-8 rounded-2xl shadow-lg shadow-[#B4121B]/20 w-full">
                    <p className="text-gray-300 text-center mb-6 px-2">
                        If you want to connect with me for projects or guidance, feel free to reach out!
                    </p>

                    <div className="flex flex-col items-center space-y-6 w-full">
                        {/* Email */}
                        <a
                            href="mailto:abhishekchaudharysahil@gmail.com"
                            className="flex items-center gap-3 bg-[#111111] w-full p-4 rounded-xl hover:bg-[#B4121B] transition group"
                        >
                            <span className="text-[#B4121B] group-hover:text-white text-xl">📧</span>
                            <span className="text-white break-all">abhishekchaudharysahil@gmail.com</span>
                        </a>

                        {/* Phone */}
                        <a
                            href="tel:+919653068784"
                            className="flex items-center gap-3 bg-[#111111] w-full p-4 rounded-xl hover:bg-[#B4121B] transition group"
                        >
                            <span className="text-[#B4121B] group-hover:text-white text-xl">📞</span>
                            <span className="text-white">+91 9653068784</span>
                        </a>

                        {/* Social Icons */}
                        <div className="flex gap-6 mt-4">
                            <a
                                href="https://www.linkedin.com/in/abhishek-chaudhary-aa08b3360/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#B4121B] hover:text-white transition text-3xl"
                            >
                                <FaLinkedin />
                            </a>
                            <a
                                href="https://github.com/Abhishek-Chaudhary389"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#B4121B] hover:text-white transition text-3xl"
                            >
                                <FaGithub />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="text-center py-8 text-gray-500 bg-[#000000] border-t border-[#B4121B]/30">
                © {new Date().getFullYear()} Abhishek | All Rights Reserved
            </footer>
        </div>
    );
};

export default App;