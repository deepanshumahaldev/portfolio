import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, MapPin } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-primary bg-clip-text text-transparent">Experience</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Professional journey and hands-on learning
            </p>
          </div>

          <Card className="bg-gradient-card backdrop-blur-sm border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row md:items-start md:space-x-6">
                <div className="mb-6 md:mb-0">
                  <div className="p-4 rounded-lg bg-primary/20 w-fit">
                    <Building2 className="h-8 w-8 text-primary" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-semibold mb-2">MERN Stack Developer Intern</h3>
                      <div className="flex items-center text-lg font-medium text-primary mb-2">
                        <Building2 className="h-5 w-5 mr-2" />
                        DNK Media
                      </div>
                    </div>
                    <Badge variant="secondary" className="w-fit">
                      Internship
                    </Badge>
                  </div>

                  <div className="flex items-center text-sm text-muted-foreground mb-6">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>Recent Experience</span>
                  </div>

                  <div className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Gained hands-on experience working with the complete MERN stack ecosystem, 
                      contributing to real-world projects and learning industry best practices.
                    </p>
                    
                    <div>
                      <h4 className="font-semibold mb-3">Key Technologies & Skills Developed:</h4>
                      <div className="flex flex-wrap gap-2">
                        {['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript', 'REST APIs', 'Git', 'Team Collaboration'].map((skill) => (
                          <Badge key={skill} variant="outline" className="border-primary/50">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;