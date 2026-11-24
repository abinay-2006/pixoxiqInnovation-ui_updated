import { MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthGate } from '@/context/AuthContext';

const jobs = [
  {
    title: 'Embedded Software Developer',
    location: 'Hybrid',
    type: 'Full-time',
    department: 'Software',
  },
  {
    title: 'Quality Assurance Specialist',
    location: 'On-site',
    type: 'Full-time',
    department: 'Quality',
  },
  {
    title: 'PCB Design Engineer',
    location: 'On-site',
    type: 'Full-time',
    department: 'Engineering',
  },
  {
    title: 'Production Manager',
    location: 'On-site',
    type: 'Full-time',
    department: 'Operations',
  },
  {
    title: 'Graphic Designer',
    location: 'On-site',
    type: 'Full-time',
    department: 'Design',
  },
];

const Careers = () => {
  const gate = useAuthGate();
  const navigate = useNavigate();
  return (
    <section id="careers" className="section section-alt relative overflow-hidden">
      {/* Background Pattern */}

      <div className="container-site relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="eyebrow mb-4">
            Careers
          </span>
          <h2 className="heading-lg mb-5">
            Join Our <span className="text-primary">Team</span>
          </h2>
          <p className="lead max-w-2xl mx-auto">
            Be part of a team that's shaping the future of electronics manufacturing. 
            We're always looking for talented individuals who share our passion for innovation.
          </p>
        </div>

        {/* Jobs List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {jobs.map((job, index) => (
            <div
              key={index}
              className="group glass-card rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover-lift cursor-pointer"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                    {job.department}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                  {job.title}
                </h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {job.type}
                  </span>
                </div>
              </div>
              <button
                onClick={(e) => gate(e, '/careers#apply-form') && navigate('/careers#apply-form')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-transparent text-foreground font-medium text-sm transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
                Apply Now
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Open Application */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Don't see a role that fits? We'd still love to hear from you.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            Send Open Application →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Careers;
