import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, ChevronRight, CheckCircle, PlayCircle, BookOpen, GraduationCap, ArrowRight } from 'lucide-react';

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

const AIAssistant = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', text: string }[]>([
    { role: 'assistant', text: "Welcome to HigherLand. I'm your AI guide. How can I help you start your journey to AI freedom today?" }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    // Add user message
    setMessages(prev => [...prev, { role: 'user', text }]);
    setInput("");

    // Simulate thinking delay
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let response = "Great question! For more details, feel free to reach out through our registration form or explore the sections above. I'm here to help guide your HigherLand AI journey.";
      
      if (lowerText.match(/program|long|duration|month/)) {
        response = "The HigherLand AI Fundamentals Program spans just 30 days — a focused, intensive journey designed to take you from AI curious to AI certified. After completion, you can advance into our specialized programs.";
      } else if (lowerText.match(/learn|teach|curriculum|course/)) {
        response = "You'll learn the core fundamentals of artificial intelligence: how AI systems work, practical AI tools, prompt engineering, AI ethics, and real-world applications. Curriculum is curated from leading platforms including Google, Udemy, and Udacity.";
      } else if (lowerText.match(/distance|online|remote|learning/)) {
        response = "HigherLand uses a flexible distance learning model — study at your own pace from anywhere in the world. You'll also have access to live instructor conferences for guided support, Q&A, and mentorship throughout your journey.";
      } else if (lowerText.match(/certif/)) {
        response = "Upon completing the 30-day program, you receive an official HigherLand AI Certification — recognized by our partner institutions. It validates your foundational AI knowledge and opens the door to our advanced programs.";
      } else if (lowerText.match(/register|enroll|sign up|join/)) {
        response = "Registration is simple! Click the 'Register Now' button on the site or visit: https://form.jotform.com/261587635271060 — the form takes just a few minutes and secures your place in the next cohort.";
      } else if (lowerText.match(/partner|google|udemy|udacity|circula/)) {
        response = "HigherLand was developed in partnership with Circula Competitions and draws curriculum from world-class leaders including Google, Udemy, Udacity, and other top AI educators. You get the best of structured learning and real industry knowledge.";
      } else if (lowerText.match(/advanced|next|after/)) {
        response = "After earning your HigherLand AI Certification, you can enroll in our Advanced Programs — deeper specializations covering AI development, machine learning, AI for business, and more. The foundation program is your gateway.";
      } else if (lowerText.match(/conference|instructor|live|session/)) {
        response = "Throughout your 30-day journey, you'll have access to live instructor conferences. These sessions are designed to reinforce your learning, answer questions, and provide mentorship — so you're never alone on your AI journey.";
      }

      setMessages(prev => [...prev, { role: 'assistant', text: response }]);
    }, 600);
  };

  const prompts = [
    "How long is the program?",
    "What will I learn?",
    "How does distance learning work?",
    "What is the certification?",
    "How do I register?",
    "Who are the curriculum partners?",
    "Tell me about advanced programs"
  ];

  return (
    <section id="assistant" className="py-24 md:py-32 bg-background border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Ask Our AI Assistant</h2>
            <p className="text-muted-foreground">Experience the technology you'll be learning to build.</p>
          </div>

          <div className="grid md:grid-cols-[1fr_300px] gap-6 bg-card border border-border rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex flex-col h-[600px]">
              <div className="bg-muted px-6 py-4 border-b border-border flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
                <span className="font-semibold text-white">HigherLand Guide</span>
              </div>
              
              <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto space-y-6">
                <AnimatePresence initial={false}>
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[80%] p-4 rounded-2xl text-sm md:text-base leading-relaxed ${
                        msg.role === 'user' 
                          ? 'bg-primary text-primary-foreground rounded-br-sm' 
                          : 'bg-muted text-foreground border border-border rounded-bl-sm'
                      }`}>
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div className="p-4 bg-background border-t border-border">
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
                  className="flex gap-2"
                >
                  <Input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your question..."
                    className="flex-grow bg-card border-border focus-visible:ring-primary h-12"
                  />
                  <Button type="submit" size="icon" className="h-12 w-12 bg-primary text-primary-foreground shrink-0">
                    <Send className="h-5 w-5" />
                  </Button>
                </form>
              </div>
            </div>

            <div className="border-l border-border bg-muted/30 p-6 hidden md:block">
              <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Suggested Questions</h4>
              <div className="space-y-3">
                {prompts.map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(prompt)}
                    className="w-full text-left text-sm p-3 rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-colors text-muted-foreground hover:text-white"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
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