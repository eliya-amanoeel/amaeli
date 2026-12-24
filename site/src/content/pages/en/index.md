---
key: home
template: home
title: Eliya Amanoeel — Senior Full-Stack .NET Developer
description: Senior .NET developer based in Stockholm with 13+ years on the Microsoft stack — internal platforms, migration solutions and governance tools, and most recently .NET 10 Blazor applications built AI-first with Claude.

# What is the same in both languages is in details.yaml: names, links, tags, email and phone. The ids below are from
# there.
hero:
  subtitle: Senior Full-Stack .NET Developer — Stockholm
  texts:
    - I've been writing software professionally since 2013. I care about systems that hold up, solutions that are honest about their complexity, and staying genuinely curious about what new tooling makes possible.
    - '13+ years of .NET development on the Microsoft stack: internal platforms, migration solutions and governance tools, and most recently .NET 10 Blazor applications built AI-first with Claude. I work across the full delivery chain, from architecture to release.'
  scroll: scroll

source: Source # before a link to source code, under work and projects

work:
  label: SELECTED WORK
  entries:
    forsvarsmakten-inventeringsportalen:
      period: 2026 – present
      role: Lead .NET Developer
      text: Lead developer on Inventeringsportalen, a .NET 10 Blazor Server application that managers across the Swedish Armed Forces use to keep their staff records in line with Active Directory. Built AI-first within the organisation's rules for AI use, with Claude as a pair programmer. I designed the solution in Clean Architecture around a domain model that enforces the inventory rules itself, built single sign-on with role-based access, and delivered admin tooling for data imports, reference data and controlled inventory periods. Deployed through Azure DevOps pipelines, covered by xUnit and Playwright end-to-end tests, and verified end to end against fictional data ahead of go-live.
    akerogarden:
      period: 2025 – present
      role: Sole .NET Developer & Architect
      text: "Designed and built, and now operate, the booking and administration system for Åkerögården, a rural retreat in Norrtälje, live with real guests since September 2026. A .NET 10 Blazor solution with a static-rendered public site and booking funnel, and an Interactive Server admin panel covering the full booking lifecycle: a state machine enforced in the domain, deposit handling, nightly scheduled jobs, GDPR-driven retention and an audit trail. Built AI-first with Claude Code as a pair programmer. I wrote the requirements specification, and kept it in the project's shared context together with the architecture rules and a pre-merge review checklist, so every change was planned before any code was written and checked against that checklist before merge. Runs on Azure infrastructure defined entirely in Bicep and deployed through Azure DevOps pipelines. Covered by xUnit unit tests, integration tests against real PostgreSQL and Redis containers, and Playwright end-to-end tests with accessibility checks."
    forsvarsmakten-fullstack:
      period: '2024'
      role: Full-Stack .NET Developer
      text: 'Developed features across the full stack of Mitt Försvarsmakten — a large internal HR application used across the Swedish Armed Forces, built with Angular and ASP.NET MVC. Worked in a Scrum team with end-to-end responsibility: picking up requirements, writing code and shipping to production. Introduced end-to-end test coverage for the application using Playwright.'
    trafikverket:
      period: 2016 – 2019
      role: .NET Developer & Migration Architect
      text: "Designed and built a custom migration platform from scratch in C# and .NET to move Trafikverket's SharePoint environments from 2010 to 2016: two WinForms desktop applications for export and import, connected by an XML transformation layer and built on the SharePoint client object model (CSOM). Together they handled all content, structure and metadata across more than 2,000 site collections in multiple complex environments."
    receptkontroll:
      period: 2013 – 2019
      role: .NET & SharePoint Developer
      text: Lead developer on ReceptKontroll — a platform built for the Swedish Health and Social Care Inspectorate (IVO) to monitor narcotic prescriptions and detect potential over-prescribing. Developed new features in C# on SharePoint Server 2007, built and maintained the BizTalk integration layer connecting to the Swedish eHealth Agency, and owned the full release cycle over six years.

