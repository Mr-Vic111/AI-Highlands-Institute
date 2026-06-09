import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, ChevronRight, CheckCircle, PlayCircle, BookOpen, GraduationCap, ArrowRight, Sparkles, Bot } from 'lucide-react';

const JotFormLink = "https://form.jotform.com/261587635271060";

const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
  e.preventDefault();
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <a href="#hero" onClick={(e) => smoothScroll(e, 'hero')} className="flex items-center gap-3">
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="HigherLand" className="h-10 w-auto object-contain" />
          <span className="text-xl font-bold tracking-tight text-white hidden sm:block">HigherLand</span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#about" onClick={(e) => smoothScroll(e, 'about')} className="hover:text-primary transition-colors">About</a>
          <a href="#how-it-works" onClick={(e) => smoothScroll(e, 'how-it-works')} className="hover:text-primary transition-colors">How it Works</a>
          <a href="#programs" onClick={(e) => smoothScroll(e, 'programs')} className="hover:text-primary transition-colors">Programs</a>
          <a href="#partners" onClick={(e) => smoothScroll(e, 'partners')} className="hover:text-primary transition-colors">Partners</a>
          <a href="#assistant" onClick={(e) => smoothScroll(e, 'assistant')} className="hover:text-primary transition-colors">AI Assistant</a>
        </div>
        <div className="flex items-center gap-4">
          <Button onClick={() => window.open(JotFormLink, '_blank')} className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-6">
            Register Now
          </Button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-medium text-sm mb-6 tracking-wide uppercase">
              The Road to AI Freedom
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-8 leading-[1.1]">
              Master AI in <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#F0C040]">30 Days.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Join the prestigious AI education institute designed for everyone.
              Get certified, build the future, and accelerate your career.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button onClick={() => window.open(JotFormLink, '_blank')} size="lg" className="w-full sm:w-auto text-lg h-14 px-8 bg-primary text-primary-foreground hover:bg-primary/90">
                Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button onClick={(e) => smoothScroll(e as any, 'programs')} size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 border-border hover:bg-white/5">
                Explore Programs
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-card/50 relative border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              Pioneering the next generation of <span className="text-primary">AI practitioners.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              HigherLand is a certified AI fundamentals institute developed in partnership with Circula Competitions. We believe AI education should be accessible, structured, and profoundly impactful.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our flagship program distills complex concepts into a focused 30-day certification journey. We bridge the gap between curiosity and professional capability, providing a clear pathway to advanced specializations.
            </p>
            <ul className="space-y-4">
              {['Industry-recognized certification in 30 days', 'Curriculum backed by global tech leaders', 'Direct pathway to advanced AI development'].map((item, i) => (
                <li key={i} className="flex items-center text-white">
                  <CheckCircle className="text-primary mr-3 h-6 w-6 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-background relative flex items-center justify-center">
               <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
               <img src={`${import.meta.env.BASE_URL}logo.png`} alt="HigherLand" className="w-1/2 opacity-20" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      icon: <PlayCircle className="h-10 w-10 text-primary" />,
      title: "1. Enroll & Learn",
      desc: "Begin your distance learning journey. Access premium self-paced curriculum from anywhere in the world on your schedule."
    },
    {
      icon: <BookOpen className="h-10 w-10 text-secondary" />,
      title: "2. Attend Conferences",
      desc: "Join live instructor-led conferences. Get your questions answered, deep-dive into complex topics, and receive direct mentorship."
    },
    {
      icon: <GraduationCap className="h-10 w-10 text-primary" />,
      title: "3. Get Certified",
      desc: "After 30 days of focused learning, receive your official HigherLand AI Certification and unlock access to our advanced programs."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Your 30-Day Path to Mastery</h2>
          <p className="text-lg text-muted-foreground">A structured, proven approach that guarantees results without overwhelming you.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-border -z-10 transform -translate-y-1/2"></div>
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="bg-card border border-border p-8 rounded-2xl relative z-10"
            >
              <div className="w-20 h-20 bg-background border border-border rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(201,168,76,0.15)]">
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Programs = () => {
  return (
    <section id="programs" className="py-24 md:py-32 bg-card/30 border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Curriculum & Programs</h2>
          <p className="text-lg text-muted-foreground">From absolute beginner to advanced practitioner.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full bg-background border-primary/30 relative overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-xs font-bold rounded-bl-lg">
                POPULAR
              </div>
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl text-white mb-2">Foundation Program</CardTitle>
                <CardDescription className="text-base">30-Day AI Fundamentals & Certification</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground mb-6">
                  The perfect starting point. Learn how AI works, master prompt engineering, understand AI ethics, and explore real-world applications through self-paced learning and live sessions.
                </p>
                <ul className="space-y-3">
                  {['Distance learning at your own pace', 'Weekly live instructor conferences', 'Curriculum from top industry partners', 'Official HigherLand AI Certification'].map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-white">
                      <ChevronRight className="text-primary mr-2 h-5 w-5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-6">
                <Button onClick={() => window.open(JotFormLink, '_blank')} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold h-12">
                  Enroll Now
                </Button>
              </CardFooter>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="h-full bg-card border-border flex flex-col">
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl text-white mb-2">Advanced Programs</CardTitle>
                <CardDescription className="text-base">Post-Certification Specializations</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground mb-6">
                  For certified graduates ready to build. Dive deep into machine learning, AI development, neural networks, and implementing AI solutions for business.
                </p>
                <ul className="space-y-3">
                  {['Requires Foundation Certification', 'Deep technical specializations', 'Project-based curriculum', 'Career and portfolio development'].map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-white">
                      <ChevronRight className="text-secondary mr-2 h-5 w-5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-6">
                <Button variant="outline" className="w-full border-border hover:bg-white/5 h-12">
                  Coming Soon
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Partners = () => {
  const partners = ['Google', 'Udemy', 'Udacity', 'Circula'];
  return (
    <section id="partners" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl font-semibold text-muted-foreground tracking-wide uppercase">Powered by World-Class Curriculum</h2>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {partners.map((partner) => (
            <div key={partner} className="text-3xl md:text-5xl font-bold tracking-tighter text-white">
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Typing dots animation component
const TypingDots = () => (
  <div className="flex items-center gap-1.5 px-4 py-3">
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        className="w-2 h-2 rounded-full bg-primary/70 block"
        animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
      />
    ))}
  </div>
);

// Animated text that types itself out character by character
const TypewriterText = ({ text, onDone }: { text: string; onDone?: () => void }) => {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
        onDone?.();
      }
    }, 18);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span>
      {displayed}
      {!done && <span className="inline-block w-[2px] h-[1em] bg-primary/80 ml-0.5 align-middle animate-pulse" />}
    </span>
  );
};

type Message = {
  role: 'user' | 'assistant';
  text: string;
  id: number;
  animate?: boolean;
};

type QA = {
  response: string;
  followUps: string[];
};

const KNOWLEDGE: { pattern: RegExp; response: string; followUps: string[] }[] = [
  // Greetings
  {
    pattern: /^(hi|hello|hey|good (morning|afternoon|evening)|howdy|sup|hiya|greetings)[\s!?.]*$/i,
    response: "Hello! Welcome to HigherLand — the road to AI freedom. I'm your personal guide and I know everything about this institute, the programs, and how to get you started. What would you like to explore first?",
    followUps: ["What is HigherLand?", "What will I learn?", "How do I register?"],
  },
  // What is HigherLand
  {
    pattern: /what.*higherland|who.*higherland|about.*higherland|tell me about|what is this|overview|introduce|explain.*site/i,
    response: "HigherLand is a prestigious AI learning institute with one mission: make artificial intelligence accessible to everyone. In just 30 days, we take you from curious to certified — using world-class curriculum from Google, Udemy, Udacity, and other leaders, all structured into a focused, distance-learning journey. We were developed in partnership with Circula Competitions and built around the belief that AI literacy is the most important skill of our generation. This is your road to AI freedom.",
    followUps: ["Who is this for?", "What does the program cover?", "How does certification work?"],
  },
  // Who is it for
  {
    pattern: /who.*for|right.*for me|beginner|no experience|no tech|non-technical|anyone|everybody|background|qualification|prerequisite/i,
    response: "HigherLand is built for everyone — truly. Whether you're a complete beginner who has never written a line of code, a working professional who wants to stay ahead of the AI curve, a student preparing for a future-ready career, or a business owner looking to leverage AI tools — you belong here. No technical background is required. Our curriculum starts from the very beginning and builds you up methodically in 30 days.",
    followUps: ["What will I actually learn?", "How is the learning structured?", "How do I sign up?"],
  },
  // Program duration
  {
    pattern: /how long|duration|month|30 day|thirty day|time.*take|length|weeks|program.*long/i,
    response: "The HigherLand Foundation Program is exactly 30 days long — one month of focused, structured learning. It's designed to be intensive but not overwhelming. You set your own daily study hours to fit around your life. By day 30, you'll have completed the full AI fundamentals curriculum, passed your assessments, and earned your official certification. After that, advanced programs continue the journey.",
    followUps: ["How many hours per day?", "What do I study?", "What is the certification?"],
  },
  // Daily commitment / hours
  {
    pattern: /hours|per day|daily|how much time|time commitment|schedule|how many hours/i,
    response: "HigherLand is designed around real life. There's no fixed daily hour requirement — the program is self-paced, so you decide when and how long you study each day. Most learners find that 1–2 hours a day is enough to complete everything comfortably in 30 days. You can go faster if you're ambitious, or pace yourself more — as long as you complete the program within the cohort window, you're on track.",
    followUps: ["When are the live sessions?", "What will I learn?", "How do I register?"],
  },
  // What you learn / curriculum topics
  {
    pattern: /what.*learn|what.*study|what.*cover|curriculum|course content|topic|subject|module|lesson|teach|material/i,
    response: "The 30-day curriculum covers the full AI fundamentals landscape:\n\n• How AI and machine learning actually work — the concepts behind the technology\n• Practical AI tools you can use right now in any field\n• Prompt engineering — how to communicate with AI systems effectively\n• AI for productivity and workflow automation\n• AI ethics, bias, and responsible use\n• Real-world AI applications across business, health, education, and creative industries\n• Introduction to AI development pathways\n\nAll of this is drawn from curriculum by Google, Udemy, Udacity, and other industry leaders — then organized into HigherLand's unique 30-day learning path.",
    followUps: ["How is the learning structured?", "Who teaches the courses?", "What certification do I get?"],
  },
  // Distance learning / online / flexible
  {
    pattern: /distance|online|remote|flexible|self-paced|virtual|anywhere|location|from home|work from/i,
    response: "HigherLand is entirely distance-based — built for the modern learner who needs flexibility. All your course materials, videos, readings, and assessments are available online, accessible from any device, anywhere in the world. You log in when it suits you, study at your own pace, and move through the modules on your schedule. There are no mandatory fixed class times — except for the optional live instructor conferences, which you can attend or catch up on afterward.",
    followUps: ["What are the live conferences?", "What technology do I need?", "How do I enroll?"],
  },
  // Conferences / live sessions / instructors
  {
    pattern: /conference|instructor|live.*session|live.*class|mentor|support|teacher|tutor|human|1-on-1|one on one|interact/i,
    response: "The live instructor conferences are one of the things that sets HigherLand apart. Throughout your 30-day program, you have access to scheduled live sessions with expert instructors. These are real-time, interactive sessions — not pre-recorded videos. You can ask questions directly, work through challenging topics, share your progress, and get personalized feedback. Think of it as your support system: you're learning independently, but you're never truly alone on the journey.",
    followUps: ["How often are conferences held?", "What happens if I miss a session?", "What will I learn?"],
  },
  // Conference frequency
  {
    pattern: /how often|frequency|how many.*session|weekly|conference.*schedule|miss.*session|catch up/i,
    response: "Instructor conferences are scheduled regularly throughout the 30-day program — typically weekly, with additional sessions available during key learning milestones. If you miss a live session, recordings are made available so you can catch up at your own pace. The goal is to make sure every learner has support no matter their timezone or schedule.",
    followUps: ["What will I learn in the conferences?", "Is the program fully online?", "How do I register?"],
  },
  // Certification
  {
    pattern: /certif|certificate|credential|badge|recognised|recognized|accredit|qualification|proof|diploma/i,
    response: "Upon completing the 30-day program, you receive the official HigherLand AI Certification — a recognized credential backed by our partnership with Circula Competitions and endorsed by our curriculum partners. The certification demonstrates that you've mastered AI fundamentals: the concepts, tools, ethics, and real-world applications. It's more than a badge — it's your verified proof of capability, and the key that unlocks HigherLand's Advanced Programs.",
    followUps: ["What can I do with the certification?", "What comes after?", "How do I register?"],
  },
  // What to do with certification / career outcomes
  {
    pattern: /career|job|work|opportunity|outcome|after.*certif|what.*do.*with|value|benefit|why.*certif|use.*certif/i,
    response: "Your HigherLand AI Certification opens real doors. In today's world, AI literacy is rapidly becoming a baseline expectation across industries — from business and finance to healthcare, education, and the creative fields. With your certification you'll be able to: apply AI tools confidently in your current job, position yourself for emerging AI-adjacent roles, demonstrate genuine competency to employers, and qualify for HigherLand's Advanced Programs where you build even deeper, more specialized skills.",
    followUps: ["Tell me about advanced programs", "What will I learn in the foundation?", "How do I enroll?"],
  },
  // Advanced programs
  {
    pattern: /advanced|next.*level|specializ|after.*foundation|deeper|level.*up|go.*deeper|post.*certif|continue|what.*next/i,
    response: "Advanced Programs are HigherLand's next chapter — available exclusively to Foundation graduates. These are deeper, more specialized tracks for learners who want to go beyond fundamentals and build real technical skills. Programs in development include:\n\n• AI Development — build and deploy AI-powered tools\n• Machine Learning — understand and work with ML models\n• AI for Business — strategy, implementation, and leadership\n• AI Ethics & Policy — governance and responsible AI leadership\n\nThe Foundation Program is your gateway. Complete it, earn your certification, and the advanced journey begins.",
    followUps: ["How do I get started?", "How long is the foundation?", "What partners power this?"],
  },
  // Partners
  {
    pattern: /partner|google|udemy|udacity|circula|curriculum.*from|powered by|backed by|who.*made|developed.*with|collaboration/i,
    response: "HigherLand's curriculum is powered by the world's most respected AI educators:\n\n• Google — industry-leading AI and machine learning content\n• Udemy — practical, skills-focused AI courses\n• Udacity — nanodegree-level AI curriculum\n• Other top platforms — carefully selected for quality and relevance\n\nThe institute itself was developed in partnership with Circula Competitions — bringing academic structure, rigour, and real-world alignment to everything we do. You're not getting one platform's take on AI. You're getting the best of all of them, organized into a single clear path.",
    followUps: ["What topics do I cover?", "How is it structured?", "How do I sign up?"],
  },
  // Circula Competitions specifically
  {
    pattern: /circula|competition|partner.*org|who.*built|who.*founded|who.*behind/i,
    response: "HigherLand was developed in partnership with Circula Competitions — an organization dedicated to building real-world learning experiences and structured academic programs. Their involvement brings credibility, structure, and a competitive spirit to the HigherLand experience. It means the program isn't just content — it's a properly designed educational journey built to produce real outcomes.",
    followUps: ["Tell me about the certification", "What will I learn?", "How do I register?"],
  },
  // How it works / steps / process / journey
  {
    pattern: /how.*work|step|process|journey|path|structure|overview.*program|flow|what.*happen|walk me through/i,
    response: "The HigherLand journey has three clear stages:\n\n1. Enroll & Learn — You register, get full access to your online learning materials, and begin studying at your own pace. The curriculum is organized into clear modules covering every AI fundamental.\n\n2. Attend Conferences — Throughout the 30 days, join live instructor-led sessions. Ask questions, get guidance, and connect with fellow learners. You're supported every step of the way.\n\n3. Get Certified — Complete the program, pass your assessments, and receive your official HigherLand AI Certification. You're now ready for the world — or our Advanced Programs.\n\nIt's that structured, and that achievable.",
    followUps: ["What will I study?", "Who are the instructors?", "How do I register?"],
  },
  // Technology / devices / requirements
  {
    pattern: /device|laptop|computer|phone|tech.*need|require|internet|browser|software|app|download|install/i,
    response: "All you need to learn with HigherLand is an internet connection and a device — laptop, desktop, or tablet. The entire program runs in your browser, so there's nothing to install. Your learning materials, live sessions, and assessments are all accessible from the same online portal. We've kept the technical barrier as low as possible so nothing stands between you and your AI journey.",
    followUps: ["How does distance learning work?", "What will I study?", "How do I register?"],
  },
  // Cost / price / fee / affordable
  {
    pattern: /cost|price|fee|pay|how much|afford|cheap|expensive|value|worth|free|discount|scholarship/i,
    response: "For full pricing and payment options, our registration form has all the details — we've structured it to make HigherLand as accessible as possible. What I can say is this: an AI certification in 2025 is not a luxury, it's a career investment. The skills you gain in 30 days have the potential to transform your professional value for years. Click 'Register Now' to see current enrollment options and secure your spot.",
    followUps: ["How do I register?", "What do I get?", "Tell me about the certification"],
  },
  // Registration / how to sign up
  {
    pattern: /register|enroll|sign up|join|how.*start|get started|apply|form|link|button/i,
    response: "Registering for HigherLand takes just a few minutes. Click any 'Register Now' or 'Start Your Journey' button on this page — they'll take you directly to our enrollment form. Fill in your details, confirm your spot, and you'll receive everything you need to begin your 30-day AI journey. Cohort sizes are intentionally kept small to ensure every learner gets proper instructor support, so don't wait too long.",
    followUps: ["What happens after I register?", "How long is the program?", "What will I learn?"],
  },
  // After registration / what happens next
  {
    pattern: /after.*register|after.*enroll|what.*happen|next step|confirmation|when.*start|start date|cohort|intake/i,
    response: "After you register, you'll receive a confirmation and all the onboarding details by email. You'll get access to the learner portal, your curriculum outline, and the schedule for your first instructor conference. Your 30-day journey begins from your cohort start date. Everything is clearly laid out — you just show up and start learning. We make the beginning as smooth as possible so nothing slows your momentum.",
    followUps: ["How is the learning structured?", "What will I study?", "Tell me about the conferences"],
  },
  // Community / other learners / cohort
  {
    pattern: /community|other.*learner|cohort|classmate|peer|group|network|together|alone/i,
    response: "You won't be learning in isolation. HigherLand brings together a cohort of learners who start the program together — creating a real sense of community and shared momentum. You'll interact with fellow learners during live instructor conferences, share insights, and motivate each other through the 30-day journey. It's the distance learning advantage: flexibility and independence, but with a genuine community around you.",
    followUps: ["Tell me about the live sessions", "How does the program work?", "How do I register?"],
  },
  // What makes HigherLand different / unique / special
  {
    pattern: /different|unique|special|stand out|better than|why.*higherland|why.*choose|why not|compared|advantage|best/i,
    response: "Several things make HigherLand genuinely different:\n\n• Speed with depth — 30 days is short but the curriculum is comprehensive, curated from the world's best platforms\n• Human support — live instructor conferences mean real guidance, not just videos\n• Partnership credibility — built with Circula Competitions and backed by Google, Udemy, Udacity\n• Clear pathway — Foundation certification leads directly to structured Advanced Programs\n• Distance-first design — built for real life, not rigid classroom schedules\n• Accessibility — no technical background required, no location barriers\n\nWe're not another online course. We're a structured institute with a clear outcome: your AI certification.",
    followUps: ["What will I learn?", "How does certification work?", "How do I register?"],
  },
  // AI tools / practical tools
  {
    pattern: /tools|practical|real.*world|use.*today|apply|hands.on|project|exercise|practice/i,
    response: "HigherLand is built around practical application, not just theory. You'll learn to use real AI tools that are transforming industries right now — from AI writing and content tools to automation platforms, image generation, productivity AI, and the foundational concepts behind tools like ChatGPT, Copilot, and others. By the end of 30 days, you won't just understand AI — you'll be using it. That's the HigherLand difference.",
    followUps: ["What else does the curriculum cover?", "How does certification work?", "How do I register?"],
  },
  // Language / English
  {
    pattern: /language|english|taught in|instruction.*language|translate|french|spanish/i,
    response: "HigherLand's program is currently delivered in English. The curriculum materials, instructor conferences, and assessments are all in English. We're working on expanding language support in future cohorts to reach more learners worldwide — because AI freedom should have no language barriers.",
    followUps: ["How does distance learning work?", "What will I learn?", "How do I register?"],
  },
  // Support / help / stuck / questions
  {
    pattern: /stuck|help|question|support.*team|contact|reach.*out|problem|issue|assistance/i,
    response: "If you ever get stuck or have questions, HigherLand has multiple layers of support. During the program, the live instructor conferences are your primary go-to — bring any question, any confusion, and the instructors will work through it with you. Between sessions, you can reach the team through the registration form, and fellow cohort learners are often a great resource too. You are never left to figure things out alone.",
    followUps: ["Tell me about the instructor conferences", "How does the program work?", "How do I register?"],
  },
  // Thank you / nice
  {
    pattern: /thank|thanks|great|awesome|perfect|amazing|helpful|love it|wow/i,
    response: "You're very welcome! That's exactly what I'm here for. If you have any other questions about HigherLand — the program, the curriculum, the certification, or how to get started — just ask. And when you're ready, click 'Register Now' to secure your spot. Your AI journey starts with one step.",
    followUps: ["How do I register?", "Tell me about advanced programs", "What will I learn?"],
  },
];

const getResponse = (text: string): QA => {
  const lower = text.toLowerCase().trim();
  const match = KNOWLEDGE.find(k => k.pattern.test(lower));
  if (match) return { response: match.response, followUps: match.followUps };
  return {
    response: "That's a thoughtful question. I want to make sure I give you the most accurate answer — for anything very specific, our registration form connects you directly with the HigherLand team who can help. In the meantime, is there something about the program structure, curriculum, certification, or how to register that I can walk you through?",
    followUps: ["Walk me through the program", "What will I learn?", "How do I register?"],
  };
};

const STARTER_PROMPTS = [
  { label: "What is HigherLand?" },
  { label: "Who is this program for?" },
  { label: "Walk me through the journey" },
  { label: "What will I learn?" },
  { label: "How is it structured?" },
  { label: "Tell me about the certification" },
  { label: "What makes HigherLand different?" },
  { label: "Tell me about the partners" },
  { label: "What tools will I use?" },
  { label: "How do I register?" },
  { label: "What happens after I register?" },
  { label: "Tell me about advanced programs" },
];

const AIAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: "Hi! I'm your HigherLand guide. I'm here to walk you through everything — the program, curriculum, certification, and more. What would you like to know?", id: 0, animate: true }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [followUps, setFollowUps] = useState<string[]>(["What is HigherLand?", "Who is this for?", "How do I register?"]);
  const [lastAnimatedId, setLastAnimatedId] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const idCounter = useRef(1);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = useCallback((text: string) => {
    if (!text.trim() || isTyping) return;
    const userMsg: Message = { role: 'user', text, id: idCounter.current++, animate: false };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setFollowUps([]);
    setIsTyping(true);

    const delay = 900 + Math.random() * 600;
    setTimeout(() => {
      const { response, followUps: next } = getResponse(text);
      const assistantMsg: Message = { role: 'assistant', text: response, id: idCounter.current++, animate: true };
      setIsTyping(false);
      setMessages(prev => [...prev, assistantMsg]);
      setLastAnimatedId(assistantMsg.id);
      setTimeout(() => setFollowUps(next), response.length * 18 + 200);
    }, delay);
  }, [isTyping]);

  return (
    <section id="assistant" ref={sectionRef} className="py-24 md:py-32 bg-background border-t border-border relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4"
            >
              <Sparkles className="w-4 h-4" />
              Ask Anything
            </motion.div>
            <h2 className="text-3xl md:text-5xl font-bold mb-3 text-white">Your Personal Guide</h2>
            <p className="text-muted-foreground text-lg">Have a question about HigherLand? I know everything about the program.</p>
          </div>

          {/* Chat window */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl overflow-hidden border border-border shadow-[0_0_60px_rgba(201,168,76,0.08)] bg-card"
          >
            {/* Chat header bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-background/60 backdrop-blur-sm">
              <div className="relative flex-shrink-0">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary/80 to-[#F0C040]/60 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-black" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-background" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-none">HigherLand Guide</p>
                <p className="text-xs text-emerald-400 mt-0.5">Online · Ready to help</p>
              </div>
              <div className="ml-auto flex gap-1.5">
                {[0,1,2].map(i => (
                  <div key={i} className={`w-3 h-3 rounded-full ${i===0?'bg-red-500/60':i===1?'bg-yellow-500/60':'bg-green-500/60'}`} />
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="h-[420px] overflow-y-auto p-5 space-y-4 scroll-smooth" style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(201,168,76,0.2) transparent' }}>
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className={`flex items-end gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary/80 to-[#F0C040]/60 flex items-center justify-center flex-shrink-0 mb-0.5">
                        <Bot className="w-4 h-4 text-black" />
                      </div>
                    )}
                    <div className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-primary text-black font-medium rounded-br-sm shadow-[0_2px_20px_rgba(201,168,76,0.25)]'
                        : 'bg-muted/80 text-foreground border border-border/60 rounded-bl-sm'
                    }`}>
                      {msg.role === 'assistant' && msg.animate && msg.id === lastAnimatedId
                        ? <TypewriterText text={msg.text} />
                        : msg.text
                      }
                    </div>
                    {msg.role === 'user' && (
                      <div className="w-7 h-7 rounded-full bg-white/10 border border-border flex items-center justify-center flex-shrink-0 mb-0.5 text-xs text-muted-foreground font-bold">
                        U
                      </div>
                    )}
                  </motion.div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-end gap-2.5 justify-start"
                  >
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary/80 to-[#F0C040]/60 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-black" />
                    </div>
                    <div className="bg-muted/80 border border-border/60 rounded-2xl rounded-bl-sm">
                      <TypingDots />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Follow-up chips */}
            <AnimatePresence>
              {followUps.length > 0 && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-4 pb-3 flex flex-wrap gap-2 border-t border-border/40 pt-3"
                >
                  {followUps.map((fu, i) => (
                    <motion.button
                      key={fu}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.07, duration: 0.25 }}
                      onClick={() => handleSend(fu)}
                      className="text-xs px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary hover:bg-primary/15 hover:border-primary/60 transition-all duration-200 font-medium"
                    >
                      {fu}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <div className="p-4 border-t border-border bg-background/40">
              <form
                onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
                className="flex gap-2"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything about HigherLand..."
                  className="flex-grow bg-card/80 border-border/60 focus-visible:ring-primary/50 h-11 text-sm placeholder:text-muted-foreground/50"
                  disabled={isTyping}
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={isTyping || !input.trim()}
                  className="h-11 w-11 bg-primary text-black hover:bg-primary/85 shrink-0 shadow-[0_0_20px_rgba(201,168,76,0.2)] disabled:opacity-40 transition-all"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Starter prompt chips — visible on all sizes */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-5 flex flex-wrap gap-2 justify-center"
          >
            <p className="w-full text-center text-xs text-muted-foreground/60 mb-1 uppercase tracking-wider">Try asking</p>
            {STARTER_PROMPTS.map((p, i) => (
              <motion.button
                key={p.label}
                initial={{ opacity: 0, y: 6 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.45 + i * 0.06, duration: 0.3 }}
                onClick={() => handleSend(p.label)}
                disabled={isTyping}
                className="text-xs px-3.5 py-2 rounded-full border border-border bg-card hover:border-primary/40 hover:bg-primary/5 hover:text-primary transition-all duration-200 text-muted-foreground disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {p.label}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-primary/10 border-t border-primary/20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Ready for the Future?</h2>
        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          Secure your place in the next cohort. Transform your career in just 30 days.
        </p>
        <Button onClick={() => window.open(JotFormLink, '_blank')} size="lg" className="h-16 px-10 text-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_40px_rgba(201,168,76,0.3)]">
          Register Now
        </Button>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="HigherLand" className="h-8 w-auto grayscale opacity-70" />
            <div>
              <span className="text-lg font-bold text-white block">HigherLand</span>
              <span className="text-xs text-muted-foreground uppercase tracking-widest">The Road to AI Freedom</span>
            </div>
          </div>
          <div className="text-sm text-muted-foreground text-center md:text-right">
            <p>Developed in partnership with Circula Competitions.</p>
            <p className="mt-1">&copy; {new Date().getFullYear()} HigherLand AI Institute. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <Programs />
        <Partners />
        <AIAssistant />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}