import Container from "@/components/Container";
import { useEffect, useRef, Suspense, useState } from "react";
import styles from "@/styles/Home.module.css";
import { Button } from "@/components/ui/button";
import {
  ChevronRight,
  Code2,
  Frame,
  SearchCheck,
  Eye,
  MonitorSmartphone,
} from "lucide-react";
import { TriangleDownIcon } from "@radix-ui/react-icons";
import Spline from "@splinetool/react-spline";
import Link from "next/link";
import { cn, scrollTo } from "@/lib/utils";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import VanillaTilt from "vanilla-tilt";
import { motion, AnimatePresence } from "framer-motion";
import { FaDocker, FaGithub, FaAws, FaJenkins } from "react-icons/fa";
import { SiKubernetes, SiTerraform, SiPrometheus, SiGrafana, SiLinux, SiNginx } from "react-icons/si";
 

const aboutStats = [
  { label: "Years of experience", value: "3+" },
  { label: "Technologies mastered", value: "5+" },
  { label: "Companies worked with", value: "15+" },
];

const techStack = [
  { name: "Docker", icon: FaDocker, color: "#2496ED" },
  { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
  { name: "GitHub Actions", icon: FaGithub, color: "#2088FF" },
  { name: "AWS", icon: FaAws, color: "#FF9900" },
  { name: "Terraform", icon: SiTerraform, color: "#7B42BC" },
  { name: "Jenkins", icon: FaJenkins, color: "#D24939" },
  { name: "Prometheus", icon: SiPrometheus, color: "#E6522C" },
  { name: "Grafana", icon: SiGrafana, color: "#F46800" },
  { name: "Linux", icon: SiLinux, color: "#FCC624" },
  { name: "Nginx", icon: SiNginx, color: "#009639" },
];

interface Project {
  title: string;
  description: string;
  media: Array<{
    type: 'video' | 'image';
    src: string;
    alt?: string;
  }>;
  href: string;
  tags: string[];
}

const projects: Project[] = [
  {
    title: "mulhem — Arabic Sentiment Analysis",
    description: "AI-powered sentiment analysis platform. Role: CI/CD, backend, teamwork (2025)",
    media: [
      { type: 'video', src: "/assets/portfolio.webm" },
      { type: 'image', src: "/assets/project1-1.jpg", alt: "Dashboard view" },
      { type: 'image', src: "/assets/project1-2.jpg", alt: "Analysis results" },
      { type: 'image', src: "/assets/project1-3.jpg", alt: "User interface" },
    ],
    href: "https://github.com/w1qx",
    tags: ["Docker", "CI/CD", "NLP", "Python"],
  },
  {
    title: "Al-Bayan Institutes Platform",
    description: "All-in-one academic system. Role: DevOps, CI/CD, Agile (2025)",
    media: [
      { type: 'video', src: "/assets/portfolio.webm" },
      { type: 'image', src: "/assets/project2-1.jpg", alt: "Dashboard view" },
      { type: 'image', src: "/assets/project2-2.jpg", alt: "Analytics" },
      { type: 'image', src: "/assets/project2-3.jpg", alt: "Mobile view" },
    ],
    href: "https://github.com/w1qx",
    tags: ["Kubernetes", "Terraform", "AWS", "React"],
  },
  {
    title: "moqen — Hanafi Fiqh Knowledge Base",
    description: "Production web platform. Role: DevOps, env, Nginx, CI/CD (2025)",
    media: [
      { type: 'video', src: "/assets/portfolio.webm" },
      { type: 'image', src: "/assets/project3-1.jpg", alt: "Homepage" },
      { type: 'image', src: "/assets/project3-2.jpg", alt: "Search results" },
      { type: 'image', src: "/assets/project3-3.jpg", alt: "Content view" },
    ],
    href: "https://github.com/w1qx",
    tags: ["Nginx", "Docker", "CI/CD", "Node.js"],
  },
  {
    title: "pageFolio",
    description: "Dynamic landing page builder with API-driven updates. Role: DevOps, env, Nginx (2025)",
    media: [
      { type: 'video', src: "/assets/portfolio.webm" },
      { type: 'image', src: "/assets/project4-1.jpg", alt: "Editor view" },
      { type: 'image', src: "/assets/project4-2.jpg", alt: "Templates" },
      { type: 'image', src: "/assets/project4-3.jpg", alt: "Preview mode" },
    ],
    href: "https://github.com/w1qx",
    tags: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
  },
];

const services = [
  {
    service: "CI/CD Pipelines",
    description:
      "Designing automated build, test, and deploy workflows with GitHub Actions and modern tooling.",
    icon: Code2,
  },
  {
    service: "Containers & Orchestration",
    description:
      "Docker-based workflows, fundamentals of Kubernetes, and efficient container lifecycle management.",
    icon: Frame,
  },
  {
    service: "Reverse Proxy & Edge",
    description:
      "Nginx configuration, SSL, routing, and performance-focused reverse proxy setups.",
    icon: SearchCheck,
  },
  {
    service: "Cloud & IaC",
    description:
      "Cloud fundamentals (AWS/Azure) and Infrastructure as Code with Terraform for reproducible infra.",
    icon: MonitorSmartphone,
  },
  {
    service: "Observability & Reliability",
    description:
      "Metrics, logs, dashboards, and reliability practices for production-ready systems.",
    icon: Eye,
  },
];

// Project Modal Component
const ProjectModal = ({ project, isOpen, onClose }: { project: Project | null, isOpen: boolean, onClose: () => void }) => {
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);

  if (!isOpen || !project) return null;

  const currentMedia = project.media[currentMediaIndex] ?? project.media[0];
  if (!currentMedia) return null;

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div 
        className="relative bg-background rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full p-2 hover:bg-muted transition-colors"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Media Carousel */}
        <div className="relative aspect-video bg-muted/20">
          {currentMedia.type === 'video' ? (
            <video
              src={currentMedia.src}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <Image
              src={currentMedia.src}
              alt={currentMedia.alt || project.title}
              fill
              className="object-contain"
            />
          )}

          {/* Navigation Arrows */}
          {project.media.length > 1 && (
            <>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentMediaIndex(prev => (prev - 1 + project.media.length) % project.media.length);
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-2 shadow-lg transition-all"
                aria-label="Previous media"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentMediaIndex(prev => (prev + 1) % project.media.length);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-2 shadow-lg transition-all"
                aria-label="Next media"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </>
          )}

          {/* Dots Indicator */}
          {project.media.length > 1 && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
              {project.media.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentMediaIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${currentMediaIndex === index ? 'bg-primary w-6' : 'bg-muted-foreground/50'}`}
                  aria-label={`Go to media ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Project Info */}
        <div className="p-6">
          <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, i) => (
              <span 
                key={i}
                className="text-xs px-2 py-1 bg-muted rounded-full text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="text-muted-foreground mb-6">{project.description}</p>
          <Button asChild>
            <Link href={project.href} target="_blank" rel="noopener noreferrer">
              View on GitHub <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function Home() {
  const refScrollContainer = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState<number>(0);
  const [count, setCount] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  

  // handle scroll
  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    async function getLocomotive() {
      const Locomotive = (await import("locomotive-scroll")).default;
      new Locomotive({
        el: refScrollContainer.current ?? new HTMLElement(),
        smooth: true,
      });
    }

    function handleScroll() {
      let current = "";
      setIsScrolled(window.scrollY > 0);

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 250) {
          current = section.getAttribute("id") ?? "";
        }
      });

      navLinks.forEach((li) => {
        li.classList.remove("nav-active");

        if (li.getAttribute("href") === `#${current}`) {
          li.classList.add("nav-active");
          console.log(li.getAttribute("href"));
        }
      });
    }

    void getLocomotive();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!carouselApi) return;

    setCount(carouselApi.scrollSnapList().length);
    setCurrent(carouselApi.selectedScrollSnap() + 1);

    carouselApi.on("select", () => {
      setCurrent(carouselApi.selectedScrollSnap() + 1);
    });
  }, [carouselApi]);

  // card hover effect
  useEffect(() => {
    const tilt: HTMLElement[] = Array.from(document.querySelectorAll("#tilt"));
    VanillaTilt.init(tilt, {
      speed: 300,
      glare: true,
      "max-glare": 0.1,
      gyroscope: true,
      perspective: 900,
      scale: 0.9,
    });
  }, []);

  return (
    <Container>
      <div ref={refScrollContainer}>
        <Gradient />

        {/* Intro */}
        <section
          id="home"
          data-scroll-section
          className="mt-32 flex w-full flex-col items-center justify-center py-20"
        >
          <div className="w-full max-w-4xl px-4">
            <div
              data-scroll
              data-scroll-direction="horizontal"
              data-scroll-speed=".09"
              className="flex flex-row items-center space-x-1.5"
            >
              <span className={styles.pill}>devops</span>
              <span className={styles.pill}>docker</span>
              <span className={styles.pill}>ci/cd</span>
            </div>
            <div>
              <h1
                data-scroll
                data-scroll-enable-touch-speed
                data-scroll-speed=".06"
                data-scroll-direction="horizontal"
              >
                <span className="text-7xl tracking-tighter text-foreground 2xl:text-9xl">
                  Hello, I&apos;m
                  <br />
                </span>
                <span className="clash-grotesk text-gradient drop-shadow-[0_0_2rem_rgba(120,120,255,0.35)] text-7xl 2xl:text-9xl">
                  Waleed Khalid.
                </span>
              </h1>
              <p
                data-scroll
                data-scroll-enable-touch-speed
                data-scroll-speed=".06"
                className="mt-2 max-w-2xl tracking-tight text-lg 2xl:text-2xl"
              >
                <span className="text-muted-foreground">
                  DevOps Engineer | Cloud & Infrastructure | CI/CD | Docker | GitHub Actions | Automation | System Design.
                </span>
                <span className="mt-2 block bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-text">
                  I love turning <span className="text-primary/90">messy deployments</span> into <span className="text-secondary/90">smooth</span>, <span className="text-primary/80">observable</span> and <span className="text-secondary/80">scalable</span> systems.
                </span>
              </p>
            </div>
            <span
              data-scroll
              data-scroll-enable-touch-speed
              data-scroll-speed=".06"
              className="flex flex-row items-center space-x-1.5 pt-6"
            >
              <Link href="https://www.linkedin.com/in/waleedkgm/" target="_blank" passHref>
                <Button>
                  Get in touch <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={() => scrollTo(document.querySelector("#about"))}
              >
                Learn more
              </Button>
            </span>

            <div
              className={cn(
                styles.scroll,
                isScrolled && styles["scroll--hidden"],
              )}
            >
              Scroll to discover{" "}
              <TriangleDownIcon className="mt-1 animate-bounce" />
            </div>
          </div>
          <div
            data-scroll
            data-scroll-speed="-.01"
            id={styles["canvas-container"]}
            className="mt-32 h-full w-full xl:mt-32"
          >
            <Suspense fallback={<span>Loading...</span>}>
              <Spline scene="/assets/scene.splinecode" />
            </Suspense>
          </div>
        </section>

        {/* About */}
        <section id="about" data-scroll-section>
          <div
            data-scroll
            data-scroll-speed=".4"
            data-scroll-position="top"
            className="my-14 mx-auto flex max-w-6xl flex-col items-center justify-center space-y-12 px-4"
          >
            <h2 className="py-16 pb-2 text-center text-4xl font-light leading-relaxed tracking-tight text-foreground xl:text-5xl xl:leading-relaxed">
              I&apos;m a DevOps Engineer proficient in{" "}
              <Link
                href="https://github.com/w1qx"
                target="_blank"
                className="underline"
              >
                Docker, CI/CD, and Cloud Infrastructure
              </Link>{" "}
              with a focus on automation, observability, and reliability. I enjoy
              building pipelines, containerized workflows, and scalable infra — and
              collaborating closely with teams to ship faster, safer.
            </h2>
            
            {/* Tech Stack */}
            <div className="w-full">
              <h3 className="mb-8 text-center text-2xl font-semibold text-foreground xl:text-3xl">
                Tech Stack & Tools
              </h3>
              <div className="grid grid-cols-3 gap-6 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:gap-8">
                {techStack.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <div
                      key={tech.name}
                      className="group flex flex-col items-center justify-center rounded-xl border border-input bg-background/50 p-6 backdrop-blur transition-all duration-300 hover:scale-110 hover:border-primary hover:bg-primary/5 hover:shadow-lg"
                    >
                      <Icon 
                        className="h-12 w-12 transition-all duration-300 group-hover:scale-110" 
                        style={{ color: tech.color }}
                      />
                      <span className="mt-3 text-xs font-medium text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                        {tech.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid w-full grid-cols-1 gap-12 sm:grid-cols-2 xl:grid-cols-3">
              {aboutStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center transform transition-all duration-300 hover:scale-105"
                >
                  <span className="clash-grotesk text-gradient text-5xl font-bold tracking-tight xl:text-7xl">
                    {stat.value}
                  </span>
                  <span className="mt-2 text-base tracking-tight text-muted-foreground xl:text-xl">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" data-scroll-section className="relative">
          {/* Project Modal */}
          <AnimatePresence>
            {selectedProject && (
              <ProjectModal 
                project={selectedProject} 
                isOpen={!!selectedProject} 
                onClose={() => setSelectedProject(null)} 
              />
            )}
          </AnimatePresence>
          
          {/* Gradient */}
          <div className="relative isolate -z-10">
            <div
              className="absolute inset-x-0 -top-40 transform-gpu overflow-hidden blur-[100px] sm:-top-80 lg:-top-60"
              aria-hidden="true"
            >
              <div
                className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary via-primary to-secondary opacity-10 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
                style={{
                  clipPath:
                    "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                }}
              />
            </div>
          </div>
          <div data-scroll data-scroll-speed=".4" className="my-64">
            <span className="text-gradient clash-grotesk text-base font-semibold tracking-tighter">
              ✨ Projects
            </span>
            <h2 className="mt-3 text-5xl font-semibold tracking-tight tracking-tighter xl:text-7xl">
              Reliable delivery, real products.
            </h2>
            <p className="mt-1.5 text-base tracking-tight text-muted-foreground xl:text-xl">
              Selected DevOps contributions across real products:
            </p>

            {/* Enhanced Projects Grid */}
            <div className="mt-14">
              <div 
                className="flex gap-8 pb-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide"
                style={{
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                }}
              >
                <AnimatePresence>
                  {projects.map((project, index) => (
                    <motion.div 
                      key={project.title}
                      className="flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[50vw] lg:w-[40vw] xl:w-[35vw] snap-center"
                      initial={{ opacity: 0, x: 100 }}
                      whileInView={{ 
                        opacity: 1, 
                        x: 0,
                        transition: { 
                          duration: 0.6,
                          delay: index * 0.1,
                          ease: [0.16, 1, 0.3, 1]
                        }
                      }}
                      viewport={{ once: true, margin: "-20% 0% -20% 0%" }}
                      whileHover={{ 
                        y: -5,
                        transition: { 
                          duration: 0.3,
                          ease: "easeOut"
                        }
                      }}
                    >
                      <Card className="h-full flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                        <CardHeader className="p-0 relative">
                          <Link href={project.href} target="_blank" rel="noopener noreferrer">
                            <div className="relative aspect-video overflow-hidden">
                              {project.media[0]?.type === 'video' ? (
                                <>
                                  <video
                                    src={project.media[0]?.src}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </>
                              ) : (
                                <>
                                  <Image
                                    src={project.media[0]?.src || ''}
                                    alt={project.media[0]?.alt || project.title}
                                    fill
                                    className="object-cover transition-all duration-500 group-hover:scale-105"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </>
                              )}
                              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
                              {project.media.length > 1 && (
                                <div className="absolute bottom-2 right-2 bg-background/80 text-xs px-2 py-1 rounded-md flex items-center">
                                  <span>{project.media.length} media</span>
                                  <ChevronRight className="h-3 w-3 ml-1" />
                                </div>
                              )}
                            </div>
                          </Link>
                        </CardHeader>
                        <CardContent className="p-6 flex-1 flex flex-col">
                          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                            {project.title}
                          </h3>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {project.tags?.map((tag, i) => (
                              <motion.span 
                                key={tag}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ 
                                  opacity: 1, 
                                  y: 0,
                                  transition: { 
                                    delay: 0.3 + (i * 0.05),
                                    duration: 0.3
                                  }
                                }}
                                className="text-xs px-2 py-1 bg-muted rounded-full text-muted-foreground inline-block"
                              >
                                {tag}
                              </motion.span>
                            ))}
                          </div>
                          <motion.p 
                            className="text-muted-foreground mt-auto"
                            initial={{ opacity: 0 }}
                            whileInView={{ 
                              opacity: 1,
                              transition: { 
                                delay: 0.2,
                                duration: 0.5 
                              }
                            }}
                            viewport={{ once: true }}
                          >
                            {project.description}
                          </motion.p>
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ 
                              opacity: 1, 
                              y: 0,
                              transition: { 
                                delay: 0.4,
                                duration: 0.4 
                              }
                            }}
                            viewport={{ once: true }}
                            className="mt-4"
                          >
                            <Button 
                              variant="ghost" 
                              className="group-hover:bg-primary/10 group-hover:text-primary px-0 transition-all duration-300" 
                              onClick={(e) => {
                                e.preventDefault();
                                setSelectedProject(project);
                              }}
                            >
                              View Project 
                              <ChevronRight className="ml-1 h-4 w-4 transition-all duration-300 group-hover:translate-x-1" />
                            </Button>
                          </motion.div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              <motion.div 
                className="pt-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ 
                  opacity: 1, 
                  y: 0,
                  transition: { 
                    delay: 0.3,
                    duration: 0.5 
                  }
                }}
                viewport={{ once: true }}
              >
                <p className="text-sm text-muted-foreground inline-flex items-center">
                  <span className="mr-2">Scroll to explore</span>
                  <motion.span
                    animate={{
                      x: [0, 8, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.5,
                      ease: "easeInOut"
                    }}
                  >
                    →
                  </motion.span>
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" data-scroll-section>
          <div
            data-scroll
            data-scroll-speed=".4"
            data-scroll-position="top"
            className="my-24 flex flex-col justify-start space-y-10"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1,
                staggerChildren: 0.5,
              }}
              viewport={{ once: true }}
              className="grid items-center gap-1.5 md:grid-cols-2 xl:grid-cols-3"
            >
              <div className="flex flex-col py-6 xl:p-6">
                <h2 className="text-6xl font-medium tracking-tight">
                  Need more info?
                  <br />
                  <span className="text-gradient clash-grotesk tracking-normal">
                    I got you.
                  </span>
                </h2>
                <p className="mt-2 tracking-tighter text-secondary-foreground">
                  Here are some of the DevOps services I offer. If you have any
                  questions, feel free to reach out.
                </p>
              </div>
              {services.map((service) => (
                <div
                  key={service.service}
                  className="flex flex-col items-start rounded-md bg-white/5 p-14 shadow-md backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-md"
                >
                  <service.icon className="my-6 text-primary" size={20} />
                  <span className="text-lg tracking-tight text-foreground">
                    {service.service}
                  </span>
                  <span className="mt-2 tracking-tighter text-muted-foreground">
                    {service.description}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" data-scroll-section className="my-64">
          <div
            data-scroll
            data-scroll-speed=".4"
            data-scroll-position="top"
            className="flex flex-col items-center justify-center rounded-lg bg-gradient-to-br from-primary/[6.5%] to-white/5 px-8 py-16 text-center xl:py-24"
          >
            <h2 className="text-5xl font-medium tracking-tighter xl:text-7xl">
              Let&apos;s work{" "}
              <span className="text-gradient clash-grotesk">together.</span>
            </h2>
            <p className="mt-1.5 text-base tracking-tight text-muted-foreground xl:text-xl">
              Have a role or project where DevOps can accelerate delivery? I’d love to help.
            </p>
            <Link href="https://www.linkedin.com/in/waleedkgm/" target="_blank" passHref>
              <Button className="mt-6">Get in touch</Button>
            </Link>
          </div>
        </section>
      </div>
    </Container>
  );
}

function Gradient() {
  return (
    <>
      {/* Upper gradient */}
      <div className="absolute -top-40 right-0 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <svg
          className="relative left-[calc(50%-11rem)] -z-10 h-[21.1875rem] max-w-none -translate-x-1/2 rotate-[30deg] sm:left-[calc(50%-30rem)] sm:h-[42.375rem]"
          viewBox="0 0 1155 678"
        >
          <path
            fill="url(#45de2b6b-92d5-4d68-a6a0-9b9b2abad533)"
            fillOpacity=".1"
            d="M317.219 518.975L203.852 678 0 438.341l317.219 80.634 204.172-286.402c1.307 132.337 45.083 346.658 209.733 145.248C936.936 126.058 882.053-94.234 1031.02 41.331c119.18 108.451 130.68 295.337 121.53 375.223L855 299l21.173 362.054-558.954-142.079z"
          />
          <defs>
            <linearGradient
              id="45de2b6b-92d5-4d68-a6a0-9b9b2abad533"
              x1="1155.49"
              x2="-78.208"
              y1=".177"
              y2="474.645"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#7980fe" />
              <stop offset={1} stopColor="#f0fff7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Lower gradient */}
      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
        <svg
          className="relative left-[calc(50%+3rem)] h-[21.1875rem] max-w-none -translate-x-1/2 sm:left-[calc(50%+36rem)] sm:h-[42.375rem]"
          viewBox="0 0 1155 678"
        >
          <path
            fill="url(#ecb5b0c9-546c-4772-8c71-4d3f06d544bc)"
            fillOpacity=".1"
            d="M317.219 518.975L203.852 678 0 438.341l317.219 80.634 204.172-286.402c1.307 132.337 45.083 346.658 209.733 145.248C936.936 126.058 882.053-94.234 1031.02 41.331c119.18 108.451 130.68 295.337 121.53 375.223L855 299l21.173 362.054-558.954-142.079z"
          />
          <defs>
            <linearGradient
              id="ecb5b0c9-546c-4772-8c71-4d3f06d544bc"
              x1="1155.49"
              x2="-78.208"
              y1=".177"
              y2="474.645"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#9A70FF" />
              <stop offset={1} stopColor="#838aff" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </>
  );
}
