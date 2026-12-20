import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";
import StigmaAssistConsole from "@/components/StigmaAssistConsole";
import { StigmaAssistScopeCard, StigmaAssistSlaCard } from "@/components/StigmaAssistMiniCards";

export const metadata: Metadata = {
  title: "24/7 IT Support & Helpdesk in Quebec | Stigma Technologies",
  description:
    "Unlimited 24/7 IT technical support & helpdesk in Quebec and Canada powered by Stigma Assist and our certified Montreal engineers: under 15-minute response, proactive resolution, workstation management, and ongoing guidance.",
  alternates: {
    canonical: "https://stigmatech.ca/en/services/it-support-24-7",
    languages: {
      "fr-CA": "https://stigmatech.ca/services/soutien-ti-24-7",
      "en-CA": "https://stigmatech.ca/en/services/it-support-24-7",
    },
  },
  openGraph: {
    title: "24/7 IT Support & Helpdesk in Quebec | Stigma Technologies",
    description:
      "Unlimited 24/7 IT technical support & helpdesk in Quebec and Canada: under 15-minute response, proactive resolution, and monthly executive reporting.",
    url: "https://stigmatech.ca/en/services/it-support-24-7",
    locale: "en_CA",
    type: "website",
  },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://stigmatech.ca/en"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "24/7 IT Support & Helpdesk in Quebec",
          "item": "https://stigmatech.ca/en/services/it-support-24-7"
        }
      ]
    },
    {
      "@type": "Service",
      "name": "24/7 IT Support & Helpdesk in Quebec",
      "serviceType": "Managed IT Technical Support & Helpdesk",
      "inLanguage": "en-CA",
      "provider": {
        "@type": "Organization",
        "name": "Stigma Technologies",
        "url": "https://stigmatech.ca"
      },
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Quebec"
        },
        {
          "@type": "Country",
          "name": "Canada"
        }
      ],
      "url": "https://stigmatech.ca/en/services/it-support-24-7",
      "description": "Unlimited 24/7 IT technical support & helpdesk in Quebec and Canada powered by Stigma Assist and certified Montreal engineers: under 15-minute response, proactive resolution, and monthly executive reporting."
    },
    {
      "@type": "FAQPage",
      "inLanguage": "en-CA",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is typically included in a Stigma Technologies IT Support & Helpdesk plan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our IT support plan is a fixed-fee monthly agreement that provides continuous technical assistance for your users and ongoing workstation maintenance. It is offered in three tiers: Essential (unlimited remote helpdesk during business hours, RMM monitoring, automated patching, and monthly reporting), Growth (adds full HR onboarding/offboarding on Microsoft 365 and Intune, accelerated SLAs, and bi-monthly review meetings), and Enterprise 24/7 (24/7 critical response in under 15 minutes, vCIO advisory, Law 25 compliance, and advanced cybersecurity)."
          }
        },
        {
          "@type": "Question",
          "name": "How much does an IT technical support and helpdesk service cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pricing depends on the size and complexity of your IT fleet. Four factors determine the monthly rate: the number of users and devices covered, required coverage hours (business hours or 24/7), desired automation and security level (EDR, identity management, backups), and employee turnover volume. We provide a fixed monthly per-user rate following an initial audit of your environment."
          }
        },
        {
          "@type": "Question",
          "name": "What is your response time for urgent requests?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "With Stigma Assist and our certified engineers based in Montreal, critical and blocking requests are picked up in under 15 minutes. Your employees can open a ticket directly from Microsoft Teams, by phone, or by email, and a technician who already knows your infrastructure connects remotely right away."
          }
        },
        {
          "@type": "Question",
          "name": "What is covered day to day for our employees?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Everything your teams need to work without friction: Windows and macOS troubleshooting, Microsoft 365 configuration (Outlook, Teams, SharePoint, OneDrive), VPN and Wi-Fi troubleshooting, printer and peripheral management, new-hire workstation preparation, and ongoing security updates."
          }
        },
        {
          "@type": "Question",
          "name": "How quickly are routine requests and employee onboardings handled?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Everyday troubleshooting and access changes are resolved the same business day. Workstation setups and new-hire onboardings are ready before day one thanks to our automated Intune and Autopilot profiles. Larger infrastructure projects are clearly scheduled upfront."
          }
        },
        {
          "@type": "Question",
          "name": "Can you take over an IT environment set up by another provider?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, always starting with an onboarding audit. We inspect your Microsoft 365 tenant, workstations, backups, and security policies before taking over. If initial remediation is needed to stabilize your environment, we present it transparently before you sign."
          }
        },
        {
          "@type": "Question",
          "name": "How does this differ from an internal IT team?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We can operate as your full IT department or in co-managed IT mode alongside your internal lead. Either way, you get uninterrupted 24/7 coverage through vacations and sick leave, enterprise-grade telemetry and automation tools, and a bench of engineers specialized in cloud, networking, and cybersecurity."
          }
        },
        {
          "@type": "Question",
          "name": "What happens if we need a major project outside the monthly plan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Any major initiative—such as migrating servers to Azure, wiring a new headquarters, or deploying AI agents—is scoped under a dedicated proposal delivered by our special projects team. That way, your helpdesk team remains 100% focused on day-to-day user support with zero slowdown."
          }
        },
        {
          "@type": "Question",
          "name": "How is service performance measured month over month?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Every month, we deliver an executive report detailing ticket volume resolved, average response time, employee satisfaction scores, and workstation compliance status. You have objective data to evaluate our performance and substantiate your IT budget with leadership."
          }
        }
      ]
    }
  ]
};

