import { useState, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, Bot } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';
import { publicApi } from '@/lib/api';
import { SectionHeader } from '@/components/ui/section';

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Hidden spam trap: humans never fill it, bots usually do
  const [honeypot, setHoneypot] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    company: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // 1) Save the message to the admin panel backend
    let saved = false;
    try {
      await publicApi.submitContact({ ...formData, website: honeypot });
      saved = true;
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
      console.error('Contact API unreachable:', error);
    }

    // 2) Optional email notification through EmailJS (if configured)
    let emailed = false;
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const emailjsConfigured =
      serviceId && templateId && publicKey &&
      serviceId !== 'your_service_id' &&
      templateId !== 'your_template_id' &&
      publicKey !== 'your_public_key';

    if (emailjsConfigured) {
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            full_name: formData.name,
            email: formData.email,
            whatsapp_number: formData.whatsapp || 'Not provided',
            company_name: formData.company || 'Not provided',
            project_details: formData.message,
            to_name: 'Pixoxiq Team',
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
        title: "Message Sent!",
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({ name: '', email: '', whatsapp: '', company: '', message: '' });
    } else {
      toast({
        title: "Failed to Send",
        description: "Something went wrong. Please try again or contact us directly at info@pixoxiq.com.",
        variant: "destructive",
      });
    }
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section section-alt relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
      <div className="container-site relative z-10">
        <SectionHeader
          stage="08"
          stageLabel="Business Enquiry"
          eyebrow="Start Your Project"
          title="Let's Build"
          highlight="Together"
          description="Ready to transform your product idea into reality? Whether you need OEM manufacturing, ODM solutions, or complete product development — we're here to help."
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Contact Info */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-border bg-surface p-6 sm:p-8">
              <span className="eyebrow">Direct Lines</span>
              <h3 className="heading-editorial mt-5 text-3xl">
                Talk to us
              </h3>

              <div className="mt-8 space-y-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border">
                    <Mail className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <a href="mailto:info@pixoxiq.com" className="text-foreground hover:text-primary transition-colors">
                      info@pixoxiq.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Phone</p>
                    <a href="tel:+919633507369" className="block text-foreground hover:text-primary transition-colors">
                      +91 96335 07369
                    </a>

                    <a href="tel:+917356436944" className="block text-foreground hover:text-primary transition-colors">
                      +91 7356436944
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border">
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Location</p>
                    <a href="https://www.google.com/maps/place/pixoxiq+Innovations+Pvt+Ltd/@10.7742889,76.0438287,17.14z/data=!4m14!1m7!3m6!1s0x3ba7b93e5bf1d0af:0xa9a89e70c7111abe!2spixoxiq+Innovations+Pvt+Ltd!8m2!3d10.7743138!4d76.043856!16s%2Fg%2F11wqy_kk2b!3m5!1s0x3ba7b93e5bf1d0af:0xa9a89e70c7111abe!8m2!3d10.7743138!4d76.043856!16s%2Fg%2F11wqy_kk2b?entry=ttu&g_ep=EgoyMDI2MTAyOC4wIKXMDSoASAFQAw%3D%3D"
                    target='_blank'
                    rel="noopener noreferrer"
                    className='text-foreground hover:text-primary transition-colors cursor-pointer'>
                      Building No: 12/186/I, 12/186/J <br />
                      Road/Street : Marayamkunnu <br />
                      City/Town/Village: Thrithala <br />
                      District : Palakkad<br />
                      PIN Code : 679552<br />
                      State : Kerala<br />
                      Country : India<br />
                      </a>
                  </div>
                </div>

                
              </div>
            </div>

            {/* Quick Stats */}
            <div className="border border-border bg-card p-6 sm:p-8">
              <span className="kicker">Why Partner With Us</span>
              <ul className="mt-6 grid gap-x-5 gap-y-3 sm:grid-cols-2">
                {[
                  'ISO 9001:2015 & TUV Certified',
                  'In-house R&D Department',
                  'Full Manufacturing Units',
                  'Design for Manufacturing (DFM)',
                  'Export to 50+ Countries',
                  'On-time Delivery Guarantee',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm leading-snug text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="border border-border bg-background p-6 sm:p-8 lg:col-span-7 lg:p-12">
            <span className="eyebrow">Project Enquiry</span>
            <h3 className="heading-editorial mt-5 text-3xl md:text-4xl">
              Send us a message
            </h3>
            <p className="mt-4 mb-10 text-sm text-muted-foreground">
              Share a few details about your project and our team will get back to you. Fields marked <span className="text-primary">*</span> are required.
            </p>
            
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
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
              <div>
                <label htmlFor="name" className="field-label">
                  Full Name <span className="text-primary" aria-hidden="true">*</span>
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
                  Email Address <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="field-input"
                  placeholder="john@company.com"
                />
              </div>

              <div>
                <label htmlFor="whatsapp" className="field-label">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  id="whatsapp"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  pattern="^\+?[0-9\s\-]{7,20}$"
                  title="Enter a valid phone number, e.g. +91 ***** *****"
                  autoComplete="tel"
                  className="field-input"
                  placeholder="+91 ***** *****"
                />
              </div>

              <div>
                <label htmlFor="company" className="field-label">
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="field-input"
                  placeholder="Your Company"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="field-label">
                  Project Details <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="field-input resize-y min-h-[140px]"
                  placeholder="Tell us about your project requirements..."
                />
              </div>

              <div className="sm:col-span-2 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">We respect your privacy and never share your details.</p>
              <button
                type="submit"
                aria-live="polite"
                disabled={isSubmitting}
                className="btn-primary w-full sm:w-auto sm:min-w-[200px]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
