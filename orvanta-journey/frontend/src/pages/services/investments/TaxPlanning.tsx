import { motion } from "framer-motion";
import { CheckCircle, Calculator, TrendingDown, Shield, ArrowRight, Phone, Mail, HelpCircle, ChevronDown, PiggyBank } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: (i: number) => ({ opacity: 1, x: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: (i: number) => ({ opacity: 1, x: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const regions = [
  {
    title: "United Kingdom",
    description: "UK tax planning focuses on maximizing allowances and reliefs under HMRC regulations. Key strategies include utilizing ISA allowances (£20,000 annually), pension contributions with tax relief up to 45%, capital gains tax planning with £6,000 annual exemption, and inheritance tax mitigation through trusts and gifts. UK residents benefit from various tax-efficient investment vehicles and careful timing of income and gains to optimize tax positions across multiple tax years.",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=600&fit=crop",
    highlights: ["ISA allowances", "Pension tax relief", "CGT planning", "IHT mitigation"]
  },
  {
    title: "Hong Kong",
    description: "Hong Kong offers one of the world's most favorable tax regimes with no capital gains tax, no dividend tax, and territorial taxation system. Tax planning focuses on optimizing salaries tax (progressive rates up to 17%), utilizing MPF contributions, structuring business income efficiently, and leveraging Hong Kong's extensive double taxation agreements. The simple tax system with low rates makes Hong Kong attractive for wealth accumulation and international tax planning.",
    image: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=800&h=600&fit=crop",
    highlights: ["No CGT", "Low tax rates", "Territorial system", "MPF benefits"]
  },
  {
    title: "India",
    description: "Indian tax planning involves navigating complex tax laws with opportunities for significant savings. Strategies include Section 80C deductions (₹1.5 lakh), home loan benefits, health insurance deductions under 80D, capital gains exemptions through reinvestment, and tax-efficient investment in ELSS, PPF, and NPS. NRIs benefit from special provisions including DTAA benefits, repatriation rules, and exemptions on foreign income. Proper planning can substantially reduce tax liability.",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=600&fit=crop",
    highlights: ["Section 80C benefits", "LTCG exemptions", "NRI provisions", "DTAA advantages"]
  }
];

const taxServices = [
  {
    title: "Personal Tax Planning",
    description: "Comprehensive tax optimization for individuals and families",
    features: ["Income tax planning", "Investment structuring", "Retirement planning", "Estate planning"],
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop"
  },
  {
    title: "Business Tax Planning",
    description: "Strategic tax planning for businesses and entrepreneurs",
    features: ["Corporate structure", "Expense optimization", "Tax credits", "International tax"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
  },
  {
    title: "Investment Tax Planning",
    description: "Tax-efficient investment strategies and portfolio management",
    features: ["Capital gains planning", "Dividend optimization", "Tax-loss harvesting", "Asset location"],
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop"
  },
  {
    title: "Cross-Border Tax Planning",
    description: "International tax planning for global citizens and businesses",
    features: ["DTAA utilization", "Residency planning", "Transfer pricing", "Repatriation strategies"],
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=600&h=400&fit=crop"
  }
];

const benefits = [
  {
    icon: TrendingDown,
    title: "Reduce Tax Liability",
    description: "Minimize taxes through legal deductions and exemptions"
  },
  {
    icon: PiggyBank,
    title: "Maximize Savings",
    description: "Increase wealth through tax-efficient investing"
  },
  {
    icon: Shield,
    title: "Compliance Assurance",
    description: "Stay compliant with all tax regulations"
  },
  {
    icon: Calculator,
    title: "Strategic Planning",
    description: "Long-term tax optimization strategies"
  }
];

const processSteps = [
  { step: "01", title: "Tax Assessment", description: "Comprehensive review of your current tax situation and obligations" },
  { step: "02", title: "Opportunity Analysis", description: "Identify tax-saving opportunities and optimization strategies" },
  { step: "03", title: "Strategy Development", description: "Create customized tax planning strategy for your situation" },
  { step: "04", title: "Implementation", description: "Execute tax-saving strategies and restructure investments" },
  { step: "05", title: "Compliance Management", description: "Ensure all filings and documentation are completed correctly" },
  { step: "06", title: "Ongoing Review", description: "Regular monitoring and adjustments based on law changes" }
];

const faqs = [
  {
    question: "How much can I save through proper tax planning?",
    answer: "Savings vary based on income and situation, but typically range from 15-40% of tax liability. UK residents can save thousands through ISA and pension planning, Hong Kong residents benefit from no CGT, and Indian taxpayers can save ₹50,000-2 lakhs annually through various deductions."
  },
  {
    question: "When should I start tax planning?",
    answer: "Tax planning should be done year-round, not just before filing deadlines. Early planning allows maximum flexibility to implement strategies. Ideally, start at the beginning of the tax year to maximize benefits throughout the year."
  },
  {
    question: "Is tax planning legal?",
    answer: "Yes, tax planning is completely legal and encouraged. It involves using legitimate deductions, exemptions, and strategies provided by tax laws. This is different from tax evasion, which is illegal. We ensure all strategies comply with regulations."
  },
  {
    question: "Do you handle tax planning for multiple countries?",
    answer: "Yes, we specialize in cross-border tax planning for UK, Hong Kong, and India. We help optimize taxes across jurisdictions, utilize double taxation agreements, and ensure compliance in all relevant countries."
  }
];

const FAQItem = ({ faq, index }: { faq: { question: string; answer: string }; index: number }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      custom={index}
      className="bg-card rounded-xl card-elevated border border-border overflow-hidden"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
      >
        <div className="flex items-start gap-3 flex-1">
          <HelpCircle size={20} className="text-secondary shrink-0 mt-1" />
          <h3 className="font-heading font-bold text-lg text-foreground pr-4">
            {faq.question}
          </h3>
        </div>
        <ChevronDown
          size={20}
          className={`text-secondary shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="px-6 pb-6"
        >
          <p className="text-muted-foreground pl-8">
            {faq.answer}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

const TaxPlanning = () => {
  return (
    <Layout>
      {/* Hero Section with Background Image */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1920&h=1080&fit=crop" 
            alt="Tax Planning" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/75" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div initial="hidden" animate="visible" className="max-w-3xl mx-auto text-center">
            <motion.h1 
              variants={fadeUp} 
              custom={0} 
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-primary-foreground mb-6"
            >
              Tax <span className="text-accent">Planning</span>
            </motion.h1>
            <motion.p 
              variants={fadeUp} 
              custom={1} 
              className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed mb-8"
            >
              Optimize your taxes legally and maximize wealth through strategic tax planning for UK, Hong Kong, and India. Expert guidance for individuals and businesses.
            </motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <Link to="/contact">
                <Button size="lg" className="bg-gradient-to-r from-accent to-amber-500 text-accent-foreground hover:from-accent/90 hover:to-amber-500/90">
                  Get Tax Advice <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Section 1: Regional Tax Planning */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
              className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4"
            >
              Regional Tax Planning Strategies
            </motion.h2>
            <motion.p 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              Tailored tax optimization for each jurisdiction
            </motion.p>
          </div>

          <div className="space-y-12">
            {regions.map((region, i) => (
              <motion.div
                key={region.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={i % 2 === 0 ? fadeLeft : fadeRight}
                custom={i}
                className="bg-card rounded-2xl overflow-hidden card-elevated border border-border group hover:shadow-2xl transition-all duration-300"
              >
                <div className={`grid md:grid-cols-2 gap-0 ${i % 2 === 1 ? 'md:grid-flow-dense' : ''}`}>
                  <div className={`relative h-80 md:h-auto overflow-hidden ${i % 2 === 1 ? 'md:col-start-2' : ''}`}>
                    <img 
                      src={region.image} 
                      alt={region.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                    <div className="absolute bottom-6 left-6">
                      <h3 className="font-heading font-bold text-3xl text-white">
                        {region.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-8">
                    <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                      {region.description}
                    </p>
                    <div className="pt-6 border-t border-border">
                      <h4 className="font-semibold text-foreground mb-3">Key Strategies:</h4>
                      <div className="flex flex-wrap gap-2">
                        {region.highlights.map((highlight, idx) => (
                          <span key={idx} className="px-3 py-1 bg-secondary/10 text-secondary text-sm rounded-full">
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Tax Services */}
      <section className="py-20 lg:py-28 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
              className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4"
            >
              Our Tax Planning Services
            </motion.h2>
            <motion.p 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              Comprehensive tax solutions for every need
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {taxServices.map((service, i) => (
              <motion.div
                key={service.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="bg-card rounded-xl overflow-hidden card-elevated border border-border group hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 font-heading font-bold text-2xl text-white">
                    {service.title}
                  </h3>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-secondary shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Benefits */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
              className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4"
            >
              Benefits of Tax Planning
            </motion.h2>
            <motion.p 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              Why strategic tax planning matters
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="bg-card rounded-xl p-6 card-elevated border border-border text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-4">
                  <benefit.icon className="text-secondary" size={32} />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Process */}
      <section className="py-20 lg:py-28 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
              className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4"
            >
              Our Tax Planning Process
            </motion.h2>
            <motion.p 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              Six-step approach to tax optimization
            </motion.p>
          </div>

          <div className="max-w-4xl mx-auto">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
                className="relative pl-16 pb-12 last:pb-0"
              >
                {i < processSteps.length - 1 && (
                  <div className="absolute left-[31px] top-16 bottom-0 w-0.5 bg-secondary/30" />
                )}
                <div className="absolute left-0 top-0 w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {step.step}
                </div>
                <div className="bg-card rounded-xl p-6 card-elevated border border-border">
                  <h3 className="font-heading font-bold text-xl text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: FAQs */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <motion.h2 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={0}
                className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4"
              >
                Frequently Asked Questions
              </motion.h2>
              <motion.p 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={1}
                className="text-muted-foreground text-lg"
              >
                Common questions about tax planning
              </motion.p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <FAQItem key={faq.question} faq={faq} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-r from-primary to-primary/80">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 
              variants={fadeUp} 
              custom={0} 
              className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-6"
            >
              Ready to Optimize Your Taxes?
            </motion.h2>
            <motion.p 
              variants={fadeUp} 
              custom={1} 
              className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg"
            >
              Start saving on taxes with expert planning strategies. Contact our tax advisors today for a consultation.
            </motion.p>
            <motion.div variants={fadeUp} custom={2} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-gradient-to-r from-accent to-amber-500 text-accent-foreground hover:from-accent/90 hover:to-amber-500/90">
                  <Phone className="mr-2" size={20} />
                  Schedule Consultation
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-white/90">
                  <Mail className="mr-2" size={20} />
                  Email Us
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default TaxPlanning;
