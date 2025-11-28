import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private data = {
  "site": {
    "site_name": "PGT ManPower OEP",
    "tagline": "Your Trusted Overseas Employment Partner",
    "primary_color": "#0A8A4E",
    "secondary_color": "#006E37",
    "accent_color": "#F5F5F5"
  },
  "header": {
    "topbar": {
      "phone": "+92 300 8575999",
      "email": "info@pgtmanpoweroep.com",
      "address": "Office No. 205, 2nd Floor, Al-Mustafa Center, Main Gizri Road, Karachi",
      "timing": "Mon - Sat: 9:00 AM - 6:00 PM"
    },
    "menu": [
      { "name": "Home", "path": "#home" },
      { "name": "About", "path": "#about" },
      { "name": "Services", "path": "#services" },
      { "name": "Industries", "path": "#industries" },
      { "name": "Careers", "path": "#jobs" },
      { "name": "Portfolio", "path": "#portfolio" },
      { "name": "FAQ", "path": "#faq" },
      { "name": "Contact", "path": "#contact" }
    ]
  },
  "pages": {
    "home": {
      "hero_section": {
        "title": "Build a Global Workforce with Trusted Manpower Solutions",
        "subtitle": "PGT ManPower OEP connects skilled Pakistani professionals with verified, legal, and secure overseas job opportunities. We handle the entire process, from recruitment to departure.",
        "cta_primary": { "text": "Hire Talent", "link": "#contact" },
        "cta_secondary": { "text": "Find a Job", "link": "#jobs" }
      },
      "why_choose_us": {
        "title": "Why Choose PGT ManPower OEP?",
        "points": [
          {
            "icon": "https://picsum.photos/seed/license/80",
            "title": "Government Licensed",
            "text": "Fully licensed by the Government of Pakistan, ensuring all processes are legal and compliant."
          },
          {
            "icon": "https://picsum.photos/seed/transparent/80",
            "title": "100% Transparent",
            "text": "No hidden costs. Clear breakdown of all fees and charges from the very beginning."
          },
          {
            "icon": "https://picsum.photos/seed/verified/80",
            "title": "Verified Job Offers",
            "text": "Every job order is verified and backed by a valid demand letter and company credentials."
          },
          {
            "icon": "https://picsum.photos/seed/support/80",
            "title": "End-to-End Support",
            "text": "We guide you through every step: documentation, visa, medical, ticketing, and pre-departure briefing."
          }
        ]
      },
      "statistics": {
        "title": "Our Impact in Numbers",
        "figures": [
          { "number": "1000+", "label": "Candidates Placed" },
          { "number": "50+", "label": "International Clients" },
          { "number": "25+", "label": "Industries Served" },
          { "number": "15+", "label": "Years of Experience" }
        ]
      }
    },
    "about": {
      "title": "Your Gateway to Global Opportunities",
      "intro_text": "PGT ManPower OEP is a premier licensed Overseas Employment Promoter dedicated to bridging the gap between skilled Pakistani professionals and the international job market. We provide comprehensive, reliable, and ethical recruitment solutions.",
      "about_image": "https://picsum.photos/seed/team/600/400",
      "mission": {
        "title": "Our Mission",
        "text": "To empower individuals by providing secure, verified overseas employment opportunities that foster professional growth and financial prosperity, while delivering dependable and qualified manpower to our international partners."
      },
      "vision": {
        "title": "Our Vision",
        "text": "To be the most trusted and recognized manpower recruitment agency from Pakistan, renowned for our integrity, efficiency, and commitment to human resource development."
      },
      "values": [
        { "title": "Integrity", "description": "We conduct all our business with honesty and transparency." },
        { "title": "Excellence", "description": "We strive for the highest quality in every service we provide." },
        { "title": "Commitment", "description": "We are dedicated to the success of both our candidates and clients." },
        { "title": "Care", "description": "We treat every candidate with respect and provide unwavering support." }
      ]
    },
    "services": {
      "title": "Our Comprehensive Services",
      "intro_text": "We manage the entire recruitment lifecycle, providing a seamless and hassle-free experience for both employers and job seekers.",
      "list": [
        { "id": 1, "icon": "https://picsum.photos/seed/recruitment/80", "title": "Manpower Recruitment & Sourcing", "description": "We connect international employers with pre-screened, skilled, and qualified manpower tailored to specific industry needs." },
        { "id": 2, "icon": "https://picsum.photos/seed/employment/80", "title": "Overseas Employment for Candidates", "description": "We provide skilled professionals with access to a wide range of verified and secure job opportunities across the globe." },
        { "id": 3, "icon": "https://picsum.photos/seed/visa/80", "title": "Visa Processing & Consular Services", "description": "Full support for visa application, stamping, consular appointments, and coordination with relevant embassies." },
        { "id": 4, "icon": "https://picsum.photos/seed/consular/80", "title": "Documentation & Attestation", "description": "Assistance with all necessary documentation, including educational certificates, experience letters, and government attestations from MOFA, etc." },
        { "id": 5, "icon": "https://picsum.photos/seed/portfolio/80", "title": "Portfolio & Job Order Management", "description": "Managing employer demand letters, job orders, and ensuring all client-side documentation is complete and accurate." },
        { "id": 6, "icon": "https://picsum.photos/seed/ticket/80", "title": "Travel & Ticketing Assistance", "description": "Complete pre-departure orientation, travel arrangements, and secure air ticketing for a smooth transition to your new job." }
      ]
    },
    "industries": {
      "title": "Industries We Serve",
      "intro_text": "We provide qualified personnel for diverse sectors worldwide, understanding the unique demands of each industry.",
      "list": [
        "Construction", "Healthcare", "Hospitality", "Engineering", "Transportation", "Information Technology", "Administration", "Security", "Automotive", "Manufacturing & General Labor"
      ]
    },
    "jobs": {
      "title": "Current Job Opportunities",
      "intro_text": "Explore our latest verified job openings. We regularly update this list with new demands from our international clients.",
      "cta": "Submit Your CV",
      "list": [
        { "id": "SA-2024-CON01", "title": "AC Technician", "country": "Saudi Arabia", "city": "Riyadh", "experience": "3-5 Years", "vacancies": 15, "status": "Open" },
        { "id": "UAE-2024-HOS02", "title": "Hotel Cleaner", "country": "UAE", "city": "Dubai", "experience": "1-2 Years", "vacancies": 10, "status": "Open" },
        { "id": "QA-2024-TRN03", "title": "Heavy Truck Driver", "country": "Qatar", "city": "Doha", "experience": "5+ Years", "vacancies": 8, "status": "Open" },
        { "id": "SA-2024-GEN04", "title": "General Labor", "country": "Saudi Arabia", "city": "Jeddah", "experience": "0-1 Years", "vacancies": 50, "status": "Open" }
      ]
    },
    "process": {
      "title": "Our Recruitment Process",
      "subtitle": "A simple, transparent, and efficient journey from application to deployment.",
      "steps": [
        { "step": 1, "title": "Job Matching", "description": "We match your skills with suitable overseas job openings." },
        { "step": 2, "title": "Documentation", "description": "We assist in preparing and attesting all required documents." },
        { "step": 3, "title": "Visa & Medical", "description": "We facilitate the visa application and mandatory medical tests." },
        { "step": 4, "title": "Pre-Departure & Travel", "description": "We provide briefing and arrange your travel to the destination country." }
      ]
    },
    "portfolio": {
      "title": "Our Success Stories",
      "intro_text": "A glimpse of our successful partnerships and large-scale manpower supply projects.",
      "list": [
        { "title": "Saudi Arabia Construction Recruitment", "image": "https://picsum.photos/seed/saudi/600/400", "description": "Successfully supplied over 200 skilled workers for major infrastructure and construction projects in Riyadh and Jeddah.", "client_sector": "Construction" },
        { "title": "UAE Hospitality Staffing", "image": "https://picsum.photos/seed/uae/600/400", "description": "Recruited and deployed a complete team of hotel staff for leading hotel chains in Dubai and Abu Dhabi.", "client_sector": "Hospitality" },
        { "title": "Qatar Transportation Manpower", "image": "https://picsum.photos/seed/qatar/600/400", "description": "Delivered experienced LTV and HTV drivers for logistics and transportation companies across Qatar.", "client_sector": "Logistics" }
      ]
    },
    "testimonials": {
      "title": "What Our Candidates & Clients Say",
      "list": [
        { "name": "Abdul Rehman", "country": "Saudi Arabia", "position": "AC Technician", "feedback": "PGT ManPower helped me get a verified job quickly. The entire process was smooth, transparent, and their team was supportive throughout.", "photo": "https://picsum.photos/seed/user1/100" },
        { "name": "Naeem Khan", "country": "UAE", "position": "Heavy Driver", "feedback": "Very professional team. My visa and travel arrangements were handled perfectly. I highly recommend their services for anyone looking for honest overseas employment.", "photo": "https://picsum.photos/seed/user2/100" },
        { "name": "Mr. Al-Mansoori", "country": "Client from UAE", "position": "HR Manager", "feedback": "We have been partnering with PGT ManPower for years. They understand our requirements and consistently provide qualified and reliable staff for our projects.", "photo": "https://picsum.photos/seed/client1/100" }
      ]
    },
    "faq": {
      "title": "Frequently Asked Questions",
      "list": [
        { "question": "Are the overseas jobs verified and legal?", "answer": "Absolutely. Every job offer we share is verified and has the necessary approvals from the Bureau of Emigration & Overseas Employment (BEOE) in Pakistan, ensuring it is 100% legal and secure." },
        { "question": "How can I apply for a job?", "answer": "You can apply by calling us, sending your CV to our email, or by visiting our office in Karachi for a direct consultation." },
        { "question": "What fees do you charge?", "answer": "We only charge government-approved service fees, which are communicated with full transparency upfront. There are no hidden costs." },
        { "question": "What documents are required?", "answer": "Typically, you will need your CV, CNIC, passport, educational certificates, experience letters, and photographs. We guide you through the specific requirements for each job." },
        { "question": "Do you provide pre-departure orientation?", "answer": "Yes, we conduct a comprehensive pre-departure briefing to prepare you for the new work environment, culture, and laws of the destination country." }
      ]
    },
    "contact": {
      "title": "Get In Touch",
      "subtitle": "Reach out to us for any inquiries about our services or to start your overseas employment journey.",
      "details": {
        "phone": "+92 300 8575999",
        "email": "info@pgtmanpoweroep.com",
        "location": "Office No. 205, 2nd Floor, Al-Mustafa Center, Main Gizri Road, Karachi, Pakistan",
        "business_hours": "Monday - Saturday, 9:00 AM - 6:00 PM"
      },
      "map_embed_url": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.892994065261!2d67.03502831500305!3d24.86752098405108!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e1a6e344e83%3A0x839b23f20f0b4a7d!2sClifton%2C%2oKarachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1625576295321!5m2!1sen!2s"
    }
  },
  "footer": {
    "about": {
      "title": "PGT ManPower OEP",
      "text": "A licensed Overseas Employment Promoter dedicated to connecting skilled Pakistani talent with global opportunities through legal, transparent, and reliable services."
    },
    "quick_links": {
      "title": "Quick Links",
      "links": [
        { "name": "Home", "path": "#home" },
        { "name": "About", "path": "#about" },
        { "name": "Services", "path": "#services" },
        { "name": "Careers", "path": "#jobs" },
        { "name": "Contact", "path": "#contact" }
      ]
    },
     "services_links": {
      "title": "Our Services",
      "links": ["Manpower Recruitment", "Visa Processing", "Documentation", "Travel & Ticketing", "Portfolio Management"]
    },
    "contact_info": {
      "title": "Contact Us",
      "phone": "+92 300 8575999",
      "email": "info@pgtmanpoweroep.com",
      "address": "Office No. 205, 2nd Floor, Al-Mustafa Center, Main Gizri Road, Karachi"
    },
    "social": {
      "facebook": "#",
      "instagram": "#",
      "linkedin": "#"
    },
    "copyright": "© 2025 PGT ManPower OEP. All Rights Reserved."
  }
};

  readonly site = signal(this.data.site);
  readonly header = signal(this.data.header);
  readonly pages = signal(this.data.pages);
  readonly footer = signal(this.data.footer);
}