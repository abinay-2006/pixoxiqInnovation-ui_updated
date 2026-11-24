import { 
  Cpu, 
  Settings, 
  Layers, 
  Zap, 
  Shield, 
  Package,
  PenTool,
  Code,
  Smartphone,
  TestTube,
  Palette,
  Truck,
  LucideIcon
} from 'lucide-react';

export interface ServiceFeature {
  title: string;
  description: string;
  icon?: string;
}

export interface ServiceStat {
  value: string;
  label: string;
  description?: string;
}

export interface ServiceSection {
  type: 'hero' | 'feature-left' | 'feature-right' | 'feature-center' | 'stats' | 'process' | 'deliverables' | 'cta';
  title?: string;
  subtitle?: string;
  description?: string;
  features?: ServiceFeature[];
  stats?: ServiceStat[];
  image?: string;
  gradient?: string;
}

export interface ServiceData {
  id: string;
  slug: string;
  icon: LucideIcon;
  title: string;
  shortDescription: string;
  tagline: string;
  heroSubtitle: string;
  features: string[];
  sections: ServiceSection[];
  relatedServices: string[];
}

export const servicesData: ServiceData[] = [
  {
    id: 'oem-manufacturing',
    slug: 'oem-manufacturing',
    icon: Cpu,
    title: 'OEM Manufacturing',
    shortDescription: 'Full-scale production of consumer electronics based on your specifications.',
    tagline: 'Your Design. Our Excellence.',
    heroSubtitle: 'World-class manufacturing infrastructure delivering precision-engineered electronics at scale',
    features: ['PCB Assembly', 'Component Sourcing', 'Mass Production'],
    sections: [
      {
        type: 'hero',
        title: 'OEM Manufacturing',
        subtitle: 'Your Design. Our Excellence.',
        description: 'Transform your product designs into reality with our state-of-the-art manufacturing facilities. We deliver precision, quality, and scale.',
      },
      {
        type: 'feature-right',
        title: 'Precision at Scale',
        subtitle: 'Built for excellence',
        description: 'Our ISO 9001:2015 certified facilities house advanced SMT lines, automated assembly systems, and rigorous quality control processes. Every product that leaves our factory meets the highest international standards.',
        image: '/Images/OEM/OEM1.jpg',
        features: [
          { title: 'Advanced SMT Lines', description: 'High-speed surface mount technology for precise component placement' },
          { title: 'Automated Assembly', description: 'Robotic assembly systems ensuring consistency across millions of units' },
          { title: 'Quality Control', description: '100% inspection with AOI, X-ray, and functional testing' },
        ],
      },
      {
        type: 'stats',
        stats: [
          { value: '1M+', label: 'Units/Month', description: 'Production capacity' },
          { value: '99.8%', label: 'Quality Rate', description: 'First-pass yield' },
          { value: '24/7', label: 'Operations', description: 'Round-the-clock production' },
          { value: '50+', label: 'Countries', description: 'Export destinations' },
        ],
      },
      {
        type: 'feature-left',
        title: 'End-to-End Production',
        subtitle: 'From components to packaged products',
        description: 'We handle the complete manufacturing process - from PCB assembly and component mounting to final assembly, testing, and packaging. Your products are export-ready when they leave our facility.',
        image: '/Images/OEM/OEM2.jpg',
        features: [
          { title: 'PCB Assembly', description: 'Multi-layer PCB assembly with lead-free soldering' },
          { title: 'Box Build Assembly', description: 'Complete product assembly including enclosures' },
          { title: 'Testing & QC', description: 'Comprehensive functional and safety testing' },
          { title: 'Packaging', description: 'Custom packaging solutions ready for retail or export' },
        ],
      },
      {
        type: 'feature-center',
        title: 'Supply Chain Excellence',
        subtitle: 'Strategic sourcing, reliable delivery',
        description: 'Our established relationships with global component suppliers ensure competitive pricing and reliable supply. We manage inventory, logistics, and just-in-time delivery to optimize your operations.',
      },
      {
        type: 'process',
        title: 'Our Manufacturing Process',
        features: [
          { title: 'Design Review', description: 'DFM analysis and optimization for manufacturability' },
          { title: 'Prototype Run', description: 'Small batch production for validation' },
          { title: 'Pilot Production', description: 'Process refinement and quality benchmarking' },
          { title: 'Mass Production', description: 'Full-scale manufacturing with continuous improvement' },
          { title: 'Quality Assurance', description: 'Multi-stage inspection and testing' },
          { title: 'Packaging & Shipping', description: 'Export-ready products delivered globally' },
        ],
      },
      {
        type: 'deliverables',
        title: 'What You Get',
        features: [
          { title: 'Production Reports', description: 'Detailed manufacturing and quality reports' },
          { title: 'Traceability', description: 'Full component and batch traceability' },
          { title: 'Certifications', description: 'Product compliance documentation' },
          { title: 'Warranty Support', description: 'Post-production support and warranty handling' },
        ],
      },
      {
        type: 'cta',
        title: 'Ready to Scale Your Production?',
        description: 'Partner with us to bring your electronics to market with confidence. Our team is ready to discuss your manufacturing requirements.',
      },
    ],
    relatedServices: ['odm-solutions', 'quality-assurance', 'global-export'],
  },
  {
    id: 'odm-solutions',
    slug: 'odm-solutions',
    icon: Settings,
    title: 'ODM Solutions',
    shortDescription: 'End-to-end product development from concept to market.',
    tagline: 'From Idea to Reality.',
    heroSubtitle: 'Complete product development partner transforming concepts into market-ready electronics',
    features: ['Product Design', 'Engineering', 'Manufacturing'],
    sections: [
      {
        type: 'hero',
        title: 'ODM Solutions',
        subtitle: 'From Idea to Reality.',
        description: 'We don\'t just manufacture - we innovate. Our ODM services take your concept from napkin sketch to mass-market product.',
      },
      {
        type: 'feature-right',
        title: 'Complete Product Development',
        subtitle: 'Your vision, our expertise',
        description: 'Our multidisciplinary team of industrial designers, hardware engineers, and software developers work together to create products that stand out in the market.',
        image: '/Images/ODM/ODM1.jpg',
        features: [
          { title: 'Industrial Design', description: 'Beautiful, functional product aesthetics' },
          { title: 'Hardware Engineering', description: 'Robust electronic design and PCB development' },
          { title: 'Software & Firmware', description: 'Embedded systems and companion apps' },
        ],
      },
      {
        type: 'stats',
        stats: [
          { value: '500+', label: 'Products', description: 'Successfully launched' },
          { value: '3-6', label: 'Months', description: 'Typical development cycle' },
          { value: '100%', label: 'In-House', description: 'Design to manufacturing' },
          { value: '50+', label: 'Engineers', description: 'Dedicated R&D team' },
        ],
      },
      {
        type: 'feature-left',
        title: 'Market-Ready Products',
        subtitle: 'Designed for success',
        description: 'We understand market dynamics. Our products are designed not just for functionality but for commercial success - optimized for manufacturing cost, user experience, and market appeal.',
        image: '/Images/ODM/ODM2.jpg',
        features: [
          { title: 'Market Research', description: 'Understanding your target audience and competition' },
          { title: 'DFM Optimization', description: 'Designs optimized for cost-effective manufacturing' },
          { title: 'Compliance Ready', description: 'Products designed to meet global certifications' },
          { title: 'Brand Integration', description: 'Custom branding and packaging solutions' },
        ],
      },
      {
        type: 'process',
        title: 'ODM Development Journey',
        features: [
          { title: 'Discovery', description: 'Understanding your vision, market, and requirements' },
          { title: 'Concept Design', description: 'Industrial design and initial engineering concepts' },
          { title: 'Detailed Engineering', description: 'Hardware, firmware, and mechanical design' },
          { title: 'Prototyping', description: 'Functional prototypes for validation' },
          { title: 'Compliance Testing', description: 'Certification and regulatory approval' },
          { title: 'Production Launch', description: 'Mass manufacturing and market entry' },
        ],
      },
      {
        type: 'cta',
        title: 'Have a Product Idea?',
        description: 'Let\'s turn your vision into a market-ready product. Share your concept with us and we\'ll show you the path to success.',
      },
    ],
    relatedServices: ['oem-manufacturing', 'industrial-design', 'iot-development'],
  },
  {
    id: 'iot-development',
    slug: 'iot-development',
    icon: Layers,
    title: 'IoT Product Development',
    shortDescription: 'Smart connected devices with cloud integration and mobile connectivity.',
    tagline: 'Connect Everything.',
    heroSubtitle: 'Building the future of connected devices with seamless cloud integration',
    features: ['Cloud Integration', 'Firmware Dev', 'App Development'],
    sections: [
      {
        type: 'hero',
        title: 'IoT Development',
        subtitle: 'Connect Everything.',
        description: 'Create smart, connected products that seamlessly integrate with the digital world. From sensors to cloud, we build complete IoT ecosystems.',
      },
      {
        type: 'feature-right',
        title: 'End-to-End IoT Solutions',
        subtitle: 'Hardware meets cloud',
        description: 'Our IoT expertise spans the entire stack - from low-power sensor nodes to scalable cloud backends. We create products that are secure, reliable, and ready for the connected future.',
        image: '/Images/LOT/LOT1.jpg',
        features: [
          { title: 'Sensor Integration', description: 'Environmental, motion, biometric, and industrial sensors' },
          { title: 'Wireless Connectivity', description: 'WiFi, BLE, Zigbee, LoRa, NB-IoT, and cellular' },
          { title: 'Cloud Platform', description: 'AWS, Azure, or custom cloud infrastructure' },
        ],
      },
      {
        type: 'stats',
        stats: [
          { value: '10M+', label: 'Devices', description: 'Connected worldwide' },
          { value: '99.9%', label: 'Uptime', description: 'Cloud reliability' },
          { value: '<50ms', label: 'Latency', description: 'Real-time response' },
          { value: '5+ Years', label: 'Battery Life', description: 'Low-power designs' },
        ],
      },
      {
        type: 'feature-left',
        title: 'Smart Device Firmware',
        subtitle: 'Intelligent edge computing',
        description: 'Our firmware engineers create robust, secure embedded software that brings intelligence to the edge. From RTOS to bare-metal, we optimize for performance and power efficiency.',
        image: '/Images/LOT/LOT2.jpg',
        features: [
          { title: 'RTOS Development', description: 'FreeRTOS, Zephyr, and custom real-time systems' },
          { title: 'OTA Updates', description: 'Secure over-the-air firmware updates' },
          { title: 'Edge AI', description: 'On-device machine learning and inference' },
          { title: 'Security', description: 'Hardware security modules and encrypted communications' },
        ],
      },
      {
        type: 'feature-center',
        title: 'Mobile & Web Applications',
        subtitle: 'Beautiful interfaces for your devices',
        description: 'Complete companion apps for iOS, Android, and web. Real-time device control, data visualization, user management, and analytics dashboards.',
      },
      {
        type: 'process',
        title: 'IoT Development Process',
        features: [
          { title: 'Requirements Analysis', description: 'Define connectivity, features, and scale requirements' },
          { title: 'Architecture Design', description: 'System architecture for device, cloud, and apps' },
          { title: 'Hardware Development', description: 'Sensor integration and wireless module design' },
          { title: 'Firmware & Cloud', description: 'Parallel development of device and backend' },
          { title: 'App Development', description: 'Mobile and web application creation' },
          { title: 'Integration Testing', description: 'End-to-end system validation and security audit' },
        ],
      },
      {
        type: 'cta',
        title: 'Ready to Build Smart Products?',
        description: 'From smart home devices to industrial IoT solutions, we have the expertise to bring your connected product to life.',
      },
    ],
    relatedServices: ['embedded-engineering', 'software-development', 'odm-solutions'],
  },
  {
    id: 'industrial-design',
    slug: 'industrial-design',
    icon: PenTool,
    title: 'Industrial Design',
    shortDescription: 'Product shape development, ergonomics, and aesthetic design.',
    tagline: 'Design That Delights.',
    heroSubtitle: 'Creating products that are as beautiful as they are functional',
    features: ['3D Modeling', 'Ergonomics', 'Aesthetics'],
    sections: [
      {
        type: 'hero',
        title: 'Industrial Design',
        subtitle: 'Design That Delights.',
        description: 'Great products start with great design. Our industrial designers create products that users love to hold, use, and show off.',
      },
      {
        type: 'feature-right',
        title: 'Form Meets Function',
        subtitle: 'Beauty with purpose',
        description: 'Our design philosophy balances aesthetics with usability. Every curve, surface, and detail is crafted to enhance both the visual appeal and user experience.',
        image: '/Images/Industrial/Industrial1.jpg',
        features: [
          { title: 'User Research', description: 'Understanding how people interact with products' },
          { title: 'Ergonomic Design', description: 'Comfortable, intuitive product forms' },
          { title: 'CMF Design', description: 'Color, material, and finish specifications' },
        ],
      },
      {
        type: 'stats',
        stats: [
          { value: '200+', label: 'Products', description: 'Designed and launched' },
          { value: '15+', label: 'Awards', description: 'Design recognitions' },
          { value: '100%', label: 'CAD Ready', description: 'Manufacturing-ready files' },
          { value: '3D', label: 'Prototyping', description: 'In-house rapid prototyping' },
        ],
      },
      {
        type: 'feature-left',
        title: 'Design for Manufacturing',
        subtitle: 'Beautiful and buildable',
        description: 'Our designers work closely with manufacturing engineers to ensure every design is optimized for production. We consider tooling, materials, and assembly from day one.',
        image: '/Images/Industrial/Industrial2.jpg',
        features: [
          { title: 'DFM Analysis', description: 'Design optimized for cost-effective production' },
          { title: 'Material Selection', description: 'ABS, PC, metal, and specialty materials' },
          { title: 'Tooling Design', description: 'Injection mold and die-cast tool design' },
          { title: 'Finish Specification', description: 'Paint, texture, plating, and printing specs' },
        ],
      },
      {
        type: 'process',
        title: 'Design Process',
        features: [
          { title: 'Brief & Research', description: 'Understanding brand, users, and market context' },
          { title: 'Concept Sketches', description: 'Exploring multiple design directions' },
          { title: '3D Development', description: 'Detailed CAD modeling and refinement' },
          { title: 'Prototype & Test', description: '3D printed models for validation' },
          { title: 'Engineering Handoff', description: 'Manufacturing-ready documentation' },
        ],
      },
      {
        type: 'deliverables',
        title: 'Design Deliverables',
        features: [
          { title: '3D CAD Files', description: 'SolidWorks, STEP, and IGES formats' },
          { title: 'Renders', description: 'Photorealistic product visualizations' },
          { title: 'Technical Drawings', description: '2D manufacturing specifications' },
          { title: 'CMF Specs', description: 'Complete color and finish documentation' },
        ],
      },
      {
        type: 'cta',
        title: 'Let\'s Design Something Amazing',
        description: 'Ready to create a product that stands out? Our design team is excited to bring your vision to life.',
      },
    ],
    relatedServices: ['odm-solutions', 'branding-packaging', 'rapid-prototyping'],
  },
  {
    id: 'embedded-engineering',
    slug: 'embedded-engineering',
    icon: Code,
    title: 'Embedded Engineering',
    shortDescription: 'Firmware development, microcontroller selection, and protocol integration.',
    tagline: 'Intelligence Inside.',
    heroSubtitle: 'Creating the brain of your electronic products with robust embedded systems',
    features: ['Firmware', 'Protocols', 'Power Optimization'],
    sections: [
      {
        type: 'hero',
        title: 'Embedded Engineering',
        subtitle: 'Intelligence Inside.',
        description: 'The firmware is the soul of your product. Our embedded engineers create reliable, efficient, and secure software that brings hardware to life.',
      },
      {
        type: 'feature-right',
        title: 'Firmware Excellence',
        subtitle: 'Code that powers products',
        description: 'From 8-bit microcontrollers to powerful ARM processors, our team has deep expertise across the embedded landscape. We write code that\'s efficient, maintainable, and rock-solid.',
        image: '/Images/Embedded/EMP1.jpg',
        features: [
          { title: 'MCU Expertise', description: 'STM32, ESP32, Nordic, PIC, AVR, and more' },
          { title: 'RTOS Development', description: 'FreeRTOS, Zephyr, ThreadX implementations' },
          { title: 'Bare Metal', description: 'Optimized low-level programming' },
        ],
      },
      {
        type: 'stats',
        stats: [
          { value: '1000+', label: 'Projects', description: 'Firmware delivered' },
          { value: '50+', label: 'MCU Platforms', description: 'Supported architectures' },
          { value: '<1μA', label: 'Sleep Current', description: 'Ultra-low power designs' },
          { value: '10+ Years', label: 'Longevity', description: 'Field-proven reliability' },
        ],
      },
      {
        type: 'feature-left',
        title: 'Connectivity & Protocols',
        subtitle: 'Speak every language',
        description: 'Modern products need to communicate. We implement industry-standard protocols and custom communication systems that ensure reliable data exchange.',
        image: '/Images/Embedded/EMP2.jpg',
        features: [
          { title: 'Wireless', description: 'BLE, WiFi, Zigbee, LoRa, NB-IoT, LTE' },
          { title: 'Wired', description: 'USB, UART, SPI, I2C, CAN, Ethernet' },
          { title: 'Industrial', description: 'Modbus, MQTT, CoAP, OPC-UA' },
          { title: 'Custom Protocols', description: 'Proprietary communication systems' },
        ],
      },
      {
        type: 'feature-center',
        title: 'Power Optimization',
        subtitle: 'Years of battery life',
        description: 'Battery-powered products demand efficient firmware. We optimize every instruction cycle, implement intelligent power management, and achieve industry-leading battery life.',
      },
      {
        type: 'process',
        title: 'Development Process',
        features: [
          { title: 'Architecture Design', description: 'System design and MCU selection' },
          { title: 'Driver Development', description: 'Peripheral and sensor drivers' },
          { title: 'Application Layer', description: 'Business logic and features' },
          { title: 'Protocol Integration', description: 'Communication stack implementation' },
          { title: 'Testing & Debug', description: 'Unit tests, integration tests, and debugging' },
          { title: 'Documentation', description: 'Code documentation and user manuals' },
        ],
      },
      {
        type: 'cta',
        title: 'Need Firmware Expertise?',
        description: 'Whether it\'s a new product or improving existing firmware, our embedded team is ready to help.',
      },
    ],
    relatedServices: ['iot-development', 'software-development', 'rapid-prototyping'],
  },
  {
    id: 'software-development',
    slug: 'software-development',
    icon: Smartphone,
    title: 'Software Development',
    shortDescription: 'Mobile apps, web applications, and cloud backend systems.',
    tagline: 'Apps That Engage.',
    heroSubtitle: 'Creating beautiful, intuitive applications that connect users to your products',
    features: ['Mobile Apps', 'Web Apps', 'Cloud Backend'],
    sections: [
      {
        type: 'hero',
        title: 'Software Development',
        subtitle: 'Apps That Engage.',
        description: 'Your product deserves a companion app that\'s as polished as the hardware. We create beautiful, intuitive applications for iOS, Android, and web.',
      },
      {
        type: 'feature-right',
        title: 'Mobile Excellence',
        subtitle: 'Native & cross-platform',
        description: 'Our mobile team creates apps that users love. Whether native iOS/Android or cross-platform, we deliver smooth, responsive experiences.',
        image: '/Images/SoftWareDev/SoftWareDev1.jpg',
        features: [
          { title: 'iOS Development', description: 'Swift and SwiftUI native apps' },
          { title: 'Android Development', description: 'Kotlin and Jetpack Compose native apps' },
          { title: 'Cross-Platform', description: 'React Native and Flutter solutions' },
        ],
      },
      {
        type: 'stats',
        stats: [
          { value: '100+', label: 'Apps', description: 'Deployed to stores' },
          { value: '4.8★', label: 'Average', description: 'App store rating' },
          { value: '1M+', label: 'Downloads', description: 'Combined user base' },
          { value: '99%', label: 'Crash-Free', description: 'App stability' },
        ],
      },
      {
        type: 'feature-left',
        title: 'Cloud & Backend',
        subtitle: 'Scalable infrastructure',
        description: 'Robust backend systems that scale with your success. Real-time data sync, user management, analytics, and device fleet management.',
        image: '/Images/SoftWareDev/SoftWareDev2.jpg',
        features: [
          { title: 'Cloud Services', description: 'AWS, Google Cloud, Azure deployment' },
          { title: 'API Development', description: 'RESTful and GraphQL API design' },
          { title: 'Database', description: 'SQL, NoSQL, and time-series databases' },
          { title: 'DevOps', description: 'CI/CD, monitoring, and auto-scaling' },
        ],
      },
      {
        type: 'feature-center',
        title: 'Web Applications',
        subtitle: 'Dashboards & admin panels',
        description: 'Powerful web applications for device management, analytics dashboards, and admin panels. Built with modern frameworks for speed and reliability.',
      },
      {
        type: 'process',
        title: 'Development Process',
        features: [
          { title: 'UX Design', description: 'User research and interface design' },
          { title: 'Architecture', description: 'System design and tech stack selection' },
          { title: 'Development', description: 'Agile sprints with regular demos' },
          { title: 'Testing', description: 'Automated testing and QA' },
          { title: 'Deployment', description: 'Store submission and cloud deployment' },
          { title: 'Maintenance', description: 'Updates, monitoring, and support' },
        ],
      },
      {
        type: 'cta',
        title: 'Need an App for Your Product?',
        description: 'Let\'s create a digital experience that complements your hardware perfectly.',
      },
    ],
    relatedServices: ['iot-development', 'embedded-engineering', 'branding-packaging'],
  },
  {
    id: 'rapid-prototyping',
    slug: 'rapid-prototyping',
    icon: Zap,
    title: 'Rapid Prototyping',
    shortDescription: 'Quick turnaround 3D-printed models and functional prototypes.',
    tagline: 'Ideas Made Real. Fast.',
    heroSubtitle: 'Validate your concepts in days, not months, with our rapid prototyping services',
    features: ['3D Printing', 'Functional Models', 'Quick Iteration'],
    sections: [
      {
        type: 'hero',
        title: 'Rapid Prototyping',
        subtitle: 'Ideas Made Real. Fast.',
        description: 'Don\'t wait months to validate your concept. Our rapid prototyping services deliver functional prototypes in days.',
      },
      {
        type: 'feature-right',
        title: '3D Printing Excellence',
        subtitle: 'Multiple technologies',
        description: 'Our in-house 3D printing facility offers multiple technologies to match your prototype requirements - from concept models to functional parts.',
        image: '/Images/Rapid/Rapid1.jpg',
        features: [
          { title: 'FDM Printing', description: 'Fast, cost-effective concept models' },
          { title: 'SLA/DLP Resin', description: 'High-detail, smooth surface finish' },
          { title: 'SLS Nylon', description: 'Functional, durable parts' },
        ],
      },
      {
        type: 'stats',
        stats: [
          { value: '24-72h', label: 'Turnaround', description: 'Typical delivery time' },
          { value: '0.05mm', label: 'Resolution', description: 'Print accuracy' },
          { value: '50+', label: 'Materials', description: 'Available options' },
          { value: '1000+', label: 'Prototypes', description: 'Delivered yearly' },
        ],
      },
      {
        type: 'feature-left',
        title: 'Functional Prototypes',
        subtitle: 'Real products, fast',
        description: 'Beyond visual models, we create fully functional prototypes with working electronics. Test your product with real users before committing to tooling.',
        image: '/Images/Rapid/Rapid2.jpg',
        features: [
          { title: 'Electronic Integration', description: 'Working PCBs in prototype enclosures' },
          { title: 'User Testing', description: 'Prototypes for market validation' },
          { title: 'Investor Demos', description: 'Professional samples for funding rounds' },
          { title: 'Design Iteration', description: 'Quick changes based on feedback' },
        ],
      },
      {
        type: 'feature-center',
        title: 'CNC Machining',
        subtitle: 'Metal & engineering plastics',
        description: 'For prototypes requiring specific materials or tighter tolerances, our CNC machining services deliver production-quality parts in aluminum, steel, and engineering plastics.',
      },
      {
        type: 'process',
        title: 'Prototyping Process',
        features: [
          { title: 'Design Review', description: 'Analyze CAD and recommend best approach' },
          { title: 'Material Selection', description: 'Choose optimal material for your needs' },
          { title: 'Production', description: '3D printing or CNC machining' },
          { title: 'Post-Processing', description: 'Sanding, painting, assembly' },
          { title: 'Quality Check', description: 'Dimensional verification' },
          { title: 'Delivery', description: 'Fast shipping worldwide' },
        ],
      },
      {
        type: 'cta',
        title: 'Need a Prototype Yesterday?',
        description: 'Send us your CAD files and we\'ll have a prototype in your hands before you know it.',
      },
    ],
    relatedServices: ['industrial-design', 'odm-solutions', 'oem-manufacturing'],
  },
  {
    id: 'compliance-testing',
    slug: 'compliance-testing',
    icon: TestTube,
    title: 'Compliance Testing',
    shortDescription: 'Electrical safety, environmental stress, and certification testing.',
    tagline: 'Certified for Success.',
    heroSubtitle: 'Navigate global regulations with our comprehensive compliance and certification services',
    features: ['Safety Testing', 'Stress Testing', 'Certification'],
    sections: [
      {
        type: 'hero',
        title: 'Compliance Testing',
        subtitle: 'Certified for Success.',
        description: 'Get your products certified for global markets. We guide you through the complex world of regulatory compliance and certification.',
      },
      {
        type: 'feature-right',
        title: 'Global Certifications',
        subtitle: 'Market access worldwide',
        description: 'From CE marking to FCC approval, we help you obtain the certifications needed to sell in any market. Our expertise reduces time and cost to certification.',
        image: '/Images/Compliance/Compliance1.jpg',
        features: [
          { title: 'CE Marking', description: 'European conformity certification' },
          { title: 'FCC/IC', description: 'North American wireless approval' },
          { title: 'BIS', description: 'Bureau of Indian Standards certification' },
        ],
      },
      {
        type: 'stats',
        stats: [
          { value: '100%', label: 'Success Rate', description: 'Certification approval' },
          { value: '50+', label: 'Certifications', description: 'Types supported' },
          { value: '30%', label: 'Faster', description: 'Than industry average' },
          { value: '100+', label: 'Countries', description: 'Market access' },
        ],
      },
      {
        type: 'feature-left',
        title: 'Safety & EMC Testing',
        subtitle: 'Laboratory services',
        description: 'Comprehensive testing services including electrical safety, electromagnetic compatibility, and environmental testing. Pre-compliance testing catches issues early.',
        image: '/Images/Compliance/Compliance2.jpg',
        features: [
          { title: 'Electrical Safety', description: 'IEC 62368, UL certifications' },
          { title: 'EMC Testing', description: 'Emissions and immunity testing' },
          { title: 'Environmental', description: 'Temperature, humidity, vibration' },
          { title: 'Pre-Compliance', description: 'Early testing to avoid surprises' },
        ],
      },
      {
        type: 'feature-center',
        title: 'Regulatory Strategy',
        subtitle: 'Expert guidance',
        description: 'Navigating regulations can be overwhelming. Our compliance experts help you understand requirements, plan your certification roadmap, and avoid costly mistakes.',
      },
      {
        type: 'process',
        title: 'Certification Process',
        features: [
          { title: 'Gap Analysis', description: 'Identify applicable standards and requirements' },
          { title: 'Design Review', description: 'Ensure design meets compliance requirements' },
          { title: 'Pre-Compliance', description: 'Internal testing to identify issues' },
          { title: 'Documentation', description: 'Prepare technical files and test reports' },
          { title: 'Lab Testing', description: 'Formal testing at accredited labs' },
          { title: 'Certification', description: 'Obtain marks and market access' },
        ],
      },
      {
        type: 'cta',
        title: 'Ready to Certify Your Product?',
        description: 'Let us guide you through the certification maze. Get your product to market faster with our compliance expertise.',
      },
    ],
    relatedServices: ['quality-assurance', 'oem-manufacturing', 'global-export'],
  },
  {
    id: 'quality-assurance',
    slug: 'quality-assurance',
    icon: Shield,
    title: 'Quality Assurance',
    shortDescription: 'ISO 9001:2015 certified testing and quality control.',
    tagline: 'Excellence Guaranteed.',
    heroSubtitle: 'Rigorous quality processes ensuring every product meets the highest standards',
    features: ['ISO Certified', '100% QC', 'Reliability'],
    sections: [
      {
        type: 'hero',
        title: 'Quality Assurance',
        subtitle: 'Excellence Guaranteed.',
        description: 'Quality is not an afterthought - it\'s built into everything we do. Our ISO 9001:2015 certified processes ensure consistent excellence.',
      },
      {
        type: 'feature-right',
        title: 'ISO Certified Excellence',
        subtitle: 'Process-driven quality',
        description: 'Our quality management system is certified to ISO 9001:2015 standards. Every process, from incoming inspection to final testing, is documented and controlled.',
        image: '/Images/Quality/Quality1.jpg',
        features: [
          { title: 'ISO 9001:2015', description: 'Certified quality management system' },
          { title: 'TUV Certified', description: 'Third-party quality verification' },
          { title: 'Continuous Improvement', description: 'Kaizen and Six Sigma methodologies' },
        ],
      },
      {
        type: 'stats',
        stats: [
          { value: '99.8%', label: 'Quality Rate', description: 'First-pass yield' },
          { value: '<0.1%', label: 'Field Returns', description: 'Defect rate' },
          { value: '100%', label: 'Tested', description: 'Every unit inspected' },
          { value: '24/7', label: 'Monitoring', description: 'Real-time quality tracking' },
        ],
      },
      {
        type: 'feature-left',
        title: 'Multi-Stage Inspection',
        subtitle: 'Catching defects early',
        description: 'Quality checks at every production stage - incoming materials, in-process inspection, and final testing. Problems are caught and corrected before they become costly.',
        image: '/Images/Quality/Quality2.jpg',
        features: [
          { title: 'IQC', description: 'Incoming quality control for components' },
          { title: 'IPQC', description: 'In-process quality checks' },
          { title: 'FQC', description: 'Final quality control and testing' },
          { title: 'OQC', description: 'Outgoing quality verification' },
        ],
      },
      {
        type: 'feature-center',
        title: 'Advanced Testing Equipment',
        subtitle: 'Technology-driven quality',
        description: 'State-of-the-art testing equipment including AOI, X-ray inspection, ICT, FCT, and environmental chambers. We invest in technology to ensure your product quality.',
      },
      {
        type: 'process',
        title: 'Quality Process',
        features: [
          { title: 'Standards Definition', description: 'Establish quality requirements and criteria' },
          { title: 'Incoming Inspection', description: 'Verify component quality' },
          { title: 'Process Control', description: 'SPC and real-time monitoring' },
          { title: 'Testing', description: 'Functional and reliability testing' },
          { title: 'Documentation', description: 'Complete traceability records' },
          { title: 'Continuous Improvement', description: 'Root cause analysis and corrective actions' },
        ],
      },
      {
        type: 'cta',
        title: 'Quality You Can Trust',
        description: 'Partner with a manufacturer that takes quality as seriously as you do. Let\'s discuss your quality requirements.',
      },
    ],
    relatedServices: ['oem-manufacturing', 'compliance-testing', 'global-export'],
  },
  {
    id: 'branding-packaging',
    slug: 'branding-packaging',
    icon: Palette,
    title: 'Branding & Packaging',
    shortDescription: 'Complete brand identity, logo design, and packaging solutions.',
    tagline: 'Make Your Mark.',
    heroSubtitle: 'Creating memorable brand experiences from logo to unboxing',
    features: ['Logo Design', 'Packaging', 'Brand Guidelines'],
    sections: [
      {
        type: 'hero',
        title: 'Branding & Packaging',
        subtitle: 'Make Your Mark.',
        description: 'Your brand is more than a logo - it\'s the entire experience. We create cohesive brand identities that resonate with your audience.',
      },
      {
        type: 'feature-right',
        title: 'Brand Identity Design',
        subtitle: 'Stand out from the crowd',
        description: 'From brand strategy to visual identity, we create brands that connect with customers. Logo design, color systems, typography, and comprehensive brand guidelines.',
        image: '/Images/BrandAndPack/BrandAndPack1.jpg',
        features: [
          { title: 'Logo Design', description: 'Memorable, scalable brand marks' },
          { title: 'Visual Identity', description: 'Colors, typography, imagery style' },
          { title: 'Brand Guidelines', description: 'Comprehensive usage documentation' },
        ],
      },
      {
        type: 'stats',
        stats: [
          { value: '300+', label: 'Brands', description: 'Created and launched' },
          { value: '100%', label: 'Print-Ready', description: 'Production files' },
          { value: 'Pantone', label: 'Matched', description: 'Color accuracy' },
          { value: '3D', label: 'Visualization', description: 'Realistic mockups' },
        ],
      },
      {
        type: 'feature-left',
        title: 'Packaging Design',
        subtitle: 'Unboxing experiences',
        description: 'Packaging is your product\'s first impression. We design packaging that protects your product, tells your story, and creates memorable unboxing experiences.',
        image: '/Images/BrandAndPack/BrandAndPack2.jpg',
        features: [
          { title: 'Structural Design', description: 'Box, insert, and tray design' },
          { title: 'Graphic Design', description: 'Eye-catching packaging artwork' },
          { title: 'Production Files', description: 'Die lines and print-ready artwork' },
          { title: 'Sustainability', description: 'Eco-friendly packaging options' },
        ],
      },
      {
        type: 'feature-center',
        title: '3D Visualization',
        subtitle: 'See it before you make it',
        description: 'Photorealistic 3D renders and animations of your product and packaging. Perfect for marketing, crowdfunding campaigns, and stakeholder presentations.',
      },
      {
        type: 'deliverables',
        title: 'Deliverables',
        features: [
          { title: 'Logo Files', description: 'Vector AI, EPS, SVG, and raster formats' },
          { title: 'Brand Guidelines', description: 'Comprehensive PDF documentation' },
          { title: 'Packaging Artwork', description: 'Print-ready files with die lines' },
          { title: '3D Renders', description: 'High-resolution product images' },
        ],
      },
      {
        type: 'cta',
        title: 'Ready to Build Your Brand?',
        description: 'Let\'s create a brand identity that sets you apart and packaging that customers love.',
      },
    ],
    relatedServices: ['industrial-design', 'odm-solutions', 'software-development'],
  },
  {
    id: 'dfm-optimization',
    slug: 'dfm-optimization',
    icon: Package,
    title: 'DFM Optimization',
    shortDescription: 'Design for Manufacturing optimization and tooling support.',
    tagline: 'Built to Build.',
    heroSubtitle: 'Optimizing your designs for efficient, cost-effective mass production',
    features: ['Cost Optimization', 'Tooling Support', 'Material Selection'],
    sections: [
      {
        type: 'hero',
        title: 'DFM Optimization',
        subtitle: 'Built to Build.',
        description: 'A great design becomes a great product only when it can be manufactured efficiently. Our DFM services bridge the gap between design and production.',
      },
      {
        type: 'feature-right',
        title: 'Design Analysis',
        subtitle: 'Optimize before tooling',
        description: 'We analyze your design for manufacturability, identifying potential issues and optimization opportunities before expensive tooling investments.',
        image: '/Images/DFM/DFM1.jpg',
        features: [
          { title: 'Moldability Analysis', description: 'Draft angles, undercuts, wall thickness' },
          { title: 'Assembly Review', description: 'Simplifying assembly operations' },
          { title: 'Cost Analysis', description: 'Material and process cost optimization' },
        ],
      },
      {
        type: 'stats',
        stats: [
          { value: '30%', label: 'Cost Savings', description: 'Typical reduction' },
          { value: '50%', label: 'Faster', description: 'Production ramp-up' },
          { value: '1000+', label: 'Products', description: 'Optimized for manufacturing' },
          { value: '0', label: 'Tooling Revisions', description: 'Goal for first production' },
        ],
      },
      {
        type: 'feature-left',
        title: 'Tooling Support',
        subtitle: 'From design to mold',
        description: 'We work with top-tier tooling partners to ensure your molds are designed and built right the first time. Tooling design, fabrication, and validation.',
        image: '/Images/DFM/DFM2.jpg',
        features: [
          { title: 'Tool Design', description: 'Injection mold and die-cast tool design' },
          { title: 'Tool Fabrication', description: 'High-quality mold manufacturing' },
          { title: 'T1 Validation', description: 'First-shot approval process' },
          { title: 'Tool Maintenance', description: 'Ongoing mold care and optimization' },
        ],
      },
      {
        type: 'feature-center',
        title: 'Material Engineering',
        subtitle: 'Right material, right application',
        description: 'Material selection significantly impacts product performance, cost, and manufacturability. We help you choose and optimize materials for your specific requirements.',
      },
      {
        type: 'process',
        title: 'DFM Process',
        features: [
          { title: 'Design Review', description: 'Analyze 3D models for manufacturability' },
          { title: 'Issue Identification', description: 'Flag potential manufacturing problems' },
          { title: 'Optimization', description: 'Recommend design improvements' },
          { title: 'Cost Analysis', description: 'Estimate production costs' },
          { title: 'Tool Design', description: 'Develop tooling strategy' },
          { title: 'Production Support', description: 'Ongoing manufacturing optimization' },
        ],
      },
      {
        type: 'cta',
        title: 'Optimize Your Design for Production',
        description: 'Don\'t let manufacturing issues delay your launch. Let\'s optimize your design for smooth production.',
      },
    ],
    relatedServices: ['oem-manufacturing', 'industrial-design', 'rapid-prototyping'],
  },
  {
    id: 'global-export',
    slug: 'global-export',
    icon: Truck,
    title: 'Global Export',
    shortDescription: 'Export-ready production with international shipping and compliance.',
    tagline: 'World-Ready.',
    heroSubtitle: 'Taking your products from India to the world with seamless export services',
    features: ['Export Documentation', '50+ Countries', 'Compliance'],
    sections: [
      {
        type: 'hero',
        title: 'Global Export',
        subtitle: 'World-Ready.',
        description: 'Made in India, delivered worldwide. Our export services handle everything from documentation to delivery, opening global markets for your products.',
      },
      {
        type: 'feature-right',
        title: 'Make in India, Sell Globally',
        subtitle: 'Export excellence',
        description: 'As part of the Make in India initiative, we help Indian and international brands leverage India\'s manufacturing capabilities for global markets.',
        image: '/Images/Global/Global1.jpg',
        features: [
          { title: 'Export Documentation', description: 'Complete paperwork and compliance' },
          { title: 'Customs Clearance', description: 'Smooth import/export processing' },
          { title: 'Shipping Logistics', description: 'Air, sea, and express delivery' },
        ],
      },
      {
        type: 'stats',
        stats: [
          { value: '50+', label: 'Countries', description: 'Export destinations' },
          { value: '1000+', label: 'Shipments', description: 'Delivered annually' },
          { value: '99%', label: 'On-Time', description: 'Delivery rate' },
          { value: '24/7', label: 'Tracking', description: 'Shipment visibility' },
        ],
      },
      {
        type: 'feature-left',
        title: 'Market Compliance',
        subtitle: 'Ready for any market',
        description: 'Different markets have different requirements. We ensure your products meet all regulatory, labeling, and packaging requirements for your target markets.',
        image: '/Images/Global/Global2.jpg',
        features: [
          { title: 'Regulatory Compliance', description: 'CE, FCC, BIS, and regional marks' },
          { title: 'Labeling Requirements', description: 'Country-specific labeling compliance' },
          { title: 'Documentation', description: 'Certificates of origin, test reports' },
          { title: 'Customs Classification', description: 'HS code and tariff guidance' },
        ],
      },
      {
        type: 'feature-center',
        title: 'Logistics Partnership',
        subtitle: 'Reliable delivery worldwide',
        description: 'Our logistics partnerships ensure competitive rates and reliable delivery. From sample shipments to container loads, we handle it all.',
      },
      {
        type: 'process',
        title: 'Export Process',
        features: [
          { title: 'Market Analysis', description: 'Understand target market requirements' },
          { title: 'Compliance Review', description: 'Ensure product meets regulations' },
          { title: 'Documentation', description: 'Prepare all export paperwork' },
          { title: 'Packaging', description: 'Export-ready packaging and labeling' },
          { title: 'Shipping', description: 'Coordinate logistics and delivery' },
          { title: 'Customs Support', description: 'Handle import clearance assistance' },
        ],
      },
      {
        type: 'cta',
        title: 'Ready to Go Global?',
        description: 'Let\'s take your products to international markets. Our export team is ready to help you expand worldwide.',
      },
    ],
    relatedServices: ['oem-manufacturing', 'compliance-testing', 'quality-assurance'],
  },
];

export const getServiceBySlug = (slug: string): ServiceData | undefined => {
  return servicesData.find(service => service.slug === slug);
};

export const getRelatedServices = (slugs: string[]): ServiceData[] => {
  return servicesData.filter(service => slugs.includes(service.slug));
};
