import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Database, Globe, Server } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: Globe,
      skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Responsive Design", "Modern UI/UX"],
      color: "text-blue-400"
    },
    {
      title: "Backend",
      icon: Server,
      skills: ["Node.js", "Express.js", "REST APIs", "Authentication", "Middleware"],
      color: "text-green-400"
    },
    {
      title: "Database",
      icon: Database,
      skills: ["MongoDB", "Mongoose", "Database Design", "Data Modeling"],
      color: "text-orange-400"
    },
    {
      title: "Tools & Others",
      icon: Code2,
      skills: ["Git", "GitHub", "VS Code", "Postman", "npm", "Problem Solving"],
      color: "text-purple-400"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Technical <span className="bg-gradient-primary bg-clip-text text-transparent">Skills</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Technologies and tools I work with
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <Card 
                key={category.title}
                className="bg-gradient-card backdrop-blur-sm border-border/50 shadow-card hover:shadow-glow transition-all duration-300 group"
              >
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="p-3 rounded-lg bg-primary/20 w-fit mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <category.icon className={`h-8 w-8 ${category.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold">{category.title}</h3>
                  </div>
                  
                  <div className="space-y-2">
                    {category.skills.map((skill) => (
                      <Badge 
                        key={skill} 
                        variant="secondary" 
                        className="w-full justify-center py-2 hover:bg-primary/20 transition-colors duration-200"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Card className="bg-gradient-card backdrop-blur-sm border-border/50 shadow-card max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4">MERN Stack Specialization</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Focused on full-stack development with MongoDB, Express.js, React.js, and Node.js. 
                  Experienced in building complete web applications from database design to user interface.
                </p>
                <div className="flex justify-center space-x-4">
                  {['MongoDB', 'Express.js', 'React.js', 'Node.js'].map((tech) => (
                    <Badge key={tech} className="bg-gradient-primary text-primary-foreground px-4 py-2">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;