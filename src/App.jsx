import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, ArrowRight, Code2, Globe2, Megaphone, ContactRound, Menu, X, MoveDown, Sparkles, ChevronRight, Github, Linkedin, Mail } from 'lucide-react'
import logo from './assets/hexsonix-logo.png'
import mark from './assets/hexsonix-mark.png'

gsap.registerPlugin(ScrollTrigger)

const services = [
{"num": "01", "title": "Website Development", "tagline": "YOUR BUSINESS DESERVES A POWERFUL DIGITAL PRESENCE.", "description": "Your website is more than just an online presence; it's your digital identity. We create modern, responsive, and high-performing websites that showcase your brand, engage your audience, and turn visitors into customers.", "tags": ["Custom Website Design & Development", "Responsive & Mobile-Friendly Websites", "E-Commerce Website Solutions", "Corporate Websites & Landing Pages", "SEO & Performance Optimization", "Secure & Scalable Solution"], icon: Globe2},
{"num": "02", "title": "Student FYP Package", "tagline": "FROM CLASSROOM IDEAS TO REAL WORLD INNOVATION.", "description": "Have an idea for your final-year project? Let's turn it into something remarkable. We provide technical guidance and development support to help students plan, build, and present their projects with confidence.", "tags": ["Project Planning & Requirement Analysis", "Technology Stack Selection", "System Architecture & Design", "Development & Technical Guidance", "Project Documentation Support", "Testing & Debugging Assistance", "Viva Preparation & Technical Guidance"], icon: Code2},
{"num": "03", "title": "Digital Marketing", "tagline": "MAKE YOUR BRAND VISIBLE. MAKE YOUR BUSINESS GROW.", "description": "In a competitive digital world, visibility matters. We help businesses build a strong online presence through creative marketing strategies that connect brands with the right audience and drive meaningful engagement.", "tags": ["Social Media Management", "Social Media Marketing Campaigns", "Creative Content & Promotional Designs", "Brand Awareness & Engagement Strategies", "Audience Targeting", "Performance Monitoring & Optimization"], icon: Megaphone},
{"num": "04", "title": "Digital Business Cards", "tagline": "NETWORK SMARTER. CONNECT FASTER.", "description": "Make every first impression count with next-generation digital business cards. Share your contact information instantly through NFC technology and QR codes, making professional networking easier, smarter, and more convenient.", "tags": ["NFC-Enabled Digital Business Cards", "QR Code-Based Contact Sharing", "Personalized Digital Card Designs", "Real-Time Contact Detail Updates", "Easy & Instant Information Sharing", "Paperless & Eco-Friendly Networking"], icon: ContactRound}
]
const projects = [{"index": "01", "name": "Innovation-Driven Thinking", "sub": "Exploring modern technologies and fresh ideas."}, {"index": "02", "name": "Solutions That Fit", "sub": "Understanding your goals and delivering solutions around your requirements."}, {"index": "03", "name": "Quality at Every Step", "sub": "Paying attention to performance, usability, and reliability."}, {"index": "04", "name": "Partnership That Matters", "sub": "Building relationships through communication, collaboration, and trust."}]

