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
  {
    pattern: /what.*higherland|who.*higherland|about.*higherland|tell me about/i,
    response: "HigherLand is a cutting-edge AI learning institute built on a simple belief — everyone deserves to understand artificial intelligence. We've built a 30-day certified program developed in partnership with Circula Competitions, drawing on curriculum from industry leaders like Google, Udemy, and Udacity. Think of us as your launchpad on the road to AI freedom.",
    followUps: ["Who is this program for?", "What will I learn?", "How do I get certified?"],
  },
  {
    pattern: /who.*for|right.*for me|beginner|experience|background/i,
    response: "HigherLand is designed for everyone — whether you're a complete beginner, a professional wanting to future-proof your career, or a business owner looking to leverage AI. You don't need a technical background. Our curriculum meets you where you are and takes you somewhere powerful.",
    followUps: ["What does the program cover?", "How long does it take?", "Tell me about the certification"],
  },
  {
    pattern: /program|long|duration|month|days|how long/i,
    response: "The Foundation Program runs for exactly 30 days. It's designed to be intensive but manageable — structured daily learning that fits around your life. In one month you'll go from curious to certified. After that, the door opens to our Advanced Programs for those who want to go deeper.",
    followUps: ["What do I study each day?", "What is the certification?", "Tell me about advanced programs"],
  },
  {
    pattern: /learn|teach|curriculum|course|study|cover|topic/i,
    response: "Over 30 days you'll cover the full AI fundamentals stack: how AI and machine learning actually work, practical AI tools you can use today, prompt engineering, AI ethics and responsible use, and real-world applications across industries. The curriculum is curated from Google, Udemy, Udacity and other top platforms — you're getting the best content, organized into a clear learning path.",
    followUps: ["How is learning structured?", "Who teaches the courses?", "What certificate do I receive?"],
  },
  {
    pattern: /distance|online|remote|flexible|study|schedule|pace/i,
    response: "HigherLand is built for real life. All learning is distance-based — you access your materials online, study at your own pace, and fit it around your existing schedule. No commuting, no rigid class times. But you're never alone: we run live instructor conferences throughout the program so you get real human support and guidance whenever you need it.",
    followUps: ["What are the instructor conferences?", "How long are the sessions?", "How do I register?"],
  },
  {
    pattern: /conference|instructor|live|session|mentor|support/i,
    response: "The live conferences are one of HigherLand's most valued features. Throughout your 30-day journey, you join live sessions with expert instructors — these aren't pre-recorded videos. You can ask questions in real time, work through challenging concepts together, and get personalized guidance. It's the human connection that makes the difference between learning and truly understanding.",
    followUps: ["How often are conferences held?", "What will I learn?", "How do I register?"],
  },
  {
    pattern: /certif|certificate|credential|recognition|badge/i,
    response: "Upon completing the 30-day program, you earn an official HigherLand AI Certification. It's backed by our partnership with Circula Competitions and endorsed by our curriculum partners. The certification validates that you've mastered AI fundamentals and are ready for advanced study or real-world application. It's your proof — and your passport to the next level.",
    followUps: ["What comes after certification?", "Tell me about advanced programs", "How do I enroll?"],
  },
  {
    pattern: /advanced|next|after certif|specializ|level up|go deeper/i,
    response: "Once you're certified, the Advanced Programs open up — these are deeper specializations you can pursue at your own pace. We're developing tracks in AI Development, Machine Learning, AI for Business, and AI Ethics Leadership. Foundation is the gateway; the advanced programs are where you build real, deployable skills that transform careers.",
    followUps: ["How do I get to the advanced programs?", "How do I register for Foundation?", "What partners power the curriculum?"],
  },
  {
    pattern: /partner|google|udemy|udacity|circula|curriculum.*from|who.*made/i,
    response: "HigherLand's curriculum is powered by the world's best AI educators. We partner with Google, Udemy, Udacity, and other leading platforms to bring you industry-standard content — then we organize and structure it into our unique 30-day path. The institute itself was developed in collaboration with Circula Competitions, ensuring academic rigour and real-world relevance.",
    followUps: ["What will I learn from these partners?", "How long is the program?", "How do I sign up?"],
  },
  {
    pattern: /register|enroll|sign up|join|how.*start|get started|apply/i,
    response: "Registering takes just a few minutes! Click the 'Register Now' button anywhere on the site, or head straight to our enrollment form. You'll fill in your details, confirm your spot, and receive all the information you need to begin your 30-day journey. Don't wait — cohort sizes are limited to ensure every learner gets proper support.",
    followUps: ["What happens after I register?", "How long is the program?", "What will I learn?"],
  },
  {
    pattern: /cost|price|fee|pay|free|afford/i,
    response: "For full pricing details, please visit our registration form or reach out to us directly — we offer flexible options to make HigherLand accessible. The form has everything you need to make an informed decision. What I can tell you is that the value of an AI certification in today's world far exceeds the investment.",
    followUps: ["How do I register?", "What do I get for my investment?", "Tell me about the certification"],
  },
];

const getResponse = (text: string): QA => {
  const match = KNOWLEDGE.find(k => k.pattern.test(text));
  if (match) return { response: match.response, followUps: match.followUps };
  return {
    response: "That's a great question — and honestly, the best way to get the full picture is to explore the sections on this page, or jump straight into registration where our team can answer any specifics. Is there something particular about the program, curriculum, or certification I can help clarify?",
    followUps: ["Tell me about HigherLand", "What will I learn?", "How do I register?"],
  };
};

const STARTER_PROMPTS = [
  { label: "What is HigherLand?", icon: "?" },
  { label: "Who is this program for?", icon: "?" },
  { label: "Walk me through the journey", icon: "?" },
  { label: "What will I learn?", icon: "?" },
  { label: "How does the certification work?", icon: "?" },
  { label: "Tell me about the partners", icon: "?" },
  { label: "How do I register?", icon: "?" },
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