export type FaqItem = {
  question: string;
  answer: string;
};

export type SeoPage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: { heading: string; body: string }[];
  features: { title: string; description: string }[];
  faqs: FaqItem[];
  related: { label: string; href: string }[];
};

export const services: SeoPage[] = [
  {
    slug: "website-design",
    name: "Website Design",
    title: "Website Design Salalah | Al Amana",
    description: "Responsive business website design in Salalah, Dhofar and Oman, with clear content, mobile-first layouts and search-ready foundations.",
    h1: "Website Design in Salalah for Ambitious Businesses",
    intro: "Build a website that explains what you do, earns trust and helps customers take the next step—planned around your brand, audience and budget.",
    sections: [
      {
        heading: "Business websites planned around your customers",
        body: "Al Amana Technologies plans and develops business websites for teams in Salalah, Dhofar and across Oman. We start with the audience, the information customers need and the action you want them to take, then shape a clear page structure and visual direction.",
      },
      {
        heading: "From company websites to focused landing pages",
        body: "A project can include a corporate website, service pages, campaign landing pages, clinic or real estate website layouts, contact journeys and content guidance. Each scope is agreed before work begins; search foundations support discoverability but do not guarantee rankings.",
      },
    ],
    features: [
      { title: "Mobile-first design", description: "Comfortable, responsive layouts for phones, tablets and desktop screens." },
      { title: "Clear page structure", description: "Navigation and content organized around customer questions and business goals." },
      { title: "SEO foundations", description: "Semantic headings, descriptive metadata, internal links and accessible image text." },
      { title: "Launch preparation", description: "A review of page content, responsive behaviour and agreed launch requirements." },
    ],
    faqs: [
      { question: "Do you design websites for businesses in Salalah?", answer: "Yes. Al Amana Technologies is based in Salalah and discusses website projects with businesses in Dhofar and across Oman." },
      { question: "Can you build a clinic or real estate website?", answer: "We can scope an informational website for a clinic, property business or other organization, including the pages and inquiry flows agreed for the project." },
      { question: "Will a new website guarantee Google rankings?", answer: "No. We can build search-friendly technical foundations, but rankings depend on competition, content, authority and other factors beyond a website build." },
    ],
    related: [
      { label: "Web app development", href: "/services/web-app-development" },
      { label: "Restaurant website design", href: "/solutions/restaurant-website-design" },
      { label: "WordPress website design", href: "/solutions/wordpress-website-design" },
    ],
  },
  {
    slug: "web-app-development",
    name: "Web App Development",
    title: "Web App Development Oman | Al Amana",
    description: "Custom web app development in Oman for dashboards, customer portals, bookings and browser-based business workflows.",
    h1: "Web App Development for Businesses in Oman",
    intro: "Turn a manual or disconnected process into a browser-based experience shaped around your users, information and day-to-day workflow.",
    sections: [
      {
        heading: "Useful web applications start with the workflow",
        body: "We map who uses the application, what they need to do and which information matters before discussing interfaces and implementation. Projects can serve a company's internal team, customers or partners in Salalah, Muscat and elsewhere in Oman.",
      },
      {
        heading: "Portals, booking flows and SaaS interfaces",
        body: "A web app scope may include user journeys, role-based screens, forms, dashboards, booking workflows and connections to agreed services. Hosting, authentication, data retention and integrations are reviewed as part of requirements rather than assumed.",
      },
    ],
    features: [
      { title: "Admin dashboards", description: "A focused view of operational information and actions for your team." },
      { title: "Customer portals", description: "A dedicated place for customers to submit requests or view relevant details." },
      { title: "Booking workflows", description: "Appointment or service-request journeys aligned with your operating process." },
      { title: "SaaS interfaces", description: "Responsive product screens planned around user roles and agreed features." },
    ],
    faqs: [
      { question: "What is the difference between a website and a web app?", answer: "A website mainly presents information. A web app adds interactive workflows such as accounts, portals, dashboards or bookings." },
      { question: "Can you connect a web app to another system?", answer: "Integrations can be evaluated during discovery. Feasibility depends on the other system's API, access, licensing and project requirements." },
      { question: "Do you work with companies outside Salalah?", answer: "Al Amana Technologies is based in Salalah and can discuss remote projects across Dhofar, Oman and the GCC." },
    ],
    related: [
      { label: "Custom software development", href: "/services/custom-software" },
      { label: "ERP and accounting software", href: "/solutions/erp-accounting-software" },
      { label: "Mobile app development", href: "/services/mobile-app-development" },
    ],
  },
  {
    slug: "custom-software",
    name: "Custom Software Development",
    title: "Custom Software Oman | Al Amana",
    description: "Custom software development in Oman for reporting, integrations and business workflows, scoped to your team's requirements.",
    h1: "Custom Software Development for Oman Businesses",
    intro: "Make the tools fit the way your business works. We help define and build practical software around specific processes and users.",
    sections: [
      {
        heading: "Software shaped around your operation",
        body: "When generic tools leave gaps, a purpose-built application may help. We review the process, users, data and constraints with your team, then propose a defined scope. Al Amana Technologies works from Salalah with businesses in Dhofar and across Oman.",
      },
      {
        heading: "Workflow tools, reports and system connections",
        body: "Depending on requirements, a project may include internal workflow software, reporting interfaces, inventory tools or API integrations. We identify what can be automated, which systems need to connect and how access should be handled before implementation.",
      },
    ],
    features: [
      { title: "Workflow software", description: "Purpose-built screens and steps for recurring operational tasks." },
      { title: "Business reporting", description: "Useful views that bring agreed information together for decision-making." },
      { title: "API integrations", description: "Connections considered against documented interfaces and access requirements." },
      { title: "Requirements first", description: "A scoped plan covering users, priorities, constraints and acceptance criteria." },
    ],
    faqs: [
      { question: "When should a business consider custom software?", answer: "It may be worth exploring when repeated work, disconnected tools or a unique process cannot be handled well by existing products." },
      { question: "Can custom software integrate with our current tools?", answer: "We can assess possible integrations once the systems, available APIs, permissions and business requirements are known." },
      { question: "How is a software project estimated?", answer: "Estimates depend on scope, integrations, data, security needs and delivery requirements. We discuss these before proposing an estimate." },
    ],
    related: [
      { label: "Web app development", href: "/services/web-app-development" },
      { label: "ERP and accounting software", href: "/solutions/erp-accounting-software" },
      { label: "Website design", href: "/services/website-design" },
    ],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    title: "Mobile App Development Oman | Al Amana",
    description: "Plan an iOS or Android app with a Salalah-based team. Mobile app scope, platforms and delivery are defined around your users.",
    h1: "Mobile App Development in Oman",
    intro: "Give customers or staff a useful mobile experience, beginning with clear goals, essential features and the right platform approach.",
    sections: [
      {
        heading: "Start with the people who will use the app",
        body: "We clarify the audience, core tasks, connectivity needs and platform requirements before selecting a technical direction. The result is a project scope that reflects the intended experience rather than a feature list without priorities.",
      },
      {
        heading: "Native and cross-platform options",
        body: "Depending on requirements, an app plan can consider iOS, Android or a cross-platform approach using technologies such as Flutter or React Native. Technology, integrations, store publishing and maintenance are agreed as part of the project.",
      },
    ],
    features: [
      { title: "Product discovery", description: "Define users, outcomes, priority features and technical constraints." },
      { title: "Mobile UI planning", description: "Design screen flows and interactions for smaller touch screens." },
      { title: "Platform evaluation", description: "Compare native and cross-platform options against project needs." },
      { title: "Release planning", description: "Discuss testing, app-store requirements and ongoing support expectations." },
    ],
    faqs: [
      { question: "Can you develop for both iOS and Android?", answer: "We can discuss single-platform or cross-platform delivery based on the audience, features, budget and technical requirements." },
      { question: "Do you use Flutter or React Native?", answer: "Flutter or React Native may be considered where they fit the project. The technology choice is confirmed during technical discovery." },
      { question: "Does the project include app-store publishing?", answer: "Publishing can be included if agreed. Store accounts, review policies, assets and platform requirements affect the release process." },
    ],
    related: [
      { label: "Web app development", href: "/services/web-app-development" },
      { label: "Custom software", href: "/services/custom-software" },
      { label: "Beauty salon booking websites", href: "/solutions/beauty-salon-website" },
    ],
  },
  {
    slug: "logo-design-branding",
    name: "Logo Design and Branding",
    title: "Logo Design & Branding Oman | Al Amana",
    description: "Logo design and brand identity for businesses in Oman, from visual direction to practical brand guidelines and assets.",
    h1: "Logo Design and Branding for Businesses in Oman",
    intro: "Create a distinctive and consistent identity that helps customers recognize your business across digital and printed materials.",
    sections: [
      {
        heading: "Build a brand identity with a clear purpose",
        body: "A logo works best as part of a considered identity. We discuss your business, audience, positioning and intended applications before exploring a visual direction for a new or evolving brand.",
      },
      {
        heading: "From logo concepts to usable brand guidance",
        body: "Project scope can include logo design, color and typography direction, selected file formats and concise brand-use guidance. The deliverables are agreed up front so your team knows what assets and usage support to expect.",
      },
    ],
    features: [
      { title: "Logo concepts", description: "Visual directions developed around the brief and intended brand use." },
      { title: "Identity system", description: "A consistent palette, typography and visual language when included in scope." },
      { title: "Brand guidelines", description: "Practical direction for applying approved brand assets consistently." },
      { title: "Marketing assets", description: "Supporting materials can be scoped for online and print use." },
    ],
    faqs: [
      { question: "Can I request only a logo?", answer: "Yes. A logo-only brief can be scoped separately from a broader identity project." },
      { question: "What should I share before a branding project?", answer: "Share your business name, audience, services, references, preferences and where the identity will be used." },
      { question: "Will I receive editable brand files?", answer: "Final file formats and handover materials are agreed in the project scope before design work begins." },
    ],
    related: [
      { label: "Graphic design", href: "/services/graphic-design" },
      { label: "Website design", href: "/services/website-design" },
      { label: "Restaurant website design", href: "/solutions/restaurant-website-design" },
    ],
  },
  {
    slug: "graphic-design",
    name: "Graphic Design",
    title: "Graphic Design Salalah | Al Amana",
    description: "Business graphic design in Salalah for social media, campaigns, posters, packaging and print collateral.",
    h1: "Graphic Design in Salalah for Brands and Businesses",
    intro: "Communicate clearly with considered graphics for your campaigns, social channels, business materials and print.",
    sections: [
      {
        heading: "Design for the message and the medium",
        body: "The brief, audience and output format shape each design project. Al Amana Technologies discusses visual direction and required sizes with businesses in Salalah, Dhofar and Oman before preparing campaign or business graphics.",
      },
      {
        heading: "Consistent creative across digital and print",
        body: "Work can include social media creatives, posters, banners, packaging concepts and print collateral. When the business already has a brand identity, we use the supplied guidelines and assets to keep deliverables consistent.",
      },
    ],
    features: [
      { title: "Social media creatives", description: "Platform-ready visual assets for posts and campaigns." },
      { title: "Posters and banners", description: "Layouts prepared for the agreed display format and message." },
      { title: "Packaging concepts", description: "Visual exploration based on product, audience and production needs." },
      { title: "Print collateral", description: "Business materials prepared to the printer's specifications when supplied." },
    ],
    faqs: [
      { question: "What types of graphic design can I request?", answer: "You can discuss campaign graphics, social media creative, posters, banners, packaging concepts and print collateral." },
      { question: "Can you follow our existing brand guidelines?", answer: "Yes. Share the current brand guide and approved assets when we scope the project." },
      { question: "Do you provide print-ready files?", answer: "File formats and print specifications are agreed based on the chosen deliverables and printer requirements." },
    ],
    related: [
      { label: "Logo design and branding", href: "/services/logo-design-branding" },
      { label: "Website design", href: "/services/website-design" },
      { label: "Shopify development", href: "/solutions/shopify-development-oman" },
    ],
  },
];