const beforeBuildContent = `
<main id="main"><section class="svc-hero"><div class="svc-hero__tex" aria-hidden="true"></div><div class="container svc-hero__inner"><span class="label">24/7 Technical Support &amp; Helpdesk</span><h1 class="svc-hero__title"><span>Unlimited IT Support &amp; Helpdesk</span> for your teams</h1><p class="svc-hero__sub">Your operations need to move at the pace of your growth, not the crawl of IT disruptions. Powered by Stigma Assist and our certified engineers in Montreal, our 24/7 support desk delivers under 15-minute response times, proactive incident resolution, full workstation management, and a monthly executive report.</p><a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/contact"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Contact Us</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a></div></section><section class="section evo"><div class="container"><div class="evo__head"><span class="label">Day to Day</span><h2 class="evo__heading">What happens when IT support is purely reactive</h2></div><div class="evo__grid"><div class="evo__col"><div class="evo__colhead"><span class="evo__kicker">The Problem</span><span class="evo__coltitle">Traditional IT Provider</span></div><div class="evo__cards"><article class="evo-card evo-card--light"><span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 9L18.005 20.3463C17.8369 21.3026 17.0062 22 16.0353 22H7.96474C6.99379 22 6.1631 21.3026 5.99496 20.3463L4 9"/><path d="M21 6L15.375 6M3 6L8.625 6M8.625 6V4C8.625 2.89543 9.52043 2 10.625 2H13.375C14.4796 2 15.375 2.89543 15.375 4V6M8.625 6L15.375 6"/></svg></span><h3>No technician truly knows your environment</h3><p>Every ticket lands with a different agent who doesn&rsquo;t know your configurations, permissions, or line-of-business software. A simple permission change or new-hire onboarding turns into days of back-and-forth.</p></article><article class="evo-card evo-card--light"><span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4V2M15 4V6M15 4H10.5M3 10V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V10H3Z"/><path d="M3 10V6C3 4.89543 3.89543 4 5 4H7"/><path d="M7 2V6"/><path d="M21 10V6C21 4.89543 20.1046 4 19 4H18.5"/></svg></span><h3>Your teams work around the helpdesk instead of using it</h3><p>Requests pile up in a queue with zero visibility. Frustrated by the delays, staff cobble together unapproved workarounds (&ldquo;Shadow IT&rdquo;) that expose the company.</p></article><article class="evo-card evo-card--light"><span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3.6V20.4C21 20.7314 20.7314 21 20.4 21H3.6C3.26863 21 3 20.7314 3 20.4V3.6C3 3.26863 3.26863 3 3.6 3H20.4C20.7314 3 21 3.26863 21 3.6Z"/></svg></span><h3>A year of improvised fixes leads to a costly rebuild</h3><p>Quick-and-dirty patches degrade your Active Directory policies, Microsoft 365 setup, and workstations. One day, a critical update stalls production and forces an emergency overhaul.</p></article></div></div><div class="evo__col"><div class="evo__colhead"><span class="evo__kicker">The Solution</span><span class="evo__coltitle evo__coltitle--brand"><img src="/assets/img/mark.svg" alt="" class="evo__logo" width="57" height="57"><span>The Stigma Assist Approach</span></span></div><div class="evo__cards evo__cards--dark"><div class="evo__scene" aria-hidden="true"></div><article class="evo-card evo-card--dark"><span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 10V3L5 14H11V21L19 10H13Z"/></svg></span><h3>Response in under 15 minutes, 24/7</h3><p>A blocked VPN before a client presentation, a new laptop needed by Monday, or a Microsoft 365 license required on the spot: everything is handled by Stigma Assist and our Montreal engineers under guaranteed SLAs.</p></article><article class="evo-card evo-card--dark"><span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.21173 15.1113L2.52473 12.4243C2.29041 12.1899 2.29041 11.8101 2.52473 11.5757L5.21173 8.88873C5.44605 8.65442 5.82595 8.65442 6.06026 8.88873L8.74727 11.5757C8.98158 11.8101 8.98158 12.1899 8.74727 12.4243L6.06026 15.1113C5.82595 15.3456 5.44605 15.3456 5.21173 15.1113Z"/><path d="M11.5757 21.475L8.88874 18.788C8.65443 18.5537 8.65443 18.1738 8.88874 17.9395L11.5757 15.2525C11.8101 15.0182 12.19 15.0182 12.4243 15.2525L15.1113 17.9395C15.3456 18.1738 15.3456 18.5537 15.1113 18.788L12.4243 21.475C12.19 21.7094 11.8101 21.7094 11.5757 21.475Z"/><path d="M11.5757 8.7475L8.88874 6.06049C8.65443 5.82618 8.65443 5.44628 8.88874 5.21197L11.5757 2.52496C11.8101 2.29065 12.19 2.29065 12.4243 2.52496L15.1113 5.21197C15.3456 5.44628 15.3456 5.82618 15.1113 6.06049L12.4243 8.7475C12.19 8.98181 11.8101 8.98181 11.5757 8.7475Z"/><path d="M17.9396 15.1113L15.2526 12.4243C15.0183 12.1899 15.0183 11.8101 15.2526 11.5757L17.9396 8.88873C18.174 8.65442 18.5539 8.65442 18.7882 8.88873L21.4752 11.5757C21.7095 11.8101 21.7095 12.1899 21.4752 12.4243L18.7882 15.1113C18.5539 15.3456 18.174 15.3456 17.9396 15.1113Z"/></svg></span><h3>A standardized, secure IT fleet</h3><p>Every intervention follows your Zero-Trust security policies and Law 25 requirements. Whether you have 30 or 500 employees across Quebec and Canada, every workstation remains uniform, compliant, and fast.</p></article><article class="evo-card evo-card--dark"><span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H15M9 21V16M9 21H3.6C3.26863 21 3 20.7314 3 20.4V16.6C3 16.2686 3.26863 16 3.6 16H9M15 21V9M15 21H20.4C20.7314 21 21 20.7314 21 20.4V3.6C21 3.26863 20.7314 3 20.4 3H15.6C15.2686 3 15 3.26863 15 3.6V9M15 9H9.6C9.26863 9 9 9.26863 9 9.6V16" stroke-width="1.5"/></svg></span><h3>A clear monthly report for your leadership</h3><p>Every month ends with an executive report detailing requests handled, resolution times, patch status, and fleet health. You measure the tangible value of your IT investment.</p></article></div></div></div></div></section><section class="section foundation"><div class="container"><div class="foundation__head"><div><span class="label">What Your Plan Covers</span><h2 class="foundation__heading">Four IT concerns you no longer have to worry about</h2></div></div><div class="foundation__grid"><article class="found-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21.4V2.6C4 2.26863 4.26863 2 4.6 2H16.2515C16.4106 2 16.5632 2.06321 16.6757 2.17574L19.8243 5.32426C19.9368 5.43679 20 5.5894 20 5.74853V21.4C20 21.7314 19.7314 22 19.4 22H4.6C4.26863 22 4 21.7314 4 21.4Z"/><path d="M8 10L16 10"/><path d="M8 18L16 18"/><path d="M8 14L12 14"/><path d="M16 2V5.4C16 5.73137 16.2686 6 16.6 6H20"/></svg></span><h3>User Support &amp; HR Onboarding</h3><p>Microsoft 365 account creation, Intune/Autopilot provisioning, access management, software troubleshooting, and secure offboarding. Your new hires are productive from their very first hour.</p></article><article class="found-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 11.5L11.5 14.5L16.5 9.5"/><path d="M5 18L3.13036 4.91253C3.05646 4.39524 3.39389 3.91247 3.90398 3.79912L11.5661 2.09641C11.8519 2.03291 12.1481 2.03291 12.4339 2.09641L20.096 3.79912C20.6061 3.91247 20.9435 4.39524 20.8696 4.91252L19 18C18.9293 18.495 18.5 21.5 12 21.5C5.5 21.5 5.07071 18.495 5 18Z"/></svg></span><h3>Proactive Monitoring &amp; Patching</h3><p>24/7 RMM monitoring, automated Windows, macOS, and third-party updates, and endpoint health checks. Most issues are resolved in the background before an employee ever notices.</p></article><article class="found-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.21173 15.1113L2.52473 12.4243C2.29041 12.1899 2.29041 11.8101 2.52473 11.5757L5.21173 8.88873C5.44605 8.65442 5.82595 8.65442 6.06026 8.88873L8.74727 11.5757C8.98158 11.8101 8.98158 12.1899 8.74727 12.4243L6.06026 15.1113C5.82595 15.3456 5.44605 15.3456 5.21173 15.1113Z"/><path d="M11.5757 21.475L8.88874 18.788C8.65443 18.5537 8.65443 18.1738 8.88874 17.9395L11.5757 15.2525C11.8101 15.0182 12.19 15.0182 12.4243 15.2525L15.1113 17.9395C15.3456 18.1738 15.3456 18.5537 15.1113 18.788L12.4243 21.475C12.19 21.7094 11.8101 21.7094 11.5757 21.475Z"/><path d="M11.5757 8.7475L8.88874 6.06049C8.65443 5.82618 8.65443 5.44628 8.88874 5.21197L11.5757 2.52496C11.8101 2.29065 12.19 2.29065 12.4243 2.52496L15.1113 5.21197C15.3456 5.44628 15.3456 5.82618 15.1113 6.06049L12.4243 8.7475C12.19 8.98181 11.8101 8.98181 11.5757 8.7475Z"/><path d="M17.9396 15.1113L15.2526 12.4243C15.0183 12.1899 15.0183 11.8101 15.2526 11.5757L17.9396 8.88873C18.174 8.65442 18.5539 8.65442 18.7882 8.88873L21.4752 11.5757C21.7095 11.8101 21.7095 12.1899 21.4752 12.4243L18.7882 15.1113C18.5539 15.3456 18.174 15.3456 17.9396 15.1113Z"/></svg></span><h3>An architecture that stays clean over time</h3><p>Your Intune policies, Entra ID security groups, and hardware inventory are documented and maintained continuously to prevent technical drift as you scale.</p></article><article class="found-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 20V19C1 15.134 4.13401 12 8 12V12C11.866 12 15 15.134 15 19V20"/><path d="M13 14V14C13 11.2386 15.2386 9 18 9V9C20.7614 9 23 11.2386 23 14V14.5"/><path d="M8 12C10.2091 12 12 10.2091 12 8C12 5.79086 10.2091 4 8 4C5.79086 4 4 5.79086 4 8C4 10.2091 5.79086 12 8 12Z"/><path d="M18 9C19.6569 9 21 7.65685 21 6C21 4.34315 19.6569 3 18 3C16.3431 3 15 4.34315 15 6C15 7.65685 16.3431 9 18 9Z"/></svg></span><h3>A dedicated team based in Montreal</h3><p>The same certified engineers support your company month after month. Requests come in directly via Teams, email, or phone through Stigma Assist—without ever having to re-explain your business context.</p></article></div></div></section>`;

