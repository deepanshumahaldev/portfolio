import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail, Phone } from "lucide-react";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-primary opacity-10"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="space-y-8 animate-in fade-in-50 duration-1000">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Deepanshu Mahal
              </span>
            </h1>
            <p className="text-2xl md:text-3xl font-medium text-muted-foreground">
              MERN Stack Developer
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Computer Science Engineering student passionate about building scalable web applications 
              with modern technologies
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              onClick={scrollToContact}
              size="lg" 
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/50 hover:bg-primary/10 transition-all duration-300"
            >
              <Github className="mr-2 h-5 w-5" />
              View Projects
            </Button>
          </div>

          <div className="flex justify-center space-x-6 pt-8">
            <a 
              href="mailto:Deepanshumahal011@gmail.com"
              className="p-3 rounded-full bg-card hover:bg-primary/20 transition-all duration-300 hover:shadow-glow"
            >
              <Mail className="h-6 w-6" />
            </a>
            <a 
              href="tel:7027838483"
              className="p-3 rounded-full bg-card hover:bg-primary/20 transition-all duration-300 hover:shadow-glow"
            >
              <Phone className="h-6 w-6" />
            </a>
            <a 
              href="#"
              className="p-3 rounded-full bg-card hover:bg-primary/20 transition-all duration-300 hover:shadow-glow"
            >
              <Github className="h-6 w-6" />
            </a>
            <a 
              href="#"
              className="p-3 rounded-full bg-card hover:bg-primary/20 transition-all duration-300 hover:shadow-glow"
            >
              <Linkedin className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;