export const solutions: SeoPage[] = [
  {
    slug: "shopify-development-oman",
    name: "Shopify Development",
    title: "Shopify Development Oman | Al Amana",
    description: "Plan a Shopify store for your Oman business, including store setup, theme configuration, product structure and e-commerce SEO foundations.",
    h1: "Shopify Development for Oman Businesses",
    intro: "Set up an online store around your products, customer journey and operating needs, with a clear scope from storefront to launch.",
    sections: [
      {
        heading: "A Shopify store configured around your catalogue",
        body: "We can scope Shopify setup, theme configuration, product and collection structure, navigation, responsive storefront details and content migration where suitable. Store design and features are planned around the catalogue and customer journey.",
      },
      {
        heading: "Payment and delivery integrations need a compatibility check",
        body: "Gateway options such as Thawani, PayTabs or Stripe depend on merchant location, account eligibility, provider rules and Shopify availability. We can assess the required options during discovery; naming providers does not imply a partnership or guaranteed availability.",
      },
    ],
    features: [
      { title: "Store structure", description: "Organize products, collections and navigation for easier shopping." },
      { title: "Theme configuration", description: "Configure a suitable theme and discuss custom storefront requirements." },
      { title: "Checkout planning", description: "Review available payment and shipping options for the merchant account." },
      { title: "E-commerce SEO", description: "Set up descriptive content, metadata and crawlable product organization." },
    ],
    faqs: [
      { question: "Can you set up a Shopify website for an Oman business?", answer: "We can scope a Shopify store after reviewing the catalogue, market, merchant account, fulfilment needs and desired features." },
      { question: "Can you connect Thawani, PayTabs or Stripe?", answer: "Possibly, subject to current provider and Shopify availability, merchant eligibility and account configuration. We verify compatibility before including an integration." },
      { question: "Does Shopify development include product entry?", answer: "Product migration or entry can be included if the catalogue format, volume and required content are defined in the project scope." },
    ],
    related: [
      { label: "WordPress and WooCommerce", href: "/solutions/wordpress-website-design" },
      { label: "ERP, POS and inventory software", href: "/solutions/erp-accounting-software" },
      { label: "Graphic design", href: "/services/graphic-design" },
    ],
  },
  {
    slug: "wordpress-website-design",
    name: "WordPress Website Design",
    title: "WordPress Website Design Oman | Al Amana",
    description: "Custom WordPress website design in Oman, with WooCommerce options, responsive layouts and practical speed and security planning.",
    h1: "WordPress Website Design in Oman",
    intro: "Get a WordPress website planned around the content your customers need and the publishing tools your team can maintain.",
    sections: [
      {
        heading: "WordPress websites for growing organizations",
        body: "We can scope a custom WordPress business website with a suitable content structure, responsive design and editing experience. The project begins with site goals, page requirements, hosting constraints and the team's publishing needs.",
      },
      {
        heading: "WooCommerce and ongoing site care",
        body: "If products need to be sold online, WooCommerce may be considered for the catalogue and checkout requirements. Performance, backups, updates and security measures depend on hosting, plugins and the agreed maintenance plan; no setup can promise perfect security or speed.",
      },
    ],
    features: [
      { title: "Custom page design", description: "Layouts and content patterns aligned with your business and brand." },
      { title: "Content management", description: "An editing approach planned for the people who update the site." },
      { title: "WooCommerce option", description: "E-commerce features scoped around catalogue and checkout requirements." },
      { title: "Site health planning", description: "Discuss caching, updates, backups and security responsibilities." },
    ],
    faqs: [
      { question: "Can you build a WordPress website for a business in Oman?", answer: "Yes. We can plan a WordPress site for businesses in Salalah and across Oman, based on content, design and hosting requirements." },
      { question: "Can you build a WooCommerce store?", answer: "WooCommerce can be considered when its catalogue, checkout and operational features fit the project. Payment and shipping options need separate compatibility checks." },
      { question: "Will my WordPress site be completely secure?", answer: "No website can be guaranteed completely secure. We can discuss updates, access controls, backups, hosting and maintenance to reduce risk." },
    ],
    related: [
      { label: "Shopify development", href: "/solutions/shopify-development-oman" },
      { label: "Website design", href: "/services/website-design" },
      { label: "Restaurant website design", href: "/solutions/restaurant-website-design" },
    ],
  },
  {
    slug: "restaurant-website-design",
    name: "Restaurant Website Design",
    title: "Restaurant Website Design Oman | Al Amana",
    description: "Restaurant website design in Oman with menu pages, QR menu planning, reservation and online-ordering workflows scoped to your operation.",
    h1: "Restaurant Website Design for Oman",
    intro: "Help diners find your menu, location and next step with a restaurant website planned around how your team serves customers.",
    sections: [
      {
        heading: "A digital front door for restaurants and cafés",
        body: "A restaurant website can make opening hours, location, menu and contact details easy to find. We plan the content and mobile layout around the customer journey for businesses in Salalah, Dhofar and across Oman.",
      },
      {
        heading: "QR menus, reservations and online ordering",
        body: "A project may include a QR-accessible menu, reservation request flow, online ordering or delivery integration where the required platform and operations support it. Payment, delivery and third-party connections are verified and scoped before implementation.",
      },
    ],
    features: [
      { title: "Digital menu", description: "Organized menu pages designed for quick mobile browsing and QR access." },
      { title: "Reservation requests", description: "A clear booking inquiry flow aligned with staff availability." },
      { title: "Online ordering", description: "Ordering features considered against your kitchen and fulfilment workflow." },
      { title: "Location and contact", description: "Prominent directions, hours and contact options for local diners." },
    ],
    faqs: [
      { question: "Can a restaurant website include a QR menu?", answer: "Yes. A mobile-friendly menu page can be linked from a QR code, with menu structure and update needs agreed in the project." },
      { question: "Can customers order food from the website?", answer: "An ordering workflow can be scoped after reviewing your menu, payment, delivery or pickup operations and any third-party platform requirements." },
      { question: "Can you add table reservations?", answer: "We can discuss reservation requests or a booking integration, subject to availability, staff processes and any provider requirements." },
    ],
    related: [
      { label: "ERP, billing and POS software", href: "/solutions/erp-accounting-software" },
      { label: "Website design", href: "/services/website-design" },
      { label: "Shopify development", href: "/solutions/shopify-development-oman" },
    ],
  },
  {
    slug: "beauty-salon-website",
    name: "Beauty Salon Website",
    title: "Salon Website Design Oman | Al Amana",
    description: "Beauty salon and spa website design in Oman, with service catalogs and appointment-booking flows scoped to your team.",
    h1: "Beauty Salon and Spa Websites in Oman",
    intro: "Showcase your services and make appointment requests simple with a website designed around your salon, staff and clients.",
    sections: [
      {
        heading: "A polished online presence for salons and spas",
        body: "A salon website can present treatments, prices, location, hours and booking details in one easy-to-use place. We help organize that content for mobile visitors and clients comparing services in Salalah and the wider Oman market.",
      },
      {
        heading: "Appointment flows that fit the real schedule",
        body: "Booking requests, service catalogs, staff availability and reminders can be considered during discovery. Scheduling integrations depend on the chosen system, account access and fit with your team's current process.",
      },
    ],
    features: [
      { title: "Service catalog", description: "Present treatments, durations and details in a clear hierarchy." },
      { title: "Appointment requests", description: "Guide clients to request the service and time they prefer." },
      { title: "Staff and schedule planning", description: "Review staff availability needs before selecting a booking approach." },
      { title: "Mobile-first presentation", description: "Make key services, location and contact details easy to reach on a phone." },
    ],
    faqs: [
      { question: "Can clients book appointments through the salon website?", answer: "We can plan a booking request flow or assess an external scheduling tool based on your staff, availability and account requirements." },
      { question: "Can we list treatments and prices?", answer: "Yes. Service catalogs can be structured with the treatment details and pricing information you provide." },
      { question: "Can the website support more than one salon location?", answer: "Multi-location pages and contact details can be included when each branch's information and operating needs are defined." },
    ],
    related: [
      { label: "Web app development", href: "/services/web-app-development" },
      { label: "Website design", href: "/services/website-design" },
      { label: "Logo design and branding", href: "/services/logo-design-branding" },
    ],
  },
  {
    slug: "erp-accounting-software",
    name: "ERP and Accounting Software",
    title: "ERP & POS Software Oman | Al Amana",
    description: "Plan ERP, accounting, billing, POS, inventory and CRM software for Oman businesses, with modules scoped to operational needs.",
    h1: "ERP and Accounting Software for Oman Businesses",
    intro: "Bring business processes into a clearer system with software modules selected around your operation, users and reporting needs.",
    sections: [
      {
        heading: "Start with the business process, not a feature checklist",
        body: "ERP and accounting projects touch important workflows. We map current steps, roles, data sources and reporting needs with your team before proposing a phased scope for businesses in Salalah, Dhofar or elsewhere in Oman.",
      },
      {
        heading: "Billing, POS, inventory and connected operations",
        body: "Potential modules include billing and POS, inventory management, accounting workflows, CRM, HR or payroll. Tax, accounting and payroll rules vary and require qualified local review; project software should follow requirements confirmed by your business and relevant advisers.",
      },
    ],
    features: [
      { title: "Billing and POS", description: "Review sales, receipt and checkout workflows for the chosen operating setup." },
      { title: "Inventory management", description: "Plan stock records, movement and reporting around your products." },
      { title: "Accounting workflows", description: "Define records and reports with your finance team and accounting adviser." },
      { title: "CRM and operations", description: "Consider customer records, staff access and other modules as separate scoped work." },
    ],
    faqs: [
      { question: "Can ERP software include POS and inventory management?", answer: "Those modules can be considered together or in phases, depending on the workflows, devices, data and reporting required." },
      { question: "Can software replace an accountant or adviser?", answer: "No. Software can support business records and workflows, but it does not replace qualified accounting, tax, legal or payroll advice." },
      { question: "Can you connect an ERP to a website or online store?", answer: "Possible integrations depend on both systems' available interfaces, data model, permissions and the requirements agreed during discovery." },
    ],
    related: [
      { label: "Custom software development", href: "/services/custom-software" },
      { label: "Shopify development", href: "/solutions/shopify-development-oman" },
      { label: "Restaurant website design", href: "/solutions/restaurant-website-design" },
      { label: "Laundry ERP software", href: "/solutions/laundry-erp-software" },
      { label: "School ERP software", href: "/solutions/school-erp-software" },
      { label: "Airline booking agent ERP", href: "/solutions/airline-booking-agent-erp" },
    ],
  },
  {
    slug: "laundry-erp-software",
    name: "Laundry ERP Software",
    title: "Laundry ERP Oman | Al Amana Technologies",
    description: "Laundry ERP software for orders, garment tracking, billing, pickup and delivery workflows, scoped to laundry businesses in Oman.",
    h1: "Laundry ERP Software for Oman Laundry Businesses",
    intro: "Coordinate customer orders, garment tracking and daily laundry operations with an ERP workflow planned around your services and team.",
    sections: [
      {
        heading: "Track each order from counter to collection",
        body: "A laundry ERP can bring order intake, service selection, garment tags and production status into one operational view. We map how your team receives, processes, finishes and returns orders before defining screens and hand-offs.",
      },
      {
        heading: "Plan billing, delivery and reporting around your workflow",
        body: "The scope may include customer records, order history, billing, pickup and delivery scheduling, staff roles and business reports. Receipt printing, payment connections, SMS or WhatsApp notifications depend on the devices, provider access and requirements agreed for your project.",
      },
    ],
    features: [
      { title: "Order tickets and garment tags", description: "Identify customer items and record service instructions through the workflow." },
      { title: "Production status", description: "Track agreed stages such as received, processing, ready and collected." },
      { title: "Pickup and delivery", description: "Organize collection requests, delivery details and order hand-offs." },
      { title: "Billing and reports", description: "Review order totals and operating activity using records defined for your team." },
    ],
    faqs: [
      { question: "Can a laundry ERP track individual garments and orders?", answer: "A project can define order tickets or garment identifiers, with status stages based on how your laundry receives and processes items." },
      { question: "Can it include pickup, delivery and customer notifications?", answer: "Those workflows can be scoped. Map tools, messaging providers and dispatch needs must be reviewed before confirming integrations." },
      { question: "Can laundry ERP software connect to a POS or printer?", answer: "Device compatibility depends on the selected hardware, operating system and available interfaces. We check those requirements during discovery." },
    ],
    related: [
      { label: "ERP and accounting software", href: "/solutions/erp-accounting-software" },
      { label: "Custom software development", href: "/services/custom-software" },
      { label: "School ERP software", href: "/solutions/school-erp-software" },
    ],
  },
  {
    slug: "school-erp-software",
    name: "School ERP Software",
    title: "School ERP Oman | Al Amana Technologies",
    description: "School ERP software for admissions, student records, attendance, timetables, fees and parent communication, scoped to school workflows in Oman.",
    h1: "School ERP Software for Schools in Oman",
    intro: "Bring essential school administration workflows into a clearer system for staff, students and families, planned around your institution.",
    sections: [
      {
        heading: "Connect school administration and everyday records",
        body: "A school ERP project starts with the roles and routines of your administration, teachers, students and guardians. We map admissions, student records, attendance, class schedules and reporting needs before agreeing on the modules and delivery phases.",
      },
      {
        heading: "Plan fees, communication and permissions carefully",
        body: "A system may include fee records, parent or student views, notices, exam information and staff workflows. Access controls, data retention, hosting and integrations should be defined with school leadership and reviewed against the institution's privacy and policy requirements.",
      },
    ],
    features: [
      { title: "Admissions and student profiles", description: "Organize enrollment details, student records and guardian contacts." },
      { title: "Attendance and timetables", description: "Plan class schedules, attendance workflows and staff views." },
      { title: "Fees and school reports", description: "Scope fee records, statements and administrative reporting requirements." },
      { title: "Parent and student access", description: "Consider role-based views for notices, schedules and agreed information." },
    ],
    faqs: [
      { question: "What modules can a school ERP include?", answer: "Possible modules include admissions, student records, attendance, timetables, fees, exams and communication. The final scope depends on the school's processes." },
      { question: "Can parents access attendance or school notices?", answer: "A parent portal or notification workflow can be considered, with permissions and the information shared agreed with school leadership." },
      { question: "How is student information protected?", answer: "Access roles, hosting, backups and retention requirements should be defined during discovery and reviewed against the school's applicable policies and obligations." },
    ],
    related: [
      { label: "ERP and accounting software", href: "/solutions/erp-accounting-software" },
      { label: "Web app development", href: "/services/web-app-development" },
      { label: "Laundry ERP software", href: "/solutions/laundry-erp-software" },
    ],
  },
  {
    slug: "airline-booking-agent-erp",
    name: "Airline Booking Agent ERP",
    title: "Airline Booking Agent ERP Oman | Al Amana",
    description: "Travel agency ERP software in Oman for booking workflows, passenger records, itineraries, quotations, invoicing and authorized integrations.",
    h1: "Airline Booking Agent ERP for Travel Agencies in Oman",
    intro: "Organize travel enquiries, passenger details and booking administration in a workflow designed around your agency's operations.",
    sections: [
      {
        heading: "A practical operations system for travel agents",
        body: "A booking agent ERP can organize enquiries, traveller profiles, itinerary details, quotations, document checklists and follow-up tasks. We review how your agency handles a booking from the first request through changes and customer support before defining the system scope.",
      },
      {
        heading: "Ticketing and reservation connections require authorization",
        body: "Ticketing, live availability, payment and reservation integrations depend on access to approved airline, GDS or other provider interfaces, commercial agreements and technical requirements. We assess those dependencies first; a custom ERP does not itself provide airline inventory or ticketing authority.",
      },
    ],
    features: [
      { title: "Enquiry and booking records", description: "Keep customer requests, booking stages and follow-up tasks organized." },
      { title: "Passenger and itinerary details", description: "Record traveller information and itinerary documents with scoped access." },
      { title: "Quotes and agency billing", description: "Plan quotation, invoice and payment-record workflows for agency staff." },
      { title: "Integration assessment", description: "Evaluate authorized provider APIs and agreements before promising live booking features." },
    ],
    faqs: [
      { question: "Can this ERP connect directly to airline booking systems?", answer: "Only where the agency has authorized provider access, applicable commercial agreements and a suitable technical interface. Availability must be confirmed before scoping." },
      { question: "Can it manage passenger details and itineraries?", answer: "A system can be scoped to organize passenger records, itinerary documents and booking stages, with access permissions agreed for the agency." },
      { question: "Does an ERP replace a GDS or provide ticketing authority?", answer: "No. An ERP can support agency workflows but does not replace a GDS, airline reservation system, commercial agreement or required ticketing authorization." },
    ],
    related: [
      { label: "ERP and accounting software", href: "/solutions/erp-accounting-software" },
      { label: "Custom software development", href: "/services/custom-software" },
      { label: "Web app development", href: "/services/web-app-development" },
    ],
  },
];

export const allSeoPages = [...services, ...solutions];