const shapeContent = `<section class="section shape"><div class="container shape__grid"><div class="shape__text"><span class="label">The Monthly Executive Report</span><h2 class="shape__heading" data-no-roll>An IT report you can forward straight to the executive committee</h2><p>Six months in, finance inevitably asks what the IT support agreement is delivering. Operations leaders lose that conversation when the work consists of invisible fixes nobody documented.</p><p>That is why every month closes with a complete report: requests received, response times, incidents prevented, new devices deployed, and system compliance status. Our clients forward it directly to their CEO and board of directors.</p><p class="shape__note">It also lets you evaluate and renew your IT partnership on hard evidence rather than gut feeling.</p></div><figure class="doc"><div class="doc__bar"><span class="doc__title">Monthly IT Summary</span><span class="doc__period">Monthly Sample</span></div><ol class="doc__list"><li class="doc__row"><span class="doc__when">Week 1</span><div class="doc__body"><span class="doc__tag doc__tag--launch">HR Onboarding</span><p>Autopilot preparation and deployment of 6 new laptops and Microsoft 365 accounts ahead of the Monday morning onboarding cohort.</p></div><span class="doc__done">Completed</span></li><li class="doc__row"><span class="doc__when">Week 2</span><div class="doc__body"><span class="doc__tag doc__tag--launch">Access &amp; Cloud</span><p>Configuration of a secured SharePoint workspace for a major RFP, with conditional access policies and multi-factor authentication.</p></div><span class="doc__done">Completed</span></li><li class="doc__row"><span class="doc__when">Week 3</span><div class="doc__body"><span class="doc__tag doc__tag--fix">Proactive</span><p>RMM alert on application server disk saturation detected at 6:30 a.m. Cleanup and optimization completed before offices opened.</p></div><span class="doc__done">Completed</span></li><li class="doc__row"><span class="doc__when">Week 4</span><div class="doc__body"><span class="doc__tag doc__tag--system">Governance</span><p>Deployment of monthly critical patches across 100% of the fleet and quarterly active-account review under Quebec Law 25 requirements.</p></div><span class="doc__done">Completed</span></li></ol><figcaption class="doc__source">Illustrative example of the monthly report. Your actual reports detail every ticket, SLA adherence, and fleet health trends.</figcaption></figure></div></section>`;

