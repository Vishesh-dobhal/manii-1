import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useIsMobile } from "@/hooks/use-mobile";

// Example community projects in need of fundraising
const communityProjects = [
  {
    id: 1,
    title: "School Supplies for Local Kids",
    requester: "Maria Lopez",
    description: "Help provide essential school supplies for 30 children in our neighborhood whose families are struggling to afford backpacks, notebooks, and pencils for the new school year.",
    tags: ["Education", "Children", "Back-to-School"],
    imageUrl: "/lovable-uploads/school-supplies.jpg",
    goal: 1200,
    raised: 450,
    link: "/projects/school-supplies"
  },
  {
    id: 2,
    title: "Emergency Rent Assistance",
    requester: "James & Family",
    description: "James lost his job unexpectedly and needs urgent help to cover rent for his family of four this month to avoid eviction.",
    tags: ["Emergency", "Family", "Housing"],
    imageUrl: "/lovable-uploads/rent-assistance.jpg",
    goal: 900,
    raised: 320,
    link: "/projects/rent-assistance"
  },
  {
    id: 3,
    title: "Medical Bills for Anna",
    requester: "Anna K.",
    description: "Anna is recovering from surgery and needs help covering out-of-pocket medical expenses not covered by insurance.",
    tags: ["Medical", "Recovery", "Urgent"],
    imageUrl: "/lovable-uploads/medical-bills.jpg",
    goal: 2500,
    raised: 1100,
    link: "/projects/anna-medical"
  },
  {
    id: 4,
    title: "Community Food Pantry Restock",
    requester: "Neighborhood Volunteers",
    description: "Our local food pantry is running low. Help us restock shelves with healthy staples for families in need.",
    tags: ["Food", "Community", "Volunteers"],
    imageUrl: "/lovable-uploads/food-pantry.jpg",
    goal: 1500,
    raised: 700,
    link: "/projects/food-pantry"
  },
  {
    id: 5,
    title: "Wheelchair Ramp for Mr. Lee",
    requester: "Mr. Lee",
    description: "Mr. Lee recently became wheelchair-bound and needs a ramp installed at his home for safe access.",
    tags: ["Accessibility", "Seniors", "Home Improvement"],
    imageUrl: "/lovable-uploads/wheelchair-ramp.jpg",
    goal: 800,
    raised: 250,
    link: "/projects/wheelchair-ramp"
  }
];

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0);
  const projectsRef = useRef(null);
  const carouselRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const isMobile = useIsMobile();

  const minSwipeDistance = 50;

  useEffect(() => {
    if (isInView && !isHovering) {
      const interval = setInterval(() => {
        setActiveProject(prev => (prev + 1) % communityProjects.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isInView, isHovering]);
  
  useEffect(() => {
    const observer = new window.IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        setIsInView(true);
      } else {
        setIsInView(false);
      }
    }, {
      threshold: 0.2
    });
    
    if (projectsRef.current) {
      observer.observe(projectsRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (touchStart === null || touchEnd === null) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) {
      setActiveProject(prev => (prev + 1) % communityProjects.length);
    } else if (isRightSwipe) {
      setActiveProject(prev => (prev - 1 + communityProjects.length) % communityProjects.length);
    }
  };

  const getCardAnimationClass = (index) => {
    if (index === activeProject) return "scale-100 opacity-100 z-20";
    if (index === (activeProject + 1) % communityProjects.length) return "translate-x-[40%] scale-95 opacity-60 z-10";
    if (index === (activeProject - 1 + communityProjects.length) % communityProjects.length) return "translate-x-[-40%] scale-95 opacity-60 z-10";
    return "scale-90 opacity-0";
  };

  // Helper to show fundraising progress
  const FundProgress = ({ raised, goal }) => {
    const percent = Math.min(100, Math.round((raised / goal) * 100));
    return (
      <div className="mb-2">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Raised: ${raised}</span>
          <span>Goal: ${goal}</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-2 bg-blue-500 rounded-full transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="text-right text-xs text-blue-600 mt-1 font-semibold">{percent}% funded</div>
      </div>
    );
  };
  
  return (
    <section id="projects" ref={projectsRef} className="bg-white py-[50px] w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className={`text-center mb-10 max-w-3xl mx-auto transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            Community Fundraisers
          </div>
          <h2 className="text-3xl font-bold mb-3">
            Projects Seeking Your Support
          </h2>
          <p className="text-gray-600">
            These are real needs from people in our community. Your contribution can make a direct and meaningful impact. Browse, learn more, and help fund a project today!
          </p>
          {isMobile && (
            <div className="flex items-center justify-center mt-4 animate-pulse-slow">
              <div className="flex items-center text-blue-500">
                <ChevronLeft size={16} />
                <p className="text-sm mx-1">Swipe to navigate</p>
                <ChevronRight size={16} />
              </div>
            </div>
          )}
        </div>
        
        <div 
          className="relative h-[550px] overflow-hidden" 
          onMouseEnter={() => setIsHovering(true)} 
          onMouseLeave={() => setIsHovering(false)}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          ref={carouselRef}
        >
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
            {communityProjects.map((project, index) => (
              <div 
                key={project.id} 
                className={`absolute top-0 w-full max-w-md transform transition-all duration-500 ${getCardAnimationClass(index)}`} 
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <Card className="overflow-hidden h-[500px] border border-gray-100 shadow-sm hover:shadow-md flex flex-col">
                  <div 
                    className="relative bg-black p-6 flex items-center justify-center h-48 overflow-hidden"
                    style={{
                      backgroundImage: `url(${project.imageUrl})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className="relative z-10 flex flex-col items-center justify-center">
                      <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                      <div className="w-12 h-1 bg-white mb-2"></div>
                      <p className="text-white/90 text-sm">Requested by {project.requester}</p>
                    </div>
                  </div>
                  
                  <CardContent className="p-6 flex flex-col flex-grow">
                    <div className="mb-4">
                      <h3 className="text-xl font-bold mb-1 text-gray-800 group-hover:text-gray-500 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-500 text-sm font-medium">By {project.requester}</p>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4 flex-grow">{project.description}</p>
                    
                    <FundProgress raised={project.raised} goal={project.goal} />

                    <div className="mt-auto">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag, idx) => (
                          <span 
                            key={idx} 
                            className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs animate-pulse-slow" 
                            style={{ animationDelay: `${idx * 300}ms` }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <Link 
                        href={project.link} 
                        className="text-blue-600 flex items-center hover:underline relative overflow-hidden group font-medium"
                        scroll={true}
                        onClick={() => {
                          if (project.link.startsWith('/')) {
                            window.scrollTo(0, 0);
                          }
                        }}
                      >
                        <span className="relative z-10">View & Support</span>
                        <ArrowRight className="ml-2 w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" />
                        <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
          
          {!isMobile && (
            <>
              <button 
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center text-blue-600 hover:bg-white z-30 shadow-md transition-all duration-300 hover:scale-110" 
                onClick={() => setActiveProject(prev => (prev - 1 + communityProjects.length) % communityProjects.length)}
                aria-label="Previous project"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <button 
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center text-blue-600 hover:bg-white z-30 shadow-md transition-all duration-300 hover:scale-110" 
                onClick={() => setActiveProject(prev => (prev + 1) % communityProjects.length)}
                aria-label="Next project"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
          
          <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center space-x-3 z-30">
            {communityProjects.map((_, idx) => (
              <button 
                key={idx} 
                className={`w-2 h-2 rounded-full transition-all duration-300 ${activeProject === idx ? 'bg-blue-600 w-5' : 'bg-blue-200 hover:bg-blue-300'}`} 
                onClick={() => setActiveProject(idx)}
                aria-label={`Go to project ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;