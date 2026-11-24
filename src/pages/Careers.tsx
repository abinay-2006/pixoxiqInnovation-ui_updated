import { useCallback, useEffect, useRef, useState } from 'react';
import { 
  MapPin, 
  Clock, 
  ArrowUpRight, 
  ArrowLeft,
  ArrowRight,
  Users, 
  Lightbulb, 
  Heart, 
  Rocket,
  GraduationCap,
  Coffee,
  Briefcase,
  Globe,
  Shield,
  Zap,
  Send,
  Loader2,
  CheckCircle,
  XCircle,
  Hourglass,
  Star,
  CalendarClock,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { toast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';
import { accountApi, publicApi, type ApiMyApplication, type ApplicationStatus } from '@/lib/api';
import { useVacancies } from '@/hooks/use-site-content';
import { useAuth, useAuthGate } from '@/context/AuthContext';

interface Job {
  id: string;
  title: string;
  location: string;
  type: string;
  mode: string;
  department: string;
  experience: string;
  salary?: string;
  description: string;
  requirements: string[];
}

// Shown only when the admin backend cannot be reached. Live vacancies are managed in the admin panel.
const fallbackJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Electronics Engineer',
    location: 'Kerala, India',
    type: 'Full-time',
    mode: 'On-site',
    department: 'Engineering',
    experience: '5+ years',
    description: 'Lead the design and development of consumer electronics products, from concept to production. Work with cross-functional teams to deliver innovative solutions.',
    requirements: [
      'B.Tech/M.Tech in Electronics or related field',
      '5+ years experience in product development',
      'Proficiency in circuit design and PCB layout',
      'Experience with analog and digital design',
      'Knowledge of EMC/EMI compliance',
    ],
  },
  {
    id: '2',
    title: 'Embedded Software Developer',
    location: 'Kerala, India',
    type: 'Full-time',
    mode: 'Hybrid',
    department: 'Software',
    experience: '3+ years',
    description: 'Develop firmware for IoT devices and consumer electronics. Work with hardware teams to bring smart products to life.',
    requirements: [
      'B.Tech in Computer Science or Electronics',
      '3+ years embedded development experience',
      'Proficiency in C/C++ for embedded systems',
      'Experience with ARM Cortex, ESP32, STM32',
      'Knowledge of RTOS and communication protocols',
    ],
  },
  {
    id: '3',
    title: 'Quality Assurance Specialist',
    location: 'Kerala, India',
    type: 'Full-time',
    mode: 'On-site',
    department: 'Quality',
    experience: '3+ years',
    description: 'Ensure product quality through rigorous testing and quality control processes. Drive continuous improvement initiatives.',
    requirements: [
      'B.Tech in relevant engineering discipline',
      '3+ years QA experience in electronics manufacturing',
      'Knowledge of ISO 9001:2015 standards',
      'Experience with testing equipment and procedures',
      'Six Sigma certification preferred',
    ],
  },
  {
    id: '4',
    title: 'PCB Design Engineer',
    location: 'Kerala, India',
    type: 'Full-time',
    mode: 'On-site',
    department: 'Engineering',
    experience: '3+ years',
    description: 'Design multi-layer PCBs for complex consumer electronics. Optimize designs for manufacturability and cost.',
    requirements: [
      'B.Tech in Electronics or related field',
      '3+ years PCB design experience',
      'Proficiency in Altium Designer or similar',
      'Knowledge of high-speed design principles',
      'Experience with DFM and DFA',
    ],
  },
  {
    id: '5',
    title: 'Production Manager',
    location: 'Kerala, India',
    type: 'Full-time',
    mode: 'On-site',
    department: 'Operations',
    experience: '7+ years',
    description: 'Oversee manufacturing operations, manage production teams, and ensure on-time delivery of quality products.',
    requirements: [
      'B.Tech with MBA preferred',
      '7+ years manufacturing management experience',
      'Experience with lean manufacturing principles',
      'Strong leadership and communication skills',
      'Knowledge of ERP systems',
    ],
  },
  {
    id: '6',
    title: 'Industrial Designer',
    location: 'Kerala, India',
    type: 'Full-time',
    mode: 'Hybrid',
    department: 'Design',
    experience: '4+ years',
    description: 'Create beautiful, functional product designs that delight users. Lead the visual and ergonomic aspects of product development.',
    requirements: [
      'Degree in Industrial Design or Product Design',
      '4+ years consumer product design experience',
      'Proficiency in SolidWorks, Rhino, or similar',
      'Strong portfolio of manufactured products',
      'Knowledge of materials and manufacturing processes',
    ],
  },
  {
    id: '7',
    title: 'IoT Solutions Architect',
    location: 'Kerala, India',
    type: 'Full-time',
    mode: 'Hybrid',
    department: 'Software',
    experience: '5+ years',
    description: 'Design and architect end-to-end IoT solutions including device firmware, cloud infrastructure, and mobile applications.',
    requirements: [
      'B.Tech/M.Tech in Computer Science or related',
      '5+ years IoT development experience',
      'Experience with AWS IoT, Azure IoT, or similar',
      'Strong understanding of security best practices',
      'Full-stack development capabilities',
    ],
  },
  {
    id: '8',
    title: 'Supply Chain Coordinator',
    location: 'Kerala, India',
    type: 'Full-time',
    mode: 'On-site',
    department: 'Operations',
    experience: '3+ years',
    description: 'Manage component sourcing, vendor relationships, and inventory to ensure smooth production operations.',
    requirements: [
      'Degree in Supply Chain or Business Administration',
      '3+ years electronics supply chain experience',
      'Strong negotiation and vendor management skills',
      'Experience with ERP and inventory systems',
      'Knowledge of import/export regulations',
    ],
  },
];

const benefits = [
  {
    icon: Heart,
    title: 'Health & Wellness',
    description: 'Comprehensive health insurance for you and your family, plus wellness programs.',
  },
  {
    icon: GraduationCap,
    title: 'Learning & Growth',
    description: 'Continuous learning opportunities, certifications, and career development programs.',
  },
  {
    icon: Coffee,
    title: 'Work-Life Balance',
    description: 'Flexible working hours, remote options, and generous paid time off.',
  },
  {
    icon: Rocket,
    title: 'Innovation Time',
    description: 'Dedicated time for personal projects and exploring new technologies.',
  },
  {
    icon: Globe,
    title: 'Global Exposure',
    description: 'Work on products exported to 50+ countries and collaborate with international clients.',
  },
  {
    icon: Shield,
    title: 'Job Security',
    description: 'Stable employment with a growing company backed by strong industry presence.',
  },
];

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description: 'We encourage creative thinking and celebrate new ideas that push boundaries.',
  },
  {
    icon: Users,
    title: 'Collaborative Spirit',
    description: 'We believe the best work happens when diverse minds come together.',
  },
  {
    icon: Zap,
    title: 'Excellence Always',
    description: 'We take pride in our craft and strive for excellence in everything we do.',
  },
  {
    icon: Briefcase,
    title: 'Ownership Mindset',
    description: 'We empower our team to take ownership and make impactful decisions.',
  },
];

const MAX_RESUME_BYTES = 5 * 1024 * 1024;

// Same hiring stages the admin moves a candidate through
const STAGES: ApplicationStatus[] = ['reviewing', 'shortlisted', 'interview', 'hired'];

const STATUS_STYLES: Record<ApplicationStatus, { label: string; hint: string; icon: typeof Hourglass; className: string }> = {
  reviewing: { label: 'Reviewing', hint: 'Our team is reviewing your application.', icon: Hourglass, className: 'bg-sky-500/15 text-sky-400 border-sky-500/30' },
  shortlisted: { label: 'Shortlisted', hint: "You've been shortlisted. Check your email for next steps.", icon: Star, className: 'bg-amber-500/15 text-amber-400 border-amber-500/30' },
  interview: { label: 'Interview', hint: 'You are in the interview stage.', icon: CalendarClock, className: 'bg-violet-500/15 text-violet-400 border-violet-500/30' },
  hired: { label: 'Hired', hint: 'Congratulations, welcome to the team!', icon: CheckCircle, className: 'bg-primary/15 text-primary border-primary/30' },
  rejected: { label: 'Not selected', hint: "Thank you for applying. We won't be moving forward this time.", icon: XCircle, className: 'bg-red-500/15 text-destructive border-red-500/30' },
};

// Reviewing → Shortlisted → Interview → Hired progress bar
const StageProgress = ({ status }: { status: ApplicationStatus }) => {
  const current = STAGES.indexOf(status);
  return (
    <ol className="flex items-center gap-1.5 mt-3" aria-label="Application progress">
      {STAGES.map((stage, i) => {
        const done = current >= i;
        return (
          <li key={stage} className="flex-1 min-w-0">
            <div className={`h-1.5 rounded-full ${done ? 'bg-primary' : 'bg-border'}`} />
            <p className={`mt-1 text-[10px] sm:text-xs truncate ${i === current ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
              {STATUS_STYLES[stage].label}
            </p>
          </li>
        );
      })}
    </ol>
  );
};

// The logged-in visitor's applications and their status
const MyApplications = ({ items, loading }: { items: ApiMyApplication[]; loading: boolean }) => (
  <div className="mb-8 border border-border bg-card p-6">
    <h3 className="heading-editorial text-3xl">My Applications</h3>
    {loading ? (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="w-4 h-4 animate-spin" /> Loading your applications…
      </div>
    ) : items.length === 0 ? (
      <p className="text-sm text-muted-foreground">You haven't applied for any job yet.</p>
    ) : (
      <ul className="divide-y divide-border">
        {items.map((app) => {
          const status = STATUS_STYLES[app.status] ?? STATUS_STYLES.reviewing;
          return (
            <li key={app.id} className="py-4">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-medium truncate">{app.position}</p>
                  <p className="text-xs text-muted-foreground">
                    Applied {new Date(app.appliedAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
                <span className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${status.className}`}>
                  <status.icon className="w-3.5 h-3.5" />
                  {status.label}
                </span>
              </div>
              {app.status !== 'rejected' && <StageProgress status={app.status} />}
              <p className="text-xs text-muted-foreground mt-2">{status.hint}</p>
            </li>
          );
        })}
      </ul>
    )}
  </div>
);