const bandsHeadContent = `<div class="bands__head"><span class="label">Timelines You Can Count On</span><h2 class="bands__heading" data-no-roll">Every request carries a committed response timeline</h2><p class="bands__sub">Your teams can only stay productive when support timelines are clear and respected. Here are our Service Level Agreements (SLAs) for requests submitted through Stigma Assist, 24/7 across Quebec and Canada.</p></div>`;

const bandsRestContent = `<div class="bands__track" aria-hidden="true"><span class="bands__dot"></span><span class="bands__dot"></span><span class="bands__dot"></span></div><div class="bands__grid"><article class="bands__card"><span class="bands__time">&lt; 15 minutes</span><h3>Blocking incidents, access, passwords, VPN, email, or frozen workstations</h3><p>Any issue stopping an employee from working. Flagged in one click via Stigma Assist and taken over remotely right away to prevent lost productivity.</p></article><article class="bands__card"><span class="bands__time">Same business day</span><h3>New-hire onboarding, workstation prep, license additions</h3><p>Microsoft 365 account creation, SharePoint permissions, Autopilot deployment, or line-of-business app installation. Fast because your standardized profiles are already built.</p></article><article class="bands__card"><span class="bands__time">Scheduled</span><h3>Major migrations, network overhauls, multi-site rollouts</h3><p>Scoped and scheduled separately with your vCIO so major initiatives never slow down your teams&rsquo; day-to-day support.</p></article></div><p class="bands__foot">SMBs and mid-market organizations across Quebec and Canada rely on our 24/7 support desk to maintain uptime above 99.8%.</p>`;

