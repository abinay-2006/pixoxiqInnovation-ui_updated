import { Reveal, SectionHeader } from '@/components/ui/section';

// This section deliberately contains no client quotations: only claims already
// documented in our own company, service and certification content.
const principles = [
  {
    number: '01',
    title: 'One partner, every stage',
    text: 'In-house R&D, industrial design, firmware, prototyping, manufacturing and export — one accountable team from first sketch to finished product.',
  },
  {
    number: '02',
    title: 'Quality built into the process',
    text: 'ISO 9001:2015 certified systems with incoming, in-process and final inspection checks at every stage of production.',
  },
  {
    number: '03',
    title: 'Designed for manufacturing',
    text: 'DFM-led engineering, tooling support and material selection keep cost, reliability and time-to-market under control from day one.',
  },
  {
    number: '04',
    title: 'Made in India, built for the world',
    text: 'Export-ready production with documentation and compliance support for partners across 50+ countries.',
  },
];

const Testimonials = () => (
  <section id="testimonials" className="section surface-light relative">
    <div className="container-site">
      <SectionHeader
        stage="05"
        stageLabel="The Case"
        eyebrow="Why PIXOXIQ"
        title="The case for"
        highlight="working with us"
        description="No borrowed praise — just the practical capabilities that make PIXOXIQ a different kind of manufacturing partner."
      />

      <ul className="grid gap-px bg-border sm:grid-cols-2">
        {principles.map((item, index) => (
          <Reveal as="li" key={item.number} index={index % 2}>
            <article className="group h-full bg-background p-8 transition-colors duration-300 hover:bg-card md:p-12">
              <div className="flex items-start justify-between gap-6">
                <span className="font-editorial text-5xl text-subtle transition-colors group-hover:text-primary">{item.number}</span>
                <span className="mt-3 h-px w-12 bg-primary" />
              </div>
              <h3 className="heading-editorial mt-8 text-[clamp(1.8rem,3vw,2.6rem)]">{item.title}</h3>
              <p className="lead mt-4 max-w-lg">{item.text}</p>
            </article>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default Testimonials;
