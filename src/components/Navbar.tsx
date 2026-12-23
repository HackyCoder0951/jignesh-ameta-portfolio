import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Menu, X, Github, Linkedin, ChevronDown } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Blog", path: "/blog" },
  { name: "Docs", path: "/docs" },
];

const professionalLinks = [
  { name: "Role Profiles", path: "/roles" },
  { name: "Experience", path: "/experience" },
];

const educationLinks = [
  { name: "Education", path: "/education" },
  { name: "Certifications", path: "/certifications" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isProfessionalActive = professionalLinks.some((link) => link.path === pathname);
  const isEducationActive = educationLinks.some((link) => link.path === pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-lg"
          : "bg-transparent"
        }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="https://github.com/HackyCoder0951"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl font-bold italic gradient-text hover:opacity-80 transition-opacity cursor-pointer flex-shrink-0"
          >
            @_Hacky_Coder
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5 lg:gap-6">
            <NavLink
              to="/"
              end
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
              activeClassName="text-foreground"
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </NavLink>

            <DropdownMenu>
              <DropdownMenuTrigger
                className={`flex items-center gap-1 text-sm font-medium transition-colors outline-none ${
                  isProfessionalActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Professional Profile
                <ChevronDown className="h-3.5 w-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="bg-card border-border/50">
                {professionalLinks.map((link) => (
                  <DropdownMenuItem key={link.name} asChild>
                    <Link to={link.path} className="cursor-pointer">
                      {link.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                className={`flex items-center gap-1 text-sm font-medium transition-colors outline-none ${
                  isEducationActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Education
                <ChevronDown className="h-3.5 w-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="bg-card border-border/50">
                {educationLinks.map((link) => (
                  <DropdownMenuItem key={link.name} asChild>
                    <Link to={link.path} className="cursor-pointer">
                      {link.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {navLinks.slice(1).map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
                activeClassName="text-foreground"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </NavLink>
            ))}
          </div>

          {/* Desktop Social + CTA */}
          <div className="hidden md:flex items-center gap-4 flex-shrink-0">
            <a
              href="https://github.com/HackyCoder0951"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/jignesh-ameta-621772134/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <ThemeToggle />
            <Button variant="default" size="sm" asChild>
              <Link to="/projects">View Work</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className="p-2 text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/50 bg-background/95 backdrop-blur-xl animate-fade-in">
            <div className="flex flex-col gap-4">
              <NavLink
                to="/"
                end
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-left text-foreground font-medium py-2 hover:text-primary transition-colors"
                activeClassName="text-primary"
              >
                Home
              </NavLink>

              <div className="py-1">
                <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Professional Profile</p>
                <div className="flex flex-col gap-3 pl-2">
                  {professionalLinks.map((link) => (
                    <NavLink
                      key={link.name}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-left text-foreground font-medium hover:text-primary transition-colors"
                      activeClassName="text-primary"
                    >
                      {link.name}
                    </NavLink>
                  ))}
                </div>
              </div>

              <div className="py-1">
                <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Education</p>
                <div className="flex flex-col gap-3 pl-2">
                  {educationLinks.map((link) => (
                    <NavLink
                      key={link.name}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-left text-foreground font-medium hover:text-primary transition-colors"
                      activeClassName="text-primary"
                    >
                      {link.name}
                    </NavLink>
                  ))}
                </div>
              </div>

              {navLinks.slice(1).map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-left text-foreground font-medium py-2 hover:text-primary transition-colors"
                  activeClassName="text-primary"
                >
                  {link.name}
                </NavLink>
              ))}

              <div className="flex gap-4 pt-4 border-t border-border/50">
                <a
                  href="https://github.com/HackyCoder0951"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/jignesh-ameta-621772134/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
