import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { SectionHeader, StageMark } from '@/components/ui/section';

const faqs = [
  {
    question: 'What services does Pixoxiq Innovations offer?',
    answer: 'We provide comprehensive OEM/ODM services including product ideation, market research, industrial design, R&D engineering (hardware, embedded, and software), prototyping, compliance testing, product housing design, branding, packaging design, 3D visualization, digital marketing setup, and product launch support. We handle the complete journey from concept to market-ready product.',
  },
  {
    question: 'What types of products do you manufacture?',
    answer: 'We specialize in consumer electronics, smart gadgets, audio devices, and IoT products. Our expertise spans across various categories including smart home devices, wearables, audio equipment, connected devices, and custom electronics solutions tailored to client specifications.',
  },
  {
    question: 'What certifications does your company hold?',
    answer: 'Pixoxiq Innovations is ISO 9001:2015 certified for quality management systems and holds TUV certification for product safety. We are also proud contributors to the Make in India and Make in Kerala initiatives, maintaining the highest standards in manufacturing.',
  },
  {
    question: 'What is your minimum order quantity (MOQ)?',
    answer: 'Our MOQ varies depending on the product complexity and manufacturing requirements. For OEM projects, we work with flexible quantities to accommodate startups and established brands alike. Contact us to discuss your specific requirements and we\'ll provide a customized solution.',
  },
  {
    question: 'How long does the product development process take?',
    answer: 'The timeline varies based on product complexity. A typical project from concept to mass production can take 3-6 months. This includes ideation, design, prototyping, testing, and production setup. We offer rapid prototyping services for faster initial validation.',
  },
  {
    question: 'Do you offer design services or only manufacturing?',
    answer: 'We offer complete end-to-end services. Our in-house R&D department handles everything from initial concept development and industrial design to engineering, prototyping, and manufacturing. We can work with your existing designs or create entirely new products from scratch.',
  },
  {
    question: 'What quality control measures do you have in place?',
    answer: 'We implement rigorous quality checks at every stage of production, backed by our ISO 9001:2015 certification. This includes incoming material inspection, in-process quality control, automated testing systems, and final product verification before shipment.',
  },
  {
    question: 'Do you support international clients and exports?',
    answer: 'Yes, we have extensive experience in international exports. As part of the Make in India initiative, we serve clients globally across 50+ countries. We handle all export documentation, compliance requirements, and can arrange shipping to your destination.',
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section relative overflow-hidden">

      <div className="container-site">
        <StageMark stage="06" label="Questions" />
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                className="mb-6 md:mb-8"
                eyebrow="FAQ"
                title="Frequently Asked"
                highlight="Questions"
                description="Find answers to common questions about our services, processes, and capabilities."
              />
              <p className="text-sm text-muted-foreground">Still have questions? We're here to help.</p>
              <a href="#contact" className="link-arrow mt-3">
                Contact Our Team <ArrowRight size={14} />
              </a>
            </div>
          </div>

          <ul className="divide-y divide-border border-y border-border lg:col-span-8">
            {faqs.map((faq, index) => {
              const open = openIndex === index;
              return (
                <li key={index}>
                  <h3>
                    <button
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                    >
                      <span className={`font-editorial text-xl transition-colors md:text-2xl ${open ? 'text-soft-green' : 'text-foreground group-hover:text-soft-green'}`}>
                        {faq.question}
                      </span>
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300 ${open ? 'rotate-180 border-primary text-primary' : 'border-border text-muted-foreground'}`}>
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-12 leading-relaxed text-muted-foreground">{faq.answer}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