howIWork:
  label: APPROACH
  points:
    - title: Constraints before code
      text: With over 13 years in the field, I've learned that most technical problems are organisational ones in disguise. Before writing any code, I spend time understanding the constraints — legacy systems, governance requirements, stakeholder expectations — that will determine whether the solution actually holds up in production. At Försvarsmakten, where I've been engaged since 2019, that meant owning both active feature development and a full platform migration while keeping live services running.
    - title: AI as everyday tooling
      text: "I use AI — Claude, GitHub Copilot and OpenAI's models — as everyday tools, not novelties, in client work and my own projects alike. My workflow is plan-first: the approach is worked out and reviewed before any code is written, and architecture rules, design decisions and documentation are kept in shared context so every change follows the project's conventions. It lets me move faster, work across domains I wouldn't have touched alone, and spend more time on the decisions that actually require experience — while the judgment and the responsibility for what ships stay with me."
    - title: Full-spectrum delivery
      text: I work well both as the sole technical person in the room and as a senior contributor in a larger team. I'm comfortable translating between business stakeholders and implementation, running Scrum ceremonies, and taking end-to-end ownership from requirements to release.

experience:
  label: EXPERIENCE
  entries:
    forsvarsmakten:
      period: 2019 – present
      role: SharePoint Developer
      text: Developed new functionality on a large SharePoint platform and led the technical migration from SharePoint 2016 to SharePoint Subscription Edition without disrupting live services.
    stockholms-stad:
      period: 2015 – 2018
      role: .NET Developer
      text: Built and maintained custom .NET solutions for municipal digital services across the City of Stockholm.
    skatteverket:
      period: Apr – Nov 2016
      role: PowerShell Developer
      text: Automated operational workflows via PowerShell for Sweden's national tax authority.
    valmyndigheten:
      period: May – Jun 2016
      role: Requirements Analyst
      text: Gathered and structured technical requirements for the Swedish Election Authority.
    ccp:
      period: 2015 – 2016
      role: SharePoint Online Developer
      text: Developed SharePoint Online features for CGI's internal global collaboration platform.
    ivo:
      period: 2013 – 2019
      role: .NET & SharePoint Developer
      text: Delivered and maintained .NET and SharePoint solutions for the Swedish Health and Social Care Inspectorate (IVO).
    alecta:
      period: 2013 – 2014
      role: SharePoint Consultant & On-site Support
      text: On-site SharePoint support and consultation for one of Sweden's largest occupational pension providers.
    cybercom:
      period: 2012 – 2013
      role: Trainee SharePoint Developer
      text: Six-month traineeship as part of my studies at Nackademin; built SharePoint solutions and grew core .NET development skills.

projects:
  label: PERSONAL PROJECTS
  entries:
    marnarsay:
      status: LIVE
      ownership: Full ownership — requirements · UI/UX · development · hosting · maintenance
      text: A complete web application for a local choir to create, store and edit hymns, and assemble printed programmes for services. Built solo in Blazor with a custom data model for hymn structure and programme composition. Actively used.
    voltio:
      status: LIVE
      ownership: Full ownership — requirements · UI/UX · development · hosting · maintenance
      text: Marketing website for a startup founded by two electricians. Designed and built end-to-end — from layout and content to deployment.
    homerack:
      status: HOBBY
      ownership: Hobby project — learning Proxmox · networking · self-hosting
      text: I learned how a home lab works by building one. I set up a three-node Proxmox cluster in a 3D-printed 10" rack and moved my websites to it from Windows Server and IIS, this site included. Along the way I learned Linux, Docker and network configuration, and set up a Raspberry Pi beside the cluster for DNS filtering with Pi-hole, VPN with WireGuard, reverse proxying and monitoring. Every decision and runbook is written down as I go. Built together with Claude Code.

education:
  label: EDUCATION
  period: Aug 2011 – Jan 2013
  programme: SharePoint Development
  certificates: CERTIFICATIONS

employment:
  label: EMPLOYMENT
  periods: { cag: Jun 2019 – present, cgi: Aug 2013 – Jun 2019 }

languages:
  label: LANGUAGES
  entries:
    - { name: Swedish, level: Fluent }
    - { name: English, level: Fluent }

skills:
  label: SKILLS
  groups:
    ai: AI & Modern Tooling
    platforms: Platforms
    languages: Languages
    tools: Tools & DevOps
    practices: Practices

about:
  label: THE PERSON BEHIND THE CODE
  texts:
    - I sing. I've been part of a local choir in Södertälje since 2008 — a soloist from the very start, and its choir leader since 2021. It's also the choir I built kor.marnarsay.se for — the programme tool further up came out of a problem I had myself.
    - The rest of my time goes to technology in a more hands-on form. I 3D-print and design a fair share of the models myself, the rack my home lab runs in among them, and I enjoy DIY projects that mix printed parts, circuit boards and assembly programming. And there's always something at home that needs fixing — I find it hard to leave things alone.

contact:
  label: CONTACT
  title: Senior Full-Stack .NET Developer
  email: Email
  phone: Phone
---
