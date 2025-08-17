import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageCircle, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get In <span className="bg-gradient-primary bg-clip-text text-transparent">Touch</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Let's discuss opportunities and collaborate on exciting projects
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gradient-card backdrop-blur-sm border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="text-center">
                    <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-semibold mb-4">Let's Connect</h3>
                    <p className="text-muted-foreground">
                      I'm always open to discussing new opportunities, projects, or just having a conversation about technology.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card backdrop-blur-sm border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <a 
                    href="mailto:Deepanshumahal011@gmail.com"
                    className="flex items-center space-x-4 p-4 rounded-lg bg-background/50 hover:bg-primary/10 transition-all duration-300 group"
                  >
                    <div className="p-2 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors duration-300">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-sm text-muted-foreground">Deepanshumahal011@gmail.com</p>
                    </div>
                  </a>

                  <a 
                    href="tel:7027838483"
                    className="flex items-center space-x-4 p-4 rounded-lg bg-background/50 hover:bg-primary/10 transition-all duration-300 group"
                  >
                    <div className="p-2 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors duration-300">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-sm text-muted-foreground">+91 7027838483</p>
                    </div>
                  </a>
                </div>

                <div className="mt-8 space-y-4">
                  <Button 
                    className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
                    onClick={() => window.open('mailto:Deepanshumahal011@gmail.com', '_blank')}
                  >
                    <Send className="mr-2 h-5 w-5" />
                    Send Email
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full border-primary/50 hover:bg-primary/10 transition-all duration-300"
                    onClick={() => window.open('tel:7027838483', '_blank')}
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16 text-center">
            <Card className="bg-gradient-card backdrop-blur-sm border-border/50 shadow-card max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4">Available for Opportunities</h3>
                <p className="text-muted-foreground">
                  Currently seeking internships, freelance projects, and full-time opportunities in MERN stack development. 
                  Let's build something amazing together!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;