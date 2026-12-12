// Text of the legal pages. Review these with a lawyer before you rely on them.
// Contact details below come from the website footer.
export const LEGAL_UPDATED = "9 December 2026";
export const COMPANY = "Ajrak Impex International (SMC-Private) Limited";
export const CONTACT_EMAIL = "info@ajrakimpex.com";

export const legalDocuments = {
  privacy: {
    title: "Privacy Policy",
    intro: `${COMPANY} ("we", "us") respects your privacy. This policy explains what personal information we collect on this website, why, who we share it with, how long we keep it, and what rights you have.`,
    sections: [
      {
        title: "1. What we collect",
        paragraphs: ["We only collect what we need to run the website and handle your business requests:"],
        list: [
          "Account details you give when you sign up: full name, email address, company name (optional) and phone number (optional).",
          "Requests you send: quote, swatch and catalog requests, and the messages you write in them.",
          "Messages you send through the contact form.",
          "Comments and likes you post on blogs and news (comments require a login).",
          "Technical data needed to keep the site secure, such as the login session cookie and basic server logs.",
        ],
      },
      {
        title: "2. Why we use it",
        paragraphs: [
          "To create and secure your account, confirm your email address, and let you reset your password.",
          "To answer your requests and contact you about them, including sending samples and quotations.",
          "To moderate comments and protect the website from abuse.",
          "To meet our legal and accounting duties.",
        ],
      },
      {
        title: "3. Who we share it with",
        paragraphs: [
          "We do not sell your personal information. We share it only with our own staff and branch offices who handle your request, and with service providers that run the website (hosting, database and email sending) under contract. We may disclose information when the law requires it.",
        ],
      },
      {
        title: "4. Cookies",
        paragraphs: ["We use a login cookie so you stay signed in. See our Cookie Policy for details."],
      },
      {
        title: "5. How long we keep it",
        paragraphs: [
          "We keep account and request information for as long as your account exists and for a reasonable period after, for record-keeping and legal reasons. You can ask us to delete your account at any time (see section 6).",
        ],
      },
      {
        title: "6. Your rights",
        paragraphs: [
          `You can ask to see, correct or delete the personal information we hold about you, or to stop receiving non-essential messages. Email ${CONTACT_EMAIL} with the subject "Data request". We will reply within [30] days.`,
        ],
      },
      {
        title: "7. Security",
        paragraphs: [
          "Passwords are stored in encrypted form, the login cookie is protected from access by other scripts, and the website is served over a secure (HTTPS) connection. No system is completely secure, so please use a strong, unique password.",
        ],
      },
      {
        title: "8. Children",
        paragraphs: ["This website is for business use and is not directed at children under 18."],
      },
      {
        title: "9. Changes to this policy",
        paragraphs: [
          "We may update this policy. When we make a material change, we will tell registered users by email and ask them to accept the new version when they next log in. The date at the top shows when it was last changed.",
        ],
      },
      {
        title: "10. Contact",
        paragraphs: [`${COMPANY}, Head Office: Gulshan-e-Hadeed Phase 2, Bin Qasim Town Road, Karachi. Email: ${CONTACT_EMAIL}. Phone: +92-300-5310821.`],
      },
    ],
  },

  terms: {
    title: "Terms of Service",
    intro: "These terms apply when you use this website, create an account, or send us a request. By creating an account, you agree to them.",
    sections: [
      {
        title: "1. Using the website",
        paragraphs: [
          "You must give accurate information when you register, keep your password private, and be responsible for activity on your account.",
          "You must not use the website to send spam, attack or overload it, copy its content for commercial use without permission, or post unlawful, abusive or misleading material.",
        ],
      },
      {
        title: "2. Accounts and approval",
        paragraphs: [
          "You must confirm your email address before you can log in. We may suspend or remove an account that breaks these terms.",
          "Customer accounts may be reviewed and approved by us before some features are available. We may assign you to a branch office.",
        ],
      },
      {
        title: "3. Requests and quotations",
        paragraphs: [
          "Submitting a quote, swatch or catalog request is not an order. Prices, availability, specifications and delivery times are confirmed in writing by us. Quotations are valid for the period stated on them.",
        ],
      },
      {
        title: "4. Comments",
        paragraphs: [
          "Comments on blogs and news must be lawful and respectful. We may remove any comment and may stop a user from commenting. You keep ownership of your comment, and you give us permission to display it on the website.",
        ],
      },
      {
        title: "5. Content on this website",
        paragraphs: [
          "The text, images and design belong to Ajrak Impex International or are used with permission. Information on the website, including trade figures and market data, is for general information only. See the Disclaimer.",
        ],
      },
      {
        title: "6. Limitation of liability",
        paragraphs: [
          "To the extent allowed by law, we are not liable for indirect or consequential losses arising from use of the website. Nothing in these terms limits liability that cannot be limited by law.",
        ],
      },
      {
        title: "7. Changes",
        paragraphs: [
          "We may change these terms. For material changes we will email registered users and ask them to accept the new terms at their next login.",
        ],
      },
      {
        title: "8. Governing law",
        paragraphs: ["These terms are governed by the laws of Pakistan. Courts in Karachi have jurisdiction, subject to any mandatory rights you have."],
      },
      {
        title: "9. Contact",
        paragraphs: [`Questions about these terms: ${CONTACT_EMAIL}.`],
      },
    ],
  },

  refund: {
    title: "Refund, Return & Shipping Policy",
    intro: "This policy explains how orders, shipping, returns and refunds work for products bought through Ajrak Impex International.",
    sections: [
      {
        title: "1. How orders work",
        paragraphs: [
          "Orders are placed through a quotation. You send a request through your account, we confirm price, quantity, delivery terms and payment method in writing, and the order starts when you accept that quotation.",
          "The website does not take online card payments at this time. Payment terms are stated on each quotation or invoice.",
        ],
      },
      {
        title: "2. Shipping",
        paragraphs: [
          "Shipping methods, delivery times and costs (including Incoterms, such as FOB, CIF or DAP, where used) are stated on your quotation. Delivery times are estimates and depend on customs and carrier schedules.",
        ],
      },
      {
        title: "3. Samples",
        paragraphs: [
          "Swatch and sample requests are sent to the branch office named in your request. Sample charges, if any, are shown in your quotation.",
        ],
      },
      {
        title: "4. Damaged or wrong goods",
        paragraphs: [
          "Tell us within [7] days of delivery if goods arrive damaged, incomplete or different from the order. Send photos and the packing list. We will investigate and agree on a replacement, credit or refund.",
        ],
      },
      {
        title: "5. Returns",
        paragraphs: [
          "Goods made to your specification, or cut or used goods, cannot be returned unless we agree in writing. Return shipping costs are paid by the party responsible for the problem.",
        ],
      },
      {
        title: "6. Refunds",
        paragraphs: [
          "Approved refunds are paid by the same method used for payment, within [14] working days of approval, unless we agree another method in writing.",
        ],
      },
      {
        title: "7. Contact",
        paragraphs: [`For orders, shipping or returns, email ${CONTACT_EMAIL} or call +92-300-5310821.`],
      },
    ],
  },

  disclaimer: {
    title: "Disclaimer",
    intro: "Please read this disclaimer before relying on information on this website.",
    sections: [
      {
        title: "1. General information",
        paragraphs: [
          "The information on this website is provided for general information about Ajrak Impex International and the trade activities we offer. It is not professional, financial, legal or tax advice.",
        ],
      },
      {
        title: "2. Figures and estimates",
        paragraphs: [
          "Production, export and price figures come from published sources and our own calculations. Where a figure is our calculation or an estimate, the article says so. Figures change over time and may not be accurate for your situation.",
        ],
      },
      {
        title: "3. No offer",
        paragraphs: [
          "Product descriptions, prices and images on this website are not a binding offer. Terms are confirmed only in a written quotation or contract.",
        ],
      },
      {
        title: "4. Third-party links",
        paragraphs: ["We are not responsible for the content of websites we link to."],
      },
      {
        title: "5. Liability",
        paragraphs: [
          "We take care to keep the website accurate, but we do not guarantee that it is complete or error-free. To the extent allowed by law, we exclude liability for loss arising from use of the information here.",
        ],
      },
      {
        title: "6. Contact",
        paragraphs: [`If you spot an error, email ${CONTACT_EMAIL} and we will review it.`],
      },
    ],
  },

  copyright: {
    title: "Copyright & Image Credits",
    intro: "This page explains who owns the content on this website and how to ask us to remove material.",
    sections: [
      {
        title: "1. Our content",
        paragraphs: [
          "The text, graphics, logos and layout of this website are owned by Ajrak Impex International (SMC-Private) Limited unless stated otherwise. You may read and share pages for personal or business information, with a link back to the original. Please do not copy content for commercial use without written permission.",
        ],
      },
      {
        title: "2. Images",
        paragraphs: [
          "Photographs and graphics are our own, licensed for our use, or used with permission. Where an image is from another producer or a stock library, the caption or article gives the credit.",
        ],
      },
      {
        title: "3. Trademarks",
        paragraphs: ["Product and company names of other businesses are trademarks of their owners and are used for identification only."],
      },
      {
        title: "4. Removal requests",
        paragraphs: [
          `If you believe material on this website infringes your copyright or other rights, email ${CONTACT_EMAIL} with the subject "Copyright notice". Include the page address, what you own, and your contact details. We will review it and remove or correct the material where appropriate.`,
        ],
      },
    ],
  },

  cookies: {
    title: "Cookie Policy",
    intro: "Cookies are small files a website stores in your browser. This page explains which ones we use.",
    sections: [
      {
        title: "1. Cookies we use",
        paragraphs: [],
        list: [
          "Login session cookie (ajrak_session): keeps you logged in. It is httpOnly, so scripts cannot read it. If you tick \"Remember me\" when you log in, it lasts 30 days. If you do not, it ends when you close the browser, and in any case after 1 day. The site cannot work for logged-in users without it. It is a necessary cookie.",
          "Cookie choice (stored in your browser's local storage): remembers whether you accepted or declined the cookie notice, so it is not shown again.",
        ],
      },
      {
        title: "2. Advertising and analytics",
        paragraphs: [
          "We do not currently use advertising cookies or analytics cookies. If we add them in future, we will update this page and ask for your consent first.",
        ],
      },
      {
        title: "3. Managing cookies",
        paragraphs: [
          "You can delete cookies or block them in your browser settings. Blocking the login cookie means you will not be able to stay logged in.",
        ],
      },
      {
        title: "4. Contact",
        paragraphs: [`Questions about cookies: ${CONTACT_EMAIL}.`],
      },
    ],
  },
};