const rotContent = `<section class="section rot"><div class="container"><div class="rot__head"><div><span class="label">The Hidden Cost of Drift</span><h2 class="rot__heading" data-no-roll>Disciplined support prevents an emergency rebuild in year two</h2></div><div class="rot__intro"><p>None of this degradation happens on purpose. Every ad-hoc fix felt urgent in the moment, yet the accumulation of shortcuts gradually undermines your entire environment.</p></div></div><ol class="rot__steps"><li class="rot__step"><div class="rot__px" data-stage="1" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="rot__month">Month 1</span><p>A clean, standardized environment. Microsoft 365 access, workstations, and security policies are uniform.</p></li><li class="rot__step"><div class="rot__px" data-stage="2" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="rot__month">Month 4</span><p>One-off permissions and local accounts are created in a rush. Nobody documents them.</p></li><li class="rot__step"><div class="rot__px" data-stage="3" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="rot__month">Month 8</span><p>Three technicians have configured devices three different ways. Patches silently fail and slowdowns multiply.</p></li><li class="rot__step rot__step--bad"><div class="rot__px" data-stage="4" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="rot__month">Month 12</span><p>A critical incident or a Law 25 compliance audit uncovers major gaps. You have to pay to rebuild everything.</p></li></ol><div class="rot__fix"><span class="rot__fix-label">With Stigma Technologies</span><p>Every request goes through your governance standards instead of bypassing them, and your fleet is continuously maintained. Your infrastructure stays as healthy in year three as on day one.</p></div></div></section>`;

const scopeHeadContent = `<div class="bands__head"><span class="label">Scope &amp; Pricing</span><h2 class="bands__heading" data-no-roll>What our IT Support &amp; Helpdesk plan includes</h2><p class="bands__sub">Your finance team will want to know exactly what the monthly fee covers before signing off. Here is the clear split between what is included every month, what is scoped as a separate project, and how pricing is set.</p></div>`;

const scopeRestContent = `<div class="scope__grid"><article class="scope__col scope__col--main"><h3>Included every month</h3><ul class="scope__checks"><li>Unlimited remote technical support and helpdesk for your employees</li><li>Employee onboarding and offboarding, access management, and Microsoft 365 accounts</li><li>24/7 RMM monitoring, OS patch management, and workstation health</li><li>Ongoing maintenance of Intune policies, Active Directory, and hardware inventory</li><li>Direct access via Stigma Assist (Teams, portal, phone) and regular check-ins</li><li>Monthly executive report detailing tickets, SLAs, and health metrics</li></ul></article><article class="scope__col"><h3>Scoped as a separate engagement</h3><ul class="scope__plain"><li>Major cloud migrations and tenant consolidations</li><li>Physical network infrastructure rollouts or new office build-outs</li><li>Custom development and autonomous AI agent integration</li><li>Initial remediation required prior to onboarding, identified during the audit</li></ul><p class="scope__note">Software licenses (Microsoft 365, SentinelOne, etc.) and hardware are billed based on actual consumption.</p></article></div><div class="fee"><h3 class="fee__heading">How your monthly rate is set</h3><ol class="fee__steps"><li class="fee__step"><span class="fee__num">01</span><h4>Fleet audit</h4><p>We review your environment first so the proposal reflects your actual technical landscape.</p></li><li class="fee__step"><span class="fee__num">02</span><h4>Tier selection</h4><p>Determined by your user count, coverage hours, and compliance requirements.</p><div class="fee__tiers"><span>Essential</span><span>Growth</span><span>Enterprise 24/7</span></div></li><li class="fee__step"><span class="fee__num">03</span><h4>Fixed monthly fee</h4><p>Agreed upfront per user or per device, with no surprises on your monthly budget.</p></li><li class="fee__step"><span class="fee__num">04</span><h4>Full accountability</h4><p>The monthly executive report proves the value delivered, month after month.</p></li></ol></div>`;

const tailContent = `<section class="caseband"><div class="pixelated-scroll-transition" data-pixelated-scroll-transition data-columns="24" data-columns-tablet="18" data-columns-mobile="10" data-rows="8" data-mode="reveal" style="color:var(--bg)" aria-hidden="true"></div><div class="caseband__scene" aria-hidden="true"></div><div class="container caseband__inner"><div class="caseband__content"><span class="label label--on-dark">Case Study</span><span class="caseband__chip" style="color:#fff;font-weight:700;font-size:.82rem;letter-spacing:.04em;text-transform:uppercase;display:inline-flex;align-items:center;gap:8px"><img src="/assets/img/mark-white.svg" alt="" width="20" height="20" loading="lazy">Industrial Group · Quebec</span><h2 class="caseband__heading">Resolution time cut by 77% during a major IT merger and acquisition.</h2><p class="caseband__text">We supported this organization through a major acquisition and Microsoft 365 tenant consolidation: 24/7 user support, Intune standardization, and unified monthly reporting. Resolution time dropped by 77% and 58% of recurring incidents were eliminated at the root.</p><a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/case-studies"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">View the case study</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a></div><div class="caseband__media"><img src="/assets/img/covers/b2b-demo-form-optimization.jpg" alt="Stigma Assist 24/7 support and proactive maintenance" width="1600" height="1067" loading="lazy" decoding="async"></div></div></section><section class="ctaband"><div class="ctaband__scene" aria-hidden="true"></div><div class="container ctaband__inner"><div class="ctaband__text"><span class="label label--on-dark">Start with an IT Diagnostic</span><h2 class="ctaband__heading">We assess your fleet before any mutual commitment</h2><p class="ctaband__body">A strategic discussion about your IT fleet, daily friction points, and current support structure. You will immediately see how Stigma Assist can take the load off your teams starting in month one.</p></div><div class="ctaband__side"><ul class="ctaband__points"><li>How we audit an existing environment and ensure a zero-downtime handover</li><li>Which requests are handled in under 15 minutes, which are scheduled, and how our SLAs work</li><li>A full monthly executive report starting from your very first month of service</li></ul><div class="ctaband__actions"><a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/contact"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Contact Us</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a><a class="ctaband__quiet" href="/en/services/managed-it">Explore our full Managed IT services</a></div></div></div></section><section class="section faq"><div class="container"><div class="faq__head"><span class="label">Frequently Asked Questions</span><h2 class="faq__heading">Frequently asked<br>questions</h2></div><div class="faq__list" data-faq><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0"><span class="faq__q-text">What is typically included in a Stigma Technologies IT Support &amp; Helpdesk plan?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0"><div class="faq__panel-inner"><p>Our IT support plan is a fixed-fee monthly agreement that provides continuous technical assistance for your users and ongoing workstation maintenance. It is offered in three tiers: Essential (unlimited remote helpdesk during business hours, RMM monitoring, automated patching, and monthly reporting), Growth (adds full HR onboarding/offboarding on Microsoft 365 and Intune, accelerated SLAs, and bi-monthly review meetings), and Enterprise 24/7 (24/7 critical response in under 15 minutes, vCIO advisory, Law 25 compliance, and advanced cybersecurity).</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1"><span class="faq__q-text">How much does an IT technical support and helpdesk service cost?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1"><div class="faq__panel-inner"><p>Pricing depends on the size and complexity of your IT fleet. Four factors determine the monthly rate: the number of users and devices covered, required coverage hours (business hours or 24/7), desired automation and security level (EDR, identity management, backups), and employee turnover volume. We provide a fixed monthly per-user rate following an initial audit of your environment.</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2"><span class="faq__q-text">What is your response time for urgent requests?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2"><div class="faq__panel-inner"><p>With Stigma Assist and our certified engineers based in Montreal, critical and blocking requests are picked up in under 15 minutes. Your employees can open a ticket directly from Microsoft Teams, by phone, or by email, and a technician who already knows your infrastructure connects remotely right away.</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-3" id="faq-btn-3"><span class="faq__q-text">What is covered day to day for our employees?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-3" role="region" aria-labelledby="faq-btn-3"><div class="faq__panel-inner"><p>Everything your teams need to work without friction: Windows and macOS troubleshooting, Microsoft 365 configuration (Outlook, Teams, SharePoint, OneDrive), VPN and Wi-Fi troubleshooting, printer and peripheral management, new-hire workstation preparation, and ongoing security updates.</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-4" id="faq-btn-4"><span class="faq__q-text">How quickly are routine requests and employee onboardings handled?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-4" role="region" aria-labelledby="faq-btn-4"><div class="faq__panel-inner"><p>Everyday troubleshooting and access changes are resolved the same business day. Workstation setups and new-hire onboardings are ready before day one thanks to our automated Intune and Autopilot profiles. Larger infrastructure projects are clearly scheduled upfront.</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-5" id="faq-btn-5"><span class="faq__q-text">Can you take over an IT environment set up by another provider?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-5" role="region" aria-labelledby="faq-btn-5"><div class="faq__panel-inner"><p>Yes, always starting with an onboarding audit. We inspect your Microsoft 365 tenant, workstations, backups, and security policies before taking over. If initial remediation is needed to stabilize your environment, we present it transparently before you sign.</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-6" id="faq-btn-6"><span class="faq__q-text">How does this differ from an internal IT team?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-6" role="region" aria-labelledby="faq-btn-6"><div class="faq__panel-inner"><p>We can operate as your full IT department or in co-managed IT mode alongside your internal lead. Either way, you get uninterrupted 24/7 coverage through vacations and sick leave, enterprise-grade telemetry and automation tools, and a bench of engineers specialized in cloud, networking, and cybersecurity.</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-7" id="faq-btn-7"><span class="faq__q-text">What happens if we need a major project outside the monthly plan?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-7" role="region" aria-labelledby="faq-btn-7"><div class="faq__panel-inner"><p>Any major initiative—such as migrating servers to Azure, wiring a new headquarters, or deploying AI agents—is scoped under a dedicated proposal delivered by our special projects team. That way, your helpdesk team remains 100% focused on day-to-day user support with zero slowdown.</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-8" id="faq-btn-8"><span class="faq__q-text">How is service performance measured month over month?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-8" role="region" aria-labelledby="faq-btn-8"><div class="faq__panel-inner"><p>Every month, we deliver an executive report detailing ticket volume resolved, average response time, employee satisfaction scores, and workstation compliance status. You have objective data to evaluate our performance and substantiate your IT budget with leadership.</p></div></div></div></div></div></section></main>
`;