const CareersPage = () => {
  const gate = useAuthGate();
  const { user, token } = useAuth();
  const [myApps, setMyApps] = useState<ApiMyApplication[]>([]);
  const [myAppsLoading, setMyAppsLoading] = useState(false);

  const loadMyApps = useCallback(() => {
    if (!token) return setMyApps([]);
    setMyAppsLoading(true);
    accountApi
      .applications(token)
      .then(setMyApps)
      .catch(() => setMyApps([]))
      .finally(() => setMyAppsLoading(false));
  }, [token]);

  useEffect(() => {
    loadMyApps();
  }, [loadMyApps]);

  const { data: liveJobs, isLoading: jobsLoading, isError: jobsError } = useVacancies();
  const jobs: Job[] = liveJobs ?? (jobsError ? fallbackJobs : []);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const resumeInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    position: '',
    experience: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);

    // 1) Save the application to the admin panel backend
    let saved = false;
    try {
      const vacancy = jobs.find((j) => j.title === formData.position);
      await publicApi.submitApplication({
        ...formData,
        resume: resumeFile ?? undefined,
        vacancyId: liveJobs ? vacancy?.id : undefined,
        website: honeypot,
      }, token);
      saved = true;
      loadMyApps();
    } catch (error) {
      // fetch throws TypeError when the server is unreachable; anything else is a validation error
      if (!(error instanceof TypeError)) {
        toast({
          title: "Please check the form",
          description: (error as Error).message,
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }
      console.error('Applications API unreachable:', error);
    }

    // 2) Optional email notification through EmailJS (separate credentials for careers)
    let emailed = false;
    const serviceId = import.meta.env.VITE_EMAILJS_CAREERS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_CAREERS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_CAREERS_PUBLIC_KEY;
    const emailjsConfigured =
      serviceId && templateId && publicKey &&
      serviceId !== 'your_careers_service_id' &&
      templateId !== 'your_careers_template_id' &&
      publicKey !== 'your_careers_public_key';

    if (emailjsConfigured) {
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            full_name: formData.name,
            email: formData.email,
            phone: formData.phone,
            linkedin_url: formData.linkedin || 'Not provided',
            resume_url: !resumeFile ? 'Not provided' : saved ? `Uploaded: ${resumeFile.name} (view in admin panel)` : `${resumeFile.name} (upload failed, please request it from the candidate)`,
            position: formData.position,
            experience: formData.experience,
            cover_letter: formData.message || 'No additional message',
            to_name: 'Pixoxiq HR Team',
          },
          publicKey
        );
        emailed = true;
      } catch (error) {
        console.error('EmailJS Error:', error);
      }
    }

    if (saved || emailed) {
      toast({
        title: "Application Submitted!",
        description: "We'll review your application and get back to you soon.",
      });
      setFormData({ name: '', email: '', phone: '', linkedin: '', position: '', experience: '', message: '' });
      setResumeFile(null);
      if (resumeInputRef.current) resumeInputRef.current.value = '';
      setSelectedJob(null);
    } else {
      toast({
        title: "Failed to Submit",
        description: "Something went wrong. Please try again or email us directly at careers@pixoxiq.com",
        variant: "destructive",
      });
    }
    setIsSubmitting(false);
  };

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (file) {
      const okType = /\.(pdf|docx|jpe?g|png|webp)$/i.test(file.name);
      if (!okType || file.size > MAX_RESUME_BYTES) {
        toast({
          title: okType ? "File too large" : "Unsupported file",
          description: okType ? "Resume must be 5 MB or smaller." : "Upload a PDF, DOCX, JPG, PNG or WEBP file.",
          variant: "destructive",
        });
        e.target.value = '';
        setResumeFile(null);
        return;
      }
    }
    setResumeFile(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleApplyClick = (jobId: string, jobTitle: string) => {
    setSelectedJob(jobId);
    setFormData({ ...formData, position: jobTitle });
    document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} aria-hidden="true" />
        <div className="absolute inset-0 grid-bg opacity-50" aria-hidden="true" />

        <div className="container-site relative">
          <Link to="/" className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle transition-colors hover:text-soft-green">
            <ArrowLeft size={15} />
            Back to Home
          </Link>

          <div className="mt-14 max-w-4xl">
            <span className="eyebrow">Join Our Team</span>
            <h1 className="heading-xl mt-6 text-balance">
              Build the future of <span className="font-editorial italic text-soft-green">electronics</span> with us
            </h1>
            <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <p className="lead max-w-xl text-pretty">
                Join a team of innovators, engineers and makers shaping the future of consumer electronics.
                We're always looking for people who share our passion for excellence.
              </p>
              <a href="#positions" className="btn-primary shrink-0">
                View Open Positions
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
          <div className="rule-green mt-16" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b border-border bg-surface py-12 md:py-16">
        <div className="container-site">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              { value: '50+', label: 'Team Members' },
              { value: '8', label: 'Departments' },
              { value: '50+', label: 'Countries Served' },
              { value: '500+', label: 'Products Launched' },
            ].map((stat, index) => (
              <div key={index} className="border-l border-border px-5 first:border-l-0 md:px-8">
                <div className="font-editorial text-4xl text-foreground md:text-5xl">{stat.value}</div>
                <div className="mt-2 text-[11px] uppercase tracking-[0.16em] text-subtle">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="section relative overflow-hidden">
        
        <div className="container-site relative z-10">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <span className="eyebrow mb-4">Our Culture</span>
              <h2 className="heading-editorial">
                What Drives <span className="italic text-soft-green">Us</span>
              </h2>
            </div>
            <p className="lead max-w-sm">
              Our values shape everything we do - from how we design products to how we treat each other.
            </p>
          </div>

          <div className="grid gap-x-14 md:grid-cols-2">
            {values.map((value, index) => (
              <div key={index} className="group grid grid-cols-[3.4rem_1fr] gap-5 border-t border-border py-8">
                <span className="font-editorial text-4xl italic leading-none text-subtle transition-colors duration-300 group-hover:text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <span className="flex items-center gap-3">
                    <value.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">{value.title}</h3>
                  </span>
                  <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section section-alt relative overflow-hidden">
        
        <div className="container-site relative z-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <span className="eyebrow mb-4">Benefits & Perks</span>
                <h2 className="heading-editorial">
                  Why You'll <span className="italic text-soft-green">Love</span> Working Here
                </h2>
                <p className="lead mt-6">
                  We believe in taking care of our team. Here's what you can expect when you join us.
                </p>
                <span className="mt-8 block h-px w-16 bg-primary" aria-hidden="true" />
              </div>
            </div>
            <ul className="lg:col-span-8">
              {benefits.map((benefit, index) => (
                <li key={index} className="group grid grid-cols-[auto_1fr] items-start gap-5 border-t border-border py-6 last:border-b md:gap-7">
                  <span className="flex h-11 w-11 items-center justify-center border border-border text-primary transition-colors duration-300 group-hover:border-primary">
                    <benefit.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">{benefit.title}</h3>
                    <p className="mt-1.5 max-w-xl text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section id="positions" className="section relative overflow-hidden">
        
        <div className="container-site relative z-10">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow mb-4">Open Positions</span>
              <h2 className="heading-editorial">
                Find Your <span className="italic text-soft-green">Role</span>
              </h2>
            </div>
            <p className="lead max-w-sm">
              Explore our current openings and find the perfect opportunity to grow your career.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {jobsLoading &&
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="border border-border bg-card p-6 animate-pulse">
                  <div className="h-5 w-24 rounded-full bg-secondary mb-3" />
                  <div className="h-6 w-2/3 rounded bg-secondary mb-3" />
                  <div className="h-4 w-1/2 rounded bg-secondary" />
                </div>
              ))}
            {!jobsLoading && jobs.length === 0 && (
              <div className="border border-border bg-card p-10 text-center">
                <Briefcase className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-display text-xl font-semibold mb-2">No open positions right now</h3>
                <p className="text-muted-foreground">
                  We're always happy to meet talented people — send us an open application below.
                </p>
              </div>
            )}
            {jobs.map((job) => (
              <div
                key={job.id}
                className="border border-border bg-card"
              >
                <div 
                  className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer"
                  onClick={() => setSelectedJob(selectedJob === job.id ? null : job.id)}
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="border border-primary/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                        {job.department}
                      </span>
                      <span className="border border-border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-subtle">
                        {job.experience}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {job.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase size={14} />
                        {job.mode}
                      </span>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!gate(e, '/careers#apply-form')) return;
                      handleApplyClick(job.id, job.title);
                    }}
                    className="btn-secondary shrink-0"
                  >
                    Apply Now
                    <ArrowUpRight size={16} />
                  </button>
                </div>
                
                {/* Expanded Content */}
                <div className={`overflow-hidden transition-all duration-300 ${selectedJob === job.id ? 'max-h-96' : 'max-h-0'}`}>
                  <div className="px-6 pb-6 pt-2 border-t border-border/50">
                    <p className="text-muted-foreground mb-4">
                      {job.description}
                    </p>
                    <h4 className="font-display font-semibold text-foreground mb-3">Requirements:</h4>
                    <ul className="space-y-2">
                      {job.requirements.map((req, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="apply-form" className="section section-alt relative overflow-hidden">
        
        <div className="container-site relative z-10">
          <div className="max-w-2xl mx-auto">
            <div className="mb-12">
              <span className="eyebrow mb-4">
                Apply Now
              </span>
              <h2 className="heading-editorial mb-6">
                Start Your <span className="italic text-soft-green">Journey</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Fill out the form below and we'll get back to you within 48 hours.
              </p>
            </div>

            {user && <MyApplications items={myApps} loading={myAppsLoading} />}

            <div className="border border-border bg-background p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="text"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="field-label">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="field-input"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="field-label">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="field-input"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="field-label">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="field-input"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label htmlFor="experience" className="field-label">
                      Years of Experience *
                    </label>
                    <select
                      id="experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      required
                      className="field-input"
                    >
                      <option value="">Select experience</option>
                      <option value="0-1">0-1 years</option>
                      <option value="1-3">1-3 years</option>
                      <option value="3-5">3-5 years</option>
                      <option value="5-7">5-7 years</option>
                      <option value="7+">7+ years</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="position" className="field-label">
                    Position Applying For *
                  </label>
                  <select
                    id="position"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    required
                    className="field-input"
                  >
                    <option value="">Select position</option>
                    {jobs.map((job) => (
                      <option key={job.id} value={job.title}>{job.title}</option>
                    ))}
                    <option value="Open Application">Open Application</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="linkedin" className="field-label">
                    LinkedIn Profile (Optional)
                  </label>
                  <input
                    type="url"
                    id="linkedin"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    className="field-input"
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>

                <div>
                  <label htmlFor="resume" className="field-label">
                    Resume / CV (optional)
                  </label>
                  <input
                    ref={resumeInputRef}
                    type="file"
                    id="resume"
                    name="resume"
                    accept=".pdf,.docx,.jpg,.jpeg,.png,.webp,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/jpeg,image/png,image/webp"
                    onChange={handleResumeChange}
                    className="w-full border-0 border-b border-border bg-transparent py-3 text-sm text-foreground file:mr-4 file:border-0 file:bg-primary file:px-4 file:py-2 file:text-xs file:font-semibold file:text-primary-foreground focus:border-primary focus:outline-none"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    {resumeFile ? `Selected: ${resumeFile.name}` : 'PDF, DOCX, JPG, PNG or WEBP — max 5 MB'}
                  </p>
                </div>

                <div>
                  <label htmlFor="message" className="field-label">
                    Cover Letter / Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="field-input resize-none"
                    placeholder="Tell us about yourself and why you'd be a great fit..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Submit Application
                    </>
                  )}
                </button>

                <p className="text-center text-sm text-muted-foreground">
                  By submitting, you agree to our privacy policy and consent to being contacted about career opportunities.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      

      <Footer />
    </main>
  );
};

export default CareersPage;
