import { Facebook, Instagram, LinkedIn, Mail, TikTok, WhatsApp } from "@/components/Icons";

export const navItems = [
  { label: "Home", to: "/" },
  {
    label: "About Us",
    to: "/about",
    children: [
      { label: "Company Overview", to: "/about#company-overview" },
      { label: "Our Team", to: "/team" },
    ],
  },
  {
    label: "Our Services",
    to: "/services",
    children: [
      { label: "Global Trade", to: "/global-trade" },
      { label: "Business Registration & Compliance", to: "/services/business-registration" },
      { label: "Business & Foreign Consultancy", to: "/services/business-foreign-consultancy" },
      { label: "Business Development & Innovation", to: "/services/business-development" },
    ],
  },
  { label: "Products", to: "/products" },
  { label: "How We Work", to: "/how-we-work" },
  { 
    label: "Blog|News",
    to: "/news",
    children:[
      {label:"Blogs", to:"/blogs"},
      {label:"News", to:"/news"},
    ]

   },
  { label: "Contact Us", to: "/contact" },
];

export const footerSitemap = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Team", to: "/team" },
  { label: "Legal & Compliance", to: "/legal#company-information" },
  { label: "Our Services", to: "/services" },
  { label: "Global Trade", to: "/global-trade" },
  { label: "Partner Network", to: "/about#partner-network" },
  { label: "Blogs", to: "/blogs" },
  { label: "News", to: "/news" },
  { label: "Contact Us", to: "/contact" },
];

export const footerSocialLinks = [
  { label: "Email", icon: Mail, href: "mailto:info@ajrakimpex.com" },
  { label: "WhatsApp Channel", icon: WhatsApp, href: "https://whatsapp.com/channel/0029Vb9tRqY05MUdmvrAg10L" },
  { label: "Facebook", icon: Facebook, href: "https://www.facebook.com/ajrakimpex1" },
  { label: "Instagram", icon: Instagram, href: "https://www.instagram.com/ajrakimpex" },
  { label: "TikTok", icon: TikTok, href: "https://www.tiktok.com/@ajrakimpex1" },
  { label: "LinkedIn", icon: LinkedIn, href: "https://www.linkedin.com/in/ajrakimpex" },
];