export default function ItSupport247EnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <HeaderEn activePath="/en/services/it-support-24-7" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: beforeBuildContent }}
      />
      <section className="section build">
        <div className="container">
          <div className="build__head">
            <div>
              <span className="label">Automation &amp; Standardization</span>
              <h2 className="bands__heading" data-no-roll>Every workstation and access deployed to your standards</h2>
            </div>
            <p className="bands__sub">With our standardized Microsoft Intune, Autopilot, and Stigma Assist profiles, onboarding an employee or deploying a device executes from pre-validated policies, compliant with your security requirements from the first sign-in.</p>
          </div>
          <div className="build__stage">
            <StigmaAssistConsole lang="en" />
          </div>
        </div>
      </section>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: shapeContent }} />
      <section className="section bands">
        <div className="container">
          <div className="zhead">
            <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: bandsHeadContent }} />
            <div className="zhead__viz">
              <StigmaAssistSlaCard lang="en" />
            </div>
          </div>
          <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: bandsRestContent }} />
        </div>
      </section>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: rotContent }} />
      <section className="section scope">
        <div className="container">
          <div className="zhead">
            <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: scopeHeadContent }} />
            <div className="zhead__viz">
              <StigmaAssistScopeCard lang="en" />
            </div>
          </div>
          <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: scopeRestContent }} />
        </div>
      </section>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: tailContent }} />
      <FooterEn />
    </>
  );
}
