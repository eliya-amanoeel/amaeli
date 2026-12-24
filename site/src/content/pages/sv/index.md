---
key: home
template: home
title: Eliya Amanoeel — Senior fullstack-utvecklare inom .NET
description: Senior .NET-utvecklare baserad i Stockholm med 13+ år på Microsoft-stacken — interna plattformar, migrationslösningar och styrningsverktyg, och på senare tid Blazor-applikationer i .NET 10 byggda AI-först med Claude.

# What is the same in both languages is in details.yaml: names, links, tags, email and phone. The ids below are from
# there.
hero:
  subtitle: Senior fullstack-utvecklare inom .NET — Stockholm
  texts:
    - Jag har arbetat professionellt med mjukvaruutveckling sedan 2013. För mig är det viktigt med system som håller över tid, lösningar som är ärliga med sin komplexitet, och att bibehålla en genuin nyfikenhet på vad nya verktyg kan möjliggöra.
    - 'Drygt 13 års .NET-utveckling på Microsofts plattform: interna plattformar, migrationslösningar och styrningsverktyg (governance), och på senare tid Blazor-applikationer i .NET 10 byggda AI-först med Claude. Jag arbetar tvärfunktionellt genom hela leveranskedjan, från arkitektur till release.'
  scroll: scrolla

source: Källkod # before a link to source code, under work and projects

work:
  label: UTVALDA PROJEKT
  entries:
    forsvarsmakten-inventeringsportalen:
      period: 2026 – nu
      role: Ledande .NET-utvecklare
      text: Ledande utvecklare för Inventeringsportalen, en Blazor Server-applikation i .NET 10 som chefer inom hela Försvarsmakten använder för att hålla sina personaluppgifter i linje med Active Directory. Byggd AI-först inom organisationens regler för AI-användning, med Claude som parprogrammerare. Jag designade lösningen enligt Clean Architecture kring en domänmodell som själv upprätthåller inventeringsreglerna, byggde single sign-on med rollbaserad åtkomst, och levererade administrationsverktyg för dataimport, referensdata och kontrollerade inventeringsperioder. Driftsätts via Azure DevOps-pipelines, täcks av xUnit- och Playwright-tester (end-to-end) och verifierades i sin helhet mot fiktiv data inför driftstart.
    akerogarden:
      period: 2025 – nu
      role: Ensam .NET-utvecklare & arkitekt
      text: 'Designade och byggde, och driver nu, boknings- och administrationssystemet för Åkerögården, en gård utanför Norrtälje, i drift med riktiga gäster sedan september 2026. En Blazor-lösning i .NET 10 med en statiskt renderad publik webbplats och bokningsflöde, och en adminpanel i Interactive Server som täcker hela bokningens livscykel: en tillståndsmaskin som upprätthålls i domänen, hantering av handpenning, schemalagda nattliga jobb, GDPR-styrd gallring och spårbarhet (audit trail). Byggd AI-först med Claude Code som parprogrammerare. Jag skrev kravspecifikationen och höll den i projektets delade kontext tillsammans med arkitekturreglerna och en granskningschecklista inför merge, så att varje ändring planerades innan någon kod skrevs och kontrollerades mot checklistan före merge. Körs på Azure-infrastruktur helt definierad i Bicep och driftsätts via Azure DevOps-pipelines. Täcks av enhetstester i xUnit, integrationstester mot riktiga PostgreSQL- och Redis-containrar samt Playwright-tester (end-to-end) med tillgänglighetskontroller.'
    forsvarsmakten-fullstack:
      period: '2024'
      role: Fullstack-utvecklare inom .NET
      text: 'Utvecklade funktioner i hela stacken för Mitt Försvarsmakten — en omfattande intern HR-applikation som används inom hela Försvarsmakten, byggd med Angular och ASP.NET MVC. Arbetade i ett Scrum-team med helhetsansvar: från att fånga upp krav och skriva kod, till driftsättning i produktion. Införde end-to-end-testtäckning för applikationen med Playwright.'
    trafikverket:
      period: 2016 – 2019
      role: .NET-utvecklare & migrationsarkitekt
      text: 'Designade och byggde en skräddarsydd migrationsplattform från grunden i C# och .NET för att flytta Trafikverkets SharePoint-miljöer från 2010 till 2016: två WinForms-skrivbordsapplikationer för export och import, sammankopplade via ett XML-transformeringslager och byggda på SharePoints klientobjektmodell (CSOM). Tillsammans hanterade de allt innehåll, all struktur och metadata i över 2 000 webbplatssamlingar (site collections) i flera komplexa miljöer.'
    receptkontroll:
      period: 2013 – 2019
      role: .NET- & SharePoint-utvecklare
      text: Ledande utvecklare för ReceptKontroll — en plattform byggd för Inspektionen för vård och omsorg (IVO) för att övervaka narkotikaförskrivningar och upptäcka potentiell överförskrivning. Utvecklade ny funktionalitet i C# på SharePoint Server 2007, byggde och underhöll BizTalk-integrationslagret mot E-hälsomyndigheten, samt ansvarade för hela releasecykeln under sex år.