function App(){
  const sceneRef = useRef(null)
  const portalRef = useRef(null)
  const logoRef = useRef(null)
  const heroCopyRef = useRef(null)
  const scrollLabelRef = useRef(null)
  const introRef = useRef(null)
  const [menuOpen,setMenuOpen] = useState(false)
  const [progress,setProgress] = useState(0)

  useEffect(()=>{
    let ctx = gsap.context(()=>{
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const tl = gsap.timeline({scrollTrigger:{trigger:sceneRef.current,start:'top top',end:'+=190%',scrub:0.65,pin:true,anticipatePin:1,invalidateOnRefresh:true,onUpdate:self=>setProgress(self.progress)}})
      tl.to(heroCopyRef.current,{opacity:0,y:-85,filter:'blur(12px)',duration:0.24},0)
        .to(scrollLabelRef.current,{opacity:0,y:30,duration:0.16},0)
        .to(logoRef.current,{scale:15,opacity:0,rotation:-7,transformOrigin:'50% 48%',ease:'power2.in',duration:0.9},0.08)
        .fromTo(portalRef.current,{clipPath:'circle(0% at 50% 49%)'},{clipPath:'circle(150% at 50% 49%)',ease:'power2.inOut',duration:0.85},0.30)
        .fromTo(introRef.current,{opacity:0,scale:1.22,filter:'blur(18px)'},{opacity:1,scale:1,filter:'blur(0px)',duration:0.5},0.62)
      gsap.utils.toArray('.reveal').forEach(el=>{
        gsap.fromTo(el,{opacity:0,y:65},{opacity:1,y:0,duration:0.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 87%',once:true}})
      })
    })
    return ()=>ctx.revert()
  },[])

  const navigate = (id)=>{setMenuOpen(false);document.querySelector(id)?.scrollIntoView({behavior:'smooth'})}

  return <div className="site-root">
    <header className="nav-bar">
      <a href="#top" className="brand" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}}><img src={mark} alt=""/><span>HEXSONIX<span className="brand-dot">.</span></span></a>
      <nav className={menuOpen?'nav-links open':'nav-links'} aria-label="Main navigation">
        <button onClick={()=>navigate('#about')}>About us</button><button onClick={()=>navigate('#services')}>What we do</button><button onClick={()=>navigate('#work')}>Why Hexsonix</button>
        <button className="nav-cta" onClick={()=>navigate('#contact')}>Let's talk <ArrowUpRight size={15}/></button>
      </nav>
      <button className="menu-toggle" onClick={()=>setMenuOpen(v=>!v)} aria-label={menuOpen?'Close menu':'Open menu'}>{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <section className="scroll-scene" ref={sceneRef} id="top" aria-label="Welcome to HEXSONIX">
      <div className="hero-surface">
        <div className="hero-topline" ref={heroCopyRef}><span className="hero-eyebrow"><span className="pulse"/> THE FUTURE IS UNDER CONSTRUCTION</span><h1>Smart tech solutions. <em>Built for growth.</em></h1></div>
        <img className="hero-logo" ref={logoRef} src={logo} alt="HEXSONIX company logo" />
        <div className="hero-bottom" ref={scrollLabelRef}><span>INNOVATE. BUILD. EVOLVE.</span><span className="scroll-prompt">SCROLL TO EXPLORE <MoveDown size={18}/></span><span>EST. FOR WHAT'S NEXT</span></div>
      </div>
      <div className="portal" ref={portalRef}>
        <div className="portal-grid"/><div className="portal-glow glow-a"/><div className="portal-glow glow-b"/>
        <div className="portal-content" ref={introRef}>
          <span className="section-eyebrow"><Sparkles size={15}/> WELCOME TO HEXSONIX</span>
          <h2>Smart tech solutions.<br/><span>Built for growth.</span></h2>
          <p>We transform ideas into impactful digital experiences. From powerful websites and innovative software solutions to digital marketing and smart networking, we help businesses and individuals move forward with technology.</p>
          <button className="primary-button" onClick={()=>navigate('#about')}>Discover HEXSONIX <ArrowUpRight size={18}/></button>
        </div>
        <div className="portal-corner">A DIFFERENT KIND OF SOFTWARE COMPANY <span>↗</span></div>
      </div>
      <div className="scroll-meter" style={{opacity:progress>.03&&progress<.98?1:0}}><span style={{transform:`scaleY(${progress})`}}/></div>
    </section>

    <main>
      <section className="about section-wrap" id="about">
        <div className="section-caption reveal"><span className="caption-number">01 / THE COMPANY</span><span className="caption-rule"/></div>
        <div className="about-layout"><div className="reveal"><span className="small-heading">ABOUT HEXSONIX</span><h2 className="large-heading">We don't just build technology. <span>We build possibilities.</span></h2></div><div className="about-description reveal"><p>At Hexsonix, we believe every great innovation starts with an idea.</p><p>We are a technology-driven startup passionate about transforming ideas into meaningful digital solutions. Through software development, creative digital strategies, and innovative technologies, we help businesses strengthen their digital presence and individuals turn their ambitions into reality.</p><p>Driven by creativity, collaboration, and a passion for technology, we aim to make digital experiences smarter, simpler, and more impactful.</p><p>Our journey is just beginning, and we're here to build what's next.</p><a href="#services" className="text-link">See what we can do <ArrowUpRight size={18}/></a></div></div>
        </section>

      <section className="services-section" id="services"><div className="section-wrap"><div className="section-caption reveal"><span className="caption-number">02 / WHAT WE DO</span><span className="caption-rule"/></div><div className="services-heading reveal"><div><span className="small-heading">OUR SERVICES</span><h2 className="large-heading">Technology that works <span>for your vision.</span></h2></div><div className="services-intro"><p>From building your online presence to bringing innovative ideas to life, Hexsonix delivers digital solutions designed to help you grow, connect, and succeed.</p><p>We combine creativity, technology, and practical thinking to transform your needs into meaningful digital experiences.</p></div></div><div className="services-grid">{services.map(item=><article className="service-card reveal" key={item.num}><div className="service-head"><item.icon size={25} strokeWidth={1.5}/><span>{item.num}</span></div><div><h3>{item.title}</h3><h4>{item.tagline}</h4><p>{item.description}</p></div><div className="offerings"><h4>What We Offer:</h4><ul>{item.tags.map(t=><li key={t}>{t}</li>)}</ul></div></article>)}</div></div></section>

      <section className="work-section section-wrap" id="work"><div className="section-caption reveal"><span className="caption-number">03 / OUR MINDSET</span><span className="caption-rule"/></div><div className="reveal"><span className="small-heading">WHY HEXSONIX?</span><h2 className="large-heading">Your vision deserves <span>the right technology partner.</span></h2><p className="why-intro">We bring together technical thinking, creative problem-solving, and a genuine commitment to understanding your needs.</p></div><div className="work-grid">{projects.map(p=><article className={`work-card why-card ${p.index === "01" || p.index === "04" ? "project-indigo" : "project-blue"} reveal`} key={p.index}><div className="work-card-top"><span>{p.index} / OUR PHILOSOPHY</span><ArrowUpRight/></div><div className="work-shape"><img src={mark} alt=""/></div><div className="work-card-bottom"><h3>{p.name}</h3><p>{p.sub}</p></div></article>)}</div></section>

      <section className="statement"><div className="statement-inner reveal"><span className="section-eyebrow">OUR BELIEF</span><h2>Technology should<br/>feel like <i>magic.</i><br/>And work like <i>science.</i></h2><div className="statement-line"><span>THAT'S THE HEXSONIX WAY.</span><span>✳</span></div></div></section>

      <section className="contact section-wrap" id="contact"><div className="section-caption reveal"><span className="caption-number">04 / LET'S CONNECT</span><span className="caption-rule"/></div><div className="contact-layout reveal"><div><span className="small-heading">GOT SOMETHING IN MIND?</span><h2 className="large-heading">Let's create<br/><span>something big.</span></h2><p>The next great idea could start with a simple hello.</p></div><a className="contact-orb" href="mailto:hello@hexsonix.com?subject=Let's%20build%20something" aria-label="Email HEXSONIX"><ArrowUpRight size={38}/><span>LET'S TALK</span></a></div><footer className="footer"><div className="footer-brand"><img src={mark} alt=""/><span>HEXSONIX</span></div><span>ENGINEERED FOR WHAT'S NEXT.</span><div><a href="mailto:hello@hexsonix.com">GET IN TOUCH <Mail size={15}/></a><a href="#top" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}}>BACK TO TOP ↑</a></div></footer></section>
    </main>
  </div>
}
export default App