howIWork:
  label: METOD
  points:
    - title: Begränsningar före kod
      text: Med över 13 år i branschen har jag lärt mig att de flesta tekniska problem egentligen är organisatoriska problem i förklädnad. Innan jag skriver en enda rad kod lägger jag tid på att förstå de begränsningar — i form av legacy-system, governance-krav och intressenters förväntningar — som avgör om lösningen faktiskt kommer att hålla i produktion. På Försvarsmakten, där jag har varit engagerad sedan 2019, har det inneburit att både ansvara för aktiv funktionsutveckling och en fullständig plattformsmigration, samtidigt som den löpande driften säkrats.
    - title: AI som vardagsverktyg
      text: 'Jag använder AI — Claude, GitHub Copilot och OpenAI:s modeller — som vardagsverktyg, inte som en gimmick, i både kunduppdrag och egna projekt. Mitt arbetssätt utgår från planering: lösningen arbetas fram och granskas innan någon kod skrivs, och arkitekturregler, designbeslut och dokumentation ligger i delad kontext så att varje ändring följer projektets konventioner. Det gör att jag kan röra mig snabbare, arbeta inom domäner jag inte hade tagit mig an på egen hand, och lägga mer tid på de beslut som faktiskt kräver erfarenhet — medan omdömet och ansvaret för det som levereras ligger kvar hos mig.'
    - title: Helhetsansvar i leveransen
      text: Jag fungerar lika bra som ensam teknisk expert i rummet som i rollen som senior utvecklare i ett större team. Jag är bekväm med att agera brygga mellan verksamheten och det tekniska genomförandet, leda Scrum-ceremonier samt ta ett helhetsansvar hela vägen från krav till release.

experience:
  label: ERFARENHET
  entries:
    forsvarsmakten:
      period: 2019 – nu
      role: SharePoint-utvecklare
      text: Utvecklade ny funktionalitet på en omfattande SharePoint-plattform och ledde den tekniska migrationen från SharePoint 2016 till SharePoint Subscription Edition helt utan driftavbrott.
    stockholms-stad:
      period: 2015 – 2018
      role: .NET-utvecklare
      text: Byggde och underhöll skräddarsydda .NET-lösningar för kommunala digitala tjänster inom Stockholms stad.
    skatteverket:
      period: apr – nov 2016
      role: PowerShell-utvecklare
      text: Automatiserade operativa arbetsflöden via PowerShell åt Skatteverket.
    valmyndigheten:
      period: maj – jun 2016
      role: Kravanalytiker
      text: Fångade upp och strukturerade tekniska krav åt Valmyndigheten.
    ccp:
      period: 2015 – 2016
      role: SharePoint Online-utvecklare
      text: Utvecklade SharePoint Online-funktioner för CGI:s interna, globala samarbetsplattform.
    ivo:
      period: 2013 – 2019
      role: .NET- & SharePoint-utvecklare
      text: Levererade och underhöll .NET- och SharePoint-lösningar för Inspektionen för vård och omsorg (IVO).
    alecta:
      period: 2013 – 2014
      role: SharePoint-konsult & support på plats
      text: SharePoint-konsultation och support på plats hos en av Sveriges största tjänstepensionsförvaltare.
    cybercom:
      period: 2012 – 2013
      role: Trainee SharePoint-utvecklare
      text: Sex månaders praktik (LIA) inom min utbildning vid Nackademin — byggde SharePoint-lösningar och lade grunden för .NET-utveckling.

projects:
  label: EGNA PROJEKT
  entries:
    marnarsay:
      status: LIVE
      ownership: Fullt ägarskap — krav · UI/UX · utveckling · drift · underhåll
      text: En komplett webbapplikation för en lokal kör för att skapa, lagra och redigera psalmer, samt sammanställa tryckta program till gudstjänster. Byggd helt på egen hand i Blazor med en skräddarsydd datamodell för psalmstruktur och programsammansättning. Används aktivt idag.
    voltio:
      status: LIVE
      ownership: Fullt ägarskap — krav · UI/UX · utveckling · drift · underhåll
      text: Marknadswebbplats för ett startupbolag grundat av två elektriker. Designad och byggd från ax till limpa — från layout och innehåll till driftsättning.
    homerack:
      status: HOBBY
      ownership: Hobbyprojekt — för att lära mig Proxmox · nätverk · self-hosting
      text: Jag har lärt mig hur ett hemmalabb fungerar genom att bygga ett eget. Jag har satt upp ett Proxmox-kluster med tre noder i ett 3D-printat 10-tumsrack och flyttat mina webbplatser dit från Windows Server och IIS, även den här. På vägen har jag lärt mig Linux, Docker och nätverkskonfiguration, och satt upp en Raspberry Pi bredvid klustret för DNS-filtrering med Pi-hole, VPN med WireGuard, reverse proxy och övervakning. Varje beslut och varje runbook dokumenteras löpande. Byggt tillsammans med Claude Code.

education:
  label: UTBILDNING
  period: aug 2011 – jan 2013
  programme: SharePoint-utveckling
  certificates: CERTIFIERINGAR

employment:
  label: ANSTÄLLNINGAR
  periods: { cag: jun 2019 – nu, cgi: aug 2013 – jun 2019 }

languages:
  label: SPRÅK
  entries:
    - { name: Svenska, level: Flytande }
    - { name: Engelska, level: Flytande }

skills:
  label: KOMPETENSER
  groups:
    ai: AI & moderna verktyg
    platforms: Plattformar
    languages: Språk
    tools: Verktyg & DevOps
    practices: Metoder

about:
  label: PERSONEN BAKOM KODEN
  texts:
    - Jag sjunger. Sedan 2008 har jag varit med i en lokal kör i Södertälje — solist ända från början, och körledare sedan 2021. Det är också för den kören jag byggde kor.marnarsay.se — programverktyget längre upp kom ur ett problem jag satt med själv.
    - Resten av tiden går åt till teknik i mer handfast form. Jag 3D-printar och designar en hel del av modellerna själv, bland annat racket som mitt hemmalabb står i, och gillar DIY-projekt som blandar 3D-printade delar, kretskort och assemblerprogrammering. Och så finns det alltid något hemma som ska fixas eller lagas — jag har svårt att låta bli.

contact:
  label: KONTAKT
  title: Senior fullstack-utvecklare inom .NET
  email: E-post
  phone: Telefon
---
