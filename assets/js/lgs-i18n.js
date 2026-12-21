(function () {
    'use strict';

    var STORAGE_KEY = 'lgs_lang';
    var LEGACY_KEY = 'preferredLanguage';
    var DEFAULT_LANG = 'en';

    var LANG_OPTIONS = [
        { code: 'en', flag: '\uD83C\uDDEC\uD83C\uDDE7', name: 'English', label: 'EN' },
        { code: 'vi', flag: '\uD83C\uDDFB\uD83C\uDDF3', name: 'Ti\u1EBFng Vi\u1EC7t', label: 'VI' },
        { code: 'fr', flag: '\uD83C\uDDEB\uD83C\uDDF7', name: 'Fran\u00E7ais', label: 'FR' },
        { code: 'it', flag: '\uD83C\uDDEE\uD83C\uDDF9', name: 'Italiano', label: 'IT' },
        { code: 'de', flag: '\uD83C\uDDE9\uD83C\uDDEA', name: 'Deutsch', label: 'DE' },
        { code: 'es', flag: '\uD83C\uDDEA\uD83C\uDDF8', name: 'Espa\u00F1ol (Espa\u00F1a)', label: 'ES' },
        { code: 'pl', flag: '\uD83C\uDDF5\uD83C\uDDF1', name: 'Polski', label: 'PL' },
        { code: 'pt-BR', flag: '\uD83C\uDDE7\uD83C\uDDF7', name: 'Portugu\u00EAs (Brasil)', label: 'PT-BR' },
        { code: 'pt-PT', flag: '\uD83C\uDDF5\uD83C\uDDF9', name: 'Portugu\u00EAs (Portugal)', label: 'PT-PT' },
        { code: 'ko', flag: '\uD83C\uDDF0\uD83C\uDDF7', name: '\uD55C\uAD6D\uC5B4', label: 'KO' },
        { code: 'ru', flag: '\uD83C\uDDF7\uD83C\uDDFA', name: '\u0420\u0443\u0441\u0441\u043A\u0438\u0439', label: 'RU' },
        { code: 'ja', flag: '\uD83C\uDDEF\uD83C\uDDF5', name: '\u65E5\u672C\u8A9E', label: 'JA' },
        { code: 'tr', flag: '\uD83C\uDDF9\uD83C\uDDF7', name: 'T\u00FCrk\u00E7e', label: 'TR' },
        { code: 'zh-CN', flag: '\uD83C\uDDE8\uD83C\uDDF3', name: '\u7B80\u4F53\u4E2D\u6587', label: 'ZH-CN' },
        { code: 'zh-TW', flag: '\uD83C\uDDF9\uD83C\uDDFC', name: '\u7E41\u9AD4\u4E2D\u6587', label: 'ZH-TW' }
    ];

    var TRANSLATIONS = {
        en: {
            'banner.home': 'GilongWorld \u2014 Our homegrown Sci-Fi Action RPG is coming to Steam. Wishlist it now!',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 Our homegrown Sci-Fi Action RPG is coming to Steam. Wishlist it now!',
            'banner.dismiss_aria': 'Dismiss announcement',
            'nav.home': 'Home',
            'nav.about': 'About me',
            'nav.blog': 'Blog',
            'nav.contact': 'Contact',
            'nav.developers': 'Developers',
            'nav.api_docs': 'API Docs',
            'nav.toggle_aria': 'Toggle navigation',
            'footer.cv': 'CV',

            'home.meta.title': 'Long Gil Studio | AAA Indie Game Developer - GilongWorld',
            'home.meta.desc': "Long Gil Studio is an independent game development studio from Vietnam founded with the ambition to blend AAA quality with indie creativity \u2014 pioneering the 'AAA Indie Game' (Triple-I) movement. Currently developing GilongWorld, a homegrown AAA title.",
            'home.h1': 'Long Gil Studio \u2014 AAA Indie Game Developer from Vietnam',
            'home.hero.welcome': "Welcome to Long Gil Studio! Founded with the ambition to blend AAA quality with indie creativity \u2014 'AAA Indie Game.'",
            'home.showcase.subtitle': 'Sci-Fi Action RPG \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball is a video game where players control a flying ball, collide, and avoid obstacles to score points.',
            'home.projects.khht.title': 'Schedule - Course Registration',
            'home.projects.khht.desc': 'An application designed to assist students in creating schedules for course registration.',
            'home.projects.cute.desc': "A 'cute' hide-and-seek game featuring the main character Query-chan",
            'home.progress.heading': 'GilongWorld Progress Log',
            'home.progress.release': 'Release date',
            'home.progress.status': 'Coming to Steam \u00B7 Wishlist open',
            'home.progress.intro': 'What we built each week, straight from the devlog. Updated every Monday.',
            'home.progress.week': 'Week',
            'home.progress.more': 'Read the full devlog \u2192',
            'home.progress.empty': 'The first weekly entries will appear here soon. Meanwhile, follow the devlog.',
            'home.faq.heading': 'Frequently Asked Questions (FAQ)',
            'home.faq.q1': 'What is Long Gil Studio?',
            'home.faq.a1': 'Long Gil Studio is an independent game development studio in Vietnam founded by Huynh Long Gil, with the ambition of blending AAA quality into the creativity of Indie games.',
            'home.faq.q2': 'What kind of game is GilongWorld?',
            'home.faq.a2': 'GilongWorld is an immersive Sci-Fi Action RPG. Players will master the art of alchemy and potion crafting, tame mysterious creatures, and build formidable bases to survive a perilous world.',
            'home.faq.q3': 'What does "AAA" stand for in AAA Indie Game?',
            'home.faq.a3': 'In a humorous way, AAA stands for:<br>- <b>A</b>lone (Solo developer)<br>- <b>A</b> Lot of bugs<br>- <b>A</b>ll-in',

            'cv.meta.title': 'About Huynh Long Gil | Founder of Long Gil Studio - AAA Indie Game Developer',
            'cv.meta.desc': 'Meet Huynh Long Gil (Gil Huynh Long), founder of Long Gil Studio. Computer science and game developer pursuing the dream of AAA Indie Games with GilongWorld project.',
            'cv.h1': 'Huynh Long Gil \u2014 Founder of Long Gil Studio',
            'cv.hero.intro': "Hello! I'm <strong>Huynh Long Gil</strong>, also known as <strong>Gil Huynh Long</strong>. I'm a computer science and game developer from Vietnam.",
            'cv.skills.heading': 'Skills',
            'cv.info.heading': 'Information',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F WORK EXPERIENCE',
            'cv.work.period': '\uD83D\uDCC5 05/2022 \u2013 Present',
            'cv.work.desc': 'Proactively learning and improving programming skills through researching and developing small game projects. Experienced in using Asset Store, working with Unity Editor and basic gameplay systems.',
            'cv.edu.heading': '\uD83C\uDF93 EDUCATION',
            'cv.edu.school': 'Can Tho University',
            'cv.edu.major': 'Computer Science',
            'cv.edu.desc': 'Equipped with fundamental knowledge in programming, artificial intelligence (AI), algorithms, databases, etc. Also trained in problem-solving skills, logical thinking, and teamwork.',
            'cv.hobbies.heading': '\uD83C\uDFAE HOBBIES',
            'cv.hobbies.desc': 'Love playing games, especially RPG and AAA genres. Also passionate about football and interested in understanding how games are created from concept to final product.',

            'contact.meta.title': 'Contact Long Gil Studio | Hire Huynh Long Gil - AAA Indie Game Developer',
            'contact.meta.desc': 'Contact Long Gil Studio for game development collaborations, business inquiries, or feedback about GilongWorld and our AAA Indie Game projects.',
            'contact.h1': 'Contact Long Gil Studio',
            'contact.heading': 'Contact',
            'contact.subject.label': 'Subject',
            'contact.subject.personal': 'Personal',
            'contact.subject.public': 'Public',
            'contact.subject.work': 'Work',
            'contact.subject.game': 'Gilong Game',
            'contact.subject.feedback': 'Feedback',
            'contact.subject.other': 'Other',
            'contact.email.label': 'Email',
            'contact.message.label': 'Message',
            'contact.time.label': 'Time',
            'contact.submit': 'Send',
            'contact.direct_email': 'Or contact us directly via Email:',
            'contact.alert_mailto': 'Email is being opened in your default mail app!',

            'links.meta.title': 'Links \u2014 Long Gil Studio',
            'links.meta.desc': 'All official links for Long Gil Studio \u2014 Steam, Discord, YouTube, social media, and more. Follow our indie game development journey.',
            'links.tagline': 'AAA (Alone, A lot of bugs, All-in) Indie Game Developer \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': 'Add to Wishlist now',
            'links.sec.games': '\uD83C\uDFAE Game & Store',
            'links.steam_dev': 'Steam Developer Page',
            'links.sec.web': '\uD83C\uDF10 Website & Blog',
            'links.official_site': 'Official website',
            'links.game_page': 'GilongWorld game page',
            'links.devlog_sub': 'Game development journal',
            'links.sec.social': '\uD83D\uDCFA Video & Social',
            'links.discord_sub': 'Join the community',
            'links.sec.pro': '\uD83D\uDCBC Professional',
            'links.sec.support': '\u2615 Support Us',
            'links.kofi_sub': 'Buy us a coffee',
            'links.patreon_sub': 'Become a supporter',
            'links.back_home': 'Back to homepage',

            'err404.meta.title': '404 - Page Not Found | Long Gil Studio',
            'err404.heading': 'Page Not Found',
            'err404.desc': 'Oops! The page you are looking for does not exist or has been moved to another path.',
            'err404.back_home': 'Back to Home',
            'err404.explore_gw': 'Explore GilongWorld',

            'dev.meta.title': 'Developer Portal & API Documentation | Long Gil Studio',
            'dev.h1': 'Long Gil Studio Developer Portal & Agent Hub',
            'dev.intro': 'Welcome to the official Developer Portal for <strong>Long Gil Studio</strong>. Integrate AI agents, scripts, and developer tools with our REST API v1, OpenAPI 3.1 specification, interactive sandbox environment, and official CLI tool.',
            'dev.callout.tag': '\u2605 Flagship Title \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 Homegrown Sci-Fi Action RPG',
            'dev.callout.desc': 'Built by Long Gil Studio in Vietnam. Support our Triple-I indie journey on Windows PC (Steam) or query live metadata via <code>GET /v1/projects.json</code>.',
            'dev.s1.title': '1. Quickstart Guide',
            'dev.s2.title': '2. Authentication & API Keys',
            'dev.s3.title': '3. Sandbox Environment & Live API Explorer',
            'dev.s3.run_btn': 'Run Sandbox Request',
            'dev.s4.title': '4. Official CLI Tool (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. API Endpoints, Rate Limits & Versioning',

            'docs.meta.title': 'API Documentation & Agent Reference | Long Gil Studio',
            'docs.h1': 'Long Gil Studio REST API v1 Documentation',
            'docs.intro': 'Complete reference for the Long Gil Studio REST API v1 (<code>https://longgilstudio.com/v1</code>), OpenAPI 3.1 schema, authentication, rate-limit headers, and CLI tool. Visit the <a href="/developers" style="color: var(--bs-cyan);">Developer Portal (/developers)</a> for the interactive sandbox explorer.',
            'docs.callout.tag': '\u2605 Official Store & Developer Ecosystem',
            'docs.callout.title': 'Explore GilongWorld on Steam',
            'docs.callout.desc': "Support Long Gil Studio's flagship Sci-Fi Action RPG (<code>app/4615990</code>) on Steam or test endpoints live in our Developer Sandbox.",
            'docs.callout.sandbox_btn': 'Interactive Sandbox \u2192',
            'docs.s1.title': 'Authentication',
            'docs.s2.title': 'Endpoints & Example Requests',
            'docs.s3.title': 'Rate Limit & Versioning Headers'
        },

        vi: {
            'banner.home': 'GilongWorld \u2014 Game H\u00E0nh \u0111\u1ED9ng Nh\u1EADp vai Sci-Fi Vi\u1EC7t Nam s\u1EAFp ra m\u1EAFt tr\u00EAn Steam. Th\u00EAm v\u00E0o Wishlist ngay!',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 Game H\u00E0nh \u0111\u1ED9ng Nh\u1EADp vai Sci-Fi Vi\u1EC7t Nam s\u1EAFp ra m\u1EAFt tr\u00EAn Steam. Th\u00EAm v\u00E0o Wishlist ngay!',
            'banner.dismiss_aria': '\u0110\u00F3ng th\u00F4ng b\u00E1o',
            'nav.home': 'Trang ch\u1EE7',
            'nav.about': 'Gi\u1EDBi thi\u1EC7u',
            'nav.blog': 'Nh\u1EADt k\u00FD',
            'nav.contact': 'Li\u00EAn h\u1EC7',
            'nav.developers': 'Developers',
            'nav.api_docs': 'T\u00E0i li\u1EC7u API',
            'nav.toggle_aria': 'B\u1EADt/t\u1EAFt menu \u0111i\u1EC1u h\u01B0\u1EDBng',
            'footer.cv': 'CV',

            'home.meta.title': 'Long Gil Studio | Nh\u00E0 ph\u00E1t tri\u1EC3n Game AAA Indie - GilongWorld',
            'home.meta.desc': "Long Gil Studio l\u00E0 studio ph\u00E1t tri\u1EC3n game \u0111\u1ED9c l\u1EADp t\u1EA1i Vi\u1EC7t Nam, k\u1EBFt h\u1EE3p ch\u1EA5t l\u01B0\u1EE3ng AAA v\u1EDBi s\u1EF1 s\u00E1ng t\u1EA1o indie \u2014 ti\u00EAn phong tr\u00E0o l\u01B0u 'Game AAA Indie'. Hi\u1EC7n \u0111ang ph\u00E1t tri\u1EC3n GilongWorld.",
            'home.h1': 'Long Gil Studio \u2014 Nh\u00E0 ph\u00E1t tri\u1EC3n Game AAA Indie t\u1EA1i Vi\u1EC7t Nam',
            'home.hero.welcome': "Ch\u00E0o m\u1EEBng \u0111\u1EBFn v\u1EDBi Long Gil Studio! N\u01A1i k\u1EBFt h\u1EE3p ch\u1EA5t l\u01B0\u1EE3ng AAA v\u1EDBi s\u1EF1 s\u00E1ng t\u1EA1o indie \u2014 'Game AAA Indie'.",
            'home.showcase.subtitle': 'Game H\u00E0nh \u0111\u1ED9ng Nh\u1EADp vai Sci-Fi \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball l\u00E0 tr\u00F2 ch\u01A1i \u0111i\u1EC7n t\u1EED trong \u0111\u00F3 ng\u01B0\u1EDDi ch\u01A1i s\u1EBD \u0111i\u1EC1u khi\u1EC3n qu\u1EA3 b\u00F3ng bay, va ch\u1EA1m, v\u00E0 tr\u00E1nh ch\u01B0\u1EDBng ng\u1EA1i v\u1EADt \u0111\u1EC3 ghi \u0111i\u1EC3m.',
            'home.projects.khht.title': 'TKB - \u0110\u0103ng k\u00FD HP',
            'home.projects.khht.desc': 'L\u00E0 \u1EE9ng d\u1EE5ng nh\u1EB1m h\u1ED7 tr\u1EE3 sinh vi\u00EAn trong vi\u1EC7c l\u1EADp th\u1EDDi kh\u00F3a bi\u1EC3u \u0111\u1EC3 \u0111\u0103ng k\u00FD h\u1ECDc ph\u1EA7n.',
            'home.projects.cute.desc': "Tr\u00F2 ch\u01A1i tr\u1ED1n t\u00ECm 'cute' v\u1EDBi nh\u00E2n v\u1EADt ch\u00EDnh Query-chan",
            'home.progress.heading': 'Nh\u1EADt k\u00FD ti\u1EBFn \u0111\u1ED9 GilongWorld',
            'home.progress.release': 'Ng\u00E0y ra m\u1EAFt',
            'home.progress.status': 'S\u1EAFp c\u00F3 tr\u00EAn Steam \u00B7 \u0110\u00E3 m\u1EDF Wishlist',
            'home.progress.intro': 'Nh\u1EEFng g\u00EC \u0111\u00E3 l\u00E0m \u0111\u01B0\u1EE3c m\u1ED7i tu\u1EA7n, l\u1EA5y th\u1EB3ng t\u1EEB devlog. C\u1EADp nh\u1EADt v\u00E0o th\u1EE9 Hai h\u1EB1ng tu\u1EA7n.',
            'home.progress.week': 'Tu\u1EA7n',
            'home.progress.more': '\u0110\u1ECDc to\u00E0n b\u1ED9 devlog \u2192',
            'home.progress.empty': 'C\u00E1c m\u1EE5c tu\u1EA7n \u0111\u1EA7u ti\u00EAn s\u1EBD s\u1EDBm xu\u1EA5t hi\u1EC7n \u1EDF \u0111\u00E2y. Trong l\u00FAc ch\u1EDD, h\u00E3y theo d\u00F5i devlog.',
            'home.faq.heading': 'C\u00E2u H\u1ECFi Th\u01B0\u1EDDng G\u1EB7p (FAQ)',
            'home.faq.q1': 'Long Gil Studio l\u00E0 g\u00EC?',
            'home.faq.a1': 'Long Gil Studio l\u00E0 studio ph\u00E1t tri\u1EC3n game \u0111\u1ED9c l\u1EADp (Indie) t\u1EA1i Vi\u1EC7t Nam do Hu\u1EF3nh Long Gil s\u00E1ng l\u1EADp, v\u1EDBi kh\u00E1t v\u1ECDng k\u1EBFt h\u1EE3p ch\u1EA5t l\u01B0\u1EE3ng AAA v\u00E0o s\u1EF1 s\u00E1ng t\u1EA1o c\u1EE7a game Indie.',
            'home.faq.q2': 'GilongWorld l\u00E0 t\u1EF1a game nh\u01B0 th\u1EBF n\u00E0o?',
            'home.faq.a2': 'GilongWorld l\u00E0 t\u1EF1a game H\u00E0nh \u0111\u1ED9ng Nh\u1EADp vai (Action RPG) b\u1ED1i c\u1EA3nh Sci-Fi \u1EA5n t\u01B0\u1EE3ng. Ng\u01B0\u1EDDi ch\u01A1i s\u1EBD l\u00E0m ch\u1EE7 ngh\u1EC7 thu\u1EADt luy\u1EC7n d\u01B0\u1EE3c, gi\u1EA3 kim, thu\u1EA7n h\u00F3a sinh v\u1EADt k\u1EF3 b\u00ED v\u00E0 x\u00E2y d\u1EF1ng c\u0103n c\u1EE9 v\u1EEFng ch\u1EAFc \u0111\u1EC3 sinh t\u1ED3n trong m\u1ED9t th\u1EBF gi\u1EDBi \u0111\u1EA7y r\u1EABy hi\u1EC3m nguy.',
            'home.faq.q3': 'Ch\u1EEF "AAA" trong AAA Indie Game c\u00F3 ngh\u0129a l\u00E0 g\u00EC?',
            'home.faq.a3': 'Theo m\u1ED9t c\u00E1ch gi\u1EA3i th\u00EDch vui v\u1EBB th\u00EC AAA l\u00E0:<br>- <b>A</b>lone (L\u00E0m game m\u1ED9t m\u00ECnh)<br>- <b>A</b> Lot of bugs (R\u1EA5t nhi\u1EC1u bug)<br>- <b>A</b>ll-in',

            'cv.meta.title': 'Gi\u1EDBi thi\u1EC7u Hu\u1EF3nh Long Gil | Nh\u00E0 s\u00E1ng l\u1EADp Long Gil Studio',
            'cv.meta.desc': 'T\u00ECm hi\u1EC3u v\u1EC1 Hu\u1EF3nh Long Gil (Gil Huynh Long), nh\u00E0 s\u00E1ng l\u1EADp Long Gil Studio v\u00E0 d\u1EF1 \u00E1n game AAA Indie GilongWorld.',
            'cv.h1': 'Hu\u1EF3nh Long Gil \u2014 Nh\u00E0 s\u00E1ng l\u1EADp Long Gil Studio',
            'cv.hero.intro': 'Xin ch\u00E0o! T\u00F4i l\u00E0 <strong>Hu\u1EF3nh Long Gil</strong>, c\u00F2n \u0111\u01B0\u1EE3c bi\u1EBFt \u0111\u1EBFn v\u1EDBi t\u00EAn <strong>Gil Huynh Long</strong>. T\u00F4i l\u00E0 nh\u00E0 ph\u00E1t tri\u1EC3n khoa h\u1ECDc m\u00E1y t\u00EDnh v\u00E0 game t\u1EA1i Vi\u1EC7t Nam.',
            'cv.skills.heading': 'K\u1EF9 n\u0103ng',
            'cv.info.heading': 'Th\u00F4ng tin',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F KINH NGHI\u1EC6M L\u00C0M VI\u1EC6C',
            'cv.work.period': '\uD83D\uDCC5 05/2022 \u2013 Hi\u1EC7n t\u1EA1i',
            'cv.work.desc': 'Ch\u1EE7 \u0111\u1ED9ng h\u1ECDc h\u1ECFi, n\u00E2ng cao k\u1EF9 n\u0103ng l\u1EADp tr\u00ECnh th\u00F4ng qua vi\u1EC7c nghi\u00EAn c\u1EE9u v\u00E0 ph\u00E1t tri\u1EC3n m\u1ED9t s\u1ED1 d\u1EF1 \u00E1n game nh\u1ECF. C\u00F3 kinh nghi\u1EC7m s\u1EED d\u1EE5ng Asset Store, l\u00E0m vi\u1EC7c v\u1EDBi Unity Editor v\u00E0 c\u00E1c h\u1EC7 th\u1ED1ng gameplay c\u01A1 b\u1EA3n.',
            'cv.edu.heading': '\uD83C\uDF93 GI\u00C1O D\u1EE4C',
            'cv.edu.school': '\u0110\u1EA1i H\u1ECDc C\u1EA7n Th\u01A1',
            'cv.edu.major': 'Khoa h\u1ECDc m\u00E1y t\u00EDnh',
            'cv.edu.desc': '\u0110\u01B0\u1EE3c trang b\u1ECB ki\u1EBFn th\u1EE9c n\u1EC1n t\u1EA3ng v\u1EC1 l\u1EADp tr\u00ECnh, tr\u00ED tu\u1EC7 nh\u00E2n t\u1EA1o (AI), gi\u1EA3i thu\u1EADt, c\u01A1 s\u1EDF d\u1EEF li\u1EC7u,\u2026 \u0110\u1ED3ng th\u1EDDi r\u00E8n luy\u1EC7n c\u00E1c k\u1EF9 n\u0103ng gi\u1EA3i quy\u1EBFt v\u1EA5n \u0111\u1EC1, t\u01B0 duy logic v\u00E0 l\u00E0m vi\u1EC7c nh\u00F3m.',
            'cv.hobbies.heading': '\uD83C\uDFAE S\u1EDE TH\u00CDCH',
            'cv.hobbies.desc': 'Y\u00EAu th\u00EDch ch\u01A1i game, \u0111\u1EB7c bi\u1EC7t l\u00E0 c\u00E1c th\u1EC3 lo\u1EA1i RPG v\u00E0 AAA. Ngo\u00E0i ra c\u00F2n \u0111am m\u00EA \u0111\u00E1 b\u00F3ng, th\u00EDch t\u00ECm hi\u1EC3u c\u00E1ch c\u00E1c tr\u00F2 ch\u01A1i \u0111\u01B0\u1EE3c t\u1EA1o ra t\u1EEB \u00FD t\u01B0\u1EDFng \u0111\u1EBFn th\u00E0nh ph\u1EA9m.',

            'contact.meta.title': 'Li\u00EAn h\u1EC7 Long Gil Studio | Hu\u1EF3nh Long Gil - Nh\u00E0 ph\u00E1t tri\u1EC3n Game AAA Indie',
            'contact.meta.desc': 'Li\u00EAn h\u1EC7 Long Gil Studio \u0111\u1EC3 h\u1EE3p t\u00E1c ph\u00E1t tri\u1EC3n game, trao \u0111\u1ED5i c\u00F4ng vi\u1EC7c ho\u1EB7c g\u00F3p \u00FD v\u1EC1 GilongWorld.',
            'contact.h1': 'Li\u00EAn h\u1EC7 Long Gil Studio',
            'contact.heading': 'Li\u00EAn h\u1EC7',
            'contact.subject.label': 'Ch\u1EE7 \u0111\u1EC1',
            'contact.subject.personal': 'C\u00E1 nh\u00E2n',
            'contact.subject.public': 'C\u00F4ng khai',
            'contact.subject.work': 'C\u00F4ng vi\u1EC7c',
            'contact.subject.game': 'Gilong Game',
            'contact.subject.feedback': 'G\u00F3p \u00FD',
            'contact.subject.other': 'Kh\u00E1c',
            'contact.email.label': 'Email',
            'contact.message.label': 'N\u1ED9i dung',
            'contact.time.label': 'Th\u1EDDi gian',
            'contact.submit': 'G\u1EEDi',
            'contact.direct_email': 'Ho\u1EB7c li\u00EAn h\u1EC7 tr\u1EF1c ti\u1EBFp qua Email:',
            'contact.alert_mailto': 'Email \u0111ang \u0111\u01B0\u1EE3c m\u1EDF trong \u1EE9ng d\u1EE5ng mail c\u1EE7a b\u1EA1n!',

            'links.meta.title': 'Li\u00EAn k\u1EBFt \u2014 Long Gil Studio',
            'links.meta.desc': 'T\u1EA5t c\u1EA3 li\u00EAn k\u1EBFt ch\u00EDnh th\u1EE9c c\u1EE7a Long Gil Studio \u2014 Steam, Discord, YouTube, m\u1EA1ng x\u00E3 h\u1ED9i v\u00E0 h\u01A1n th\u1EBF n\u1EEFa.',
            'links.tagline': 'AAA (Alone, A lot of bugs, All-in) Indie Game Developer \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': 'Th\u00EAm v\u00E0o Wishlist ngay',
            'links.sec.games': '\uD83C\uDFAE Game & C\u1EEDa h\u00E0ng',
            'links.steam_dev': 'Trang nh\u00E0 ph\u00E1t tri\u1EC3n Steam',
            'links.sec.web': '\uD83C\uDF10 Website & Blog',
            'links.official_site': 'Trang ch\u1EE7 ch\u00EDnh th\u1EE9c',
            'links.game_page': 'Trang game GilongWorld',
            'links.devlog_sub': 'Nh\u1EADt k\u00FD ph\u00E1t tri\u1EC3n game',
            'links.sec.social': '\uD83D\uDCFA Video & M\u1EA1ng x\u00E3 h\u1ED9i',
            'links.discord_sub': 'Tham gia c\u1ED9ng \u0111\u1ED3ng',
            'links.sec.pro': '\uD83D\uDCBC Chuy\u00EAn nghi\u1EC7p',
            'links.sec.support': '\u2615 \u1EE6ng h\u1ED9 ch\u00FAng t\u00F4i',
            'links.kofi_sub': 'M\u1EDDi ch\u00FAng t\u00F4i m\u1ED9t ly c\u00E0 ph\u00EA',
            'links.patreon_sub': 'Tr\u1EDF th\u00E0nh ng\u01B0\u1EDDi \u1EE7ng h\u1ED9',
            'links.back_home': 'Quay l\u1EA1i trang ch\u1EE7',

            'err404.meta.title': '404 - Kh\u00F4ng T\u00ECm Th\u1EA5y Trang | Long Gil Studio',
            'err404.heading': 'Kh\u00F4ng T\u00ECm Th\u1EA5y Trang',
            'err404.desc': 'R\u1EA5t ti\u1EBFc! Trang b\u1EA1n \u0111ang t\u00ECm ki\u1EBFm kh\u00F4ng t\u1ED3n t\u1EA1i ho\u1EB7c \u0111\u00E3 \u0111\u01B0\u1EE3c di chuy\u1EC3n sang m\u1ED9t \u0111\u01B0\u1EDDng d\u1EABn kh\u00E1c.',
            'err404.back_home': 'V\u1EC1 Trang Ch\u1EE7',
            'err404.explore_gw': 'T\u00ECm hi\u1EC3u GilongWorld',

            'dev.meta.title': 'C\u1ED5ng L\u1EADp Tr\u00ECnh Vi\u00EAn & T\u00E0i Li\u1EC7u API | Long Gil Studio',
            'dev.h1': 'C\u1ED5ng L\u1EADp Tr\u00ECnh Vi\u00EAn & Agent Hub \u2014 Long Gil Studio',
            'dev.intro': 'Ch\u00E0o m\u1EEBng \u0111\u1EBFn v\u1EDBi C\u1ED5ng L\u1EADp Tr\u00ECnh Vi\u00EAn ch\u00EDnh th\u1EE9c c\u1EE7a <strong>Long Gil Studio</strong>. T\u00EDch h\u1EE3p AI agent, script v\u00E0 c\u00F4ng c\u1EE5 ph\u00E1t tri\u1EC3n v\u1EDBi REST API v1, \u0111\u1EB7c t\u1EA3 OpenAPI 3.1, m\u00F4i tr\u01B0\u1EDDng sandbox t\u01B0\u01A1ng t\u00E1c v\u00E0 CLI ch\u00EDnh th\u1EE9c.',
            'dev.callout.tag': '\u2605 T\u1EF1a Game Ch\u1EE7 L\u1EF1c \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 Game H\u00E0nh \u0111\u1ED9ng Nh\u1EADp vai Sci-Fi Vi\u1EC7t Nam',
            'dev.callout.desc': '\u0110\u01B0\u1EE3c ph\u00E1t tri\u1EC3n b\u1EDFi Long Gil Studio t\u1EA1i Vi\u1EC7t Nam. \u1EE6ng h\u1ED9 h\u00E0nh tr\u00ECnh Triple-I indie c\u1EE7a ch\u00FAng t\u00F4i tr\u00EAn Windows PC (Steam) ho\u1EB7c truy v\u1EA5n d\u1EEF li\u1EC7u tr\u1EF1c ti\u1EBFp qua <code>GET /v1/projects.json</code>.',
            'dev.s1.title': '1. H\u01B0\u1EDBng d\u1EABn Nhanh',
            'dev.s2.title': '2. X\u00E1c th\u1EF1c & Kh\u00F3a API',
            'dev.s3.title': '3. M\u00F4i tr\u01B0\u1EDDng Sandbox & Th\u1EED nghi\u1EC7m API',
            'dev.s3.run_btn': 'Ch\u1EA1y y\u00EAu c\u1EA7u Sandbox',
            'dev.s4.title': '4. C\u00F4ng c\u1EE5 CLI Ch\u00EDnh th\u1EE9c (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. \u0110i\u1EC3m cu\u1ED1i API, Gi\u1EDBi h\u1EA1n t\u1EA7n su\u1EA5t & Phi\u00EAn b\u1EA3n',

            'docs.meta.title': 'T\u00E0i Li\u1EC7u API & Tham Chi\u1EBFu Agent | Long Gil Studio',
            'docs.h1': 'T\u00E0i Li\u1EC7u REST API v1 \u2014 Long Gil Studio',
            'docs.intro': 'T\u00E0i li\u1EC7u tham chi\u1EBFu \u0111\u1EA7y \u0111\u1EE7 cho REST API v1 c\u1EE7a Long Gil Studio (<code>https://longgilstudio.com/v1</code>), l\u01B0\u1EE3c \u0111\u1ED3 OpenAPI 3.1, x\u00E1c th\u1EF1c, header gi\u1EDBi h\u1EA1n t\u1EA7n su\u1EA5t v\u00E0 c\u00F4ng c\u1EE5 CLI. Truy c\u1EADp <a href="/developers" style="color: var(--bs-cyan);">C\u1ED5ng L\u1EADp Tr\u00ECnh Vi\u00EAn (/developers)</a> \u0111\u1EC3 th\u1EED nghi\u1EC7m Sandbox.',
            'docs.callout.tag': '\u2605 C\u1EEDa h\u00E0ng Ch\u00EDnh th\u1EE9c & H\u1EC7 sinh th\u00E1i L\u1EADp tr\u00ECnh vi\u00EAn',
            'docs.callout.title': 'Kh\u00E1m ph\u00E1 GilongWorld tr\u00EAn Steam',
            'docs.callout.desc': '\u1EE6ng h\u1ED9 t\u1EF1a game Sci-Fi Action RPG ch\u1EE7 l\u1EF1c c\u1EE7a Long Gil Studio (<code>app/4615990</code>) tr\u00EAn Steam ho\u1EB7c ki\u1EC3m th\u1EED c\u00E1c endpoint tr\u1EF1c ti\u1EBFp trong Developer Sandbox.',
            'docs.callout.sandbox_btn': 'M\u1EDF Sandbox T\u01B0\u01A1ng t\u00E1c \u2192',
            'docs.s1.title': 'X\u00E1c th\u1EF1c',
            'docs.s2.title': 'C\u00E1c Endpoint & Y\u00EAu c\u1EA7u M\u1EABu',
            'docs.s3.title': 'Header Gi\u1EDBi h\u1EA1n T\u1EA7n su\u1EA5t & Phi\u00EAn b\u1EA3n'
        },

        fr: {
            'banner.home': 'GilongWorld \u2014 Notre Action-RPG Sci-Fi ind\u00E9pendant arrive sur Steam. Ajoutez-le \u00E0 votre liste de souhaits !',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 Notre Action-RPG Sci-Fi ind\u00E9pendant arrive sur Steam. Ajoutez-le \u00E0 votre liste de souhaits !',
            'banner.dismiss_aria': "Fermer l'annonce",
            'nav.home': 'Accueil',
            'nav.about': '\u00C0 propos',
            'nav.blog': 'Blog',
            'nav.contact': 'Contact',
            'nav.developers': 'D\u00E9veloppeurs',
            'nav.api_docs': 'Docs API',
            'nav.toggle_aria': 'Ouvrir le menu',
            'footer.cv': 'CV',

            'home.meta.title': 'Long Gil Studio | D\u00E9veloppeur de jeux AAA Indie - GilongWorld',
            'home.meta.desc': "Long Gil Studio est un studio ind\u00E9pendant vietnamien qui allie qualit\u00E9 AAA et cr\u00E9ativit\u00E9 indie, pionnier du mouvement 'AAA Indie Game'. D\u00E9veloppeur de GilongWorld.",
            'home.h1': 'Long Gil Studio \u2014 Studio de jeux AAA Indie du Vietnam',
            'home.hero.welcome': "Bienvenue chez Long Gil Studio ! N\u00E9 de l'ambition d'unir la qualit\u00E9 AAA \u00E0 la cr\u00E9ativit\u00E9 ind\u00E9pendante \u2014 'AAA Indie Game.'",
            'home.showcase.subtitle': 'Action-RPG Sci-Fi \u2022 Windows PC',
            'home.projects.fd.desc': "Fruit Dodgeball est un jeu d'arcade o\u00F9 vous contr\u00F4lez une balle volante, entrez en collision et \u00E9vitez les obstacles pour marquer des points.",
            'home.projects.khht.title': 'Emploi du temps - Inscription',
            'home.projects.khht.desc': 'Une application con\u00E7ue pour aider les \u00E9tudiants \u00E0 organiser leur emploi du temps et leurs inscriptions universitaires.',
            'home.projects.cute.desc': 'Un jeu de cache-cache adorable mettant en sc\u00E8ne le personnage Query-chan.',
            'home.progress.heading': 'Journal de progression de GilongWorld',
            'home.progress.release': 'Date de sortie',
            'home.progress.status': 'Bient\u00F4t sur Steam \u00B7 Wishlist ouverte',
            'home.progress.intro': 'Ce que nous avons construit chaque semaine, tir\u00E9 du devlog. Mis \u00E0 jour chaque lundi.',
            'home.progress.week': 'Semaine',
            'home.progress.more': 'Lire tout le devlog \u2192',
            'home.progress.empty': 'Les premi\u00E8res entr\u00E9es hebdomadaires arrivent bient\u00F4t. En attendant, suivez le devlog.',
            'home.faq.heading': 'Foire Aux Questions (FAQ)',
            'home.faq.q1': "Qu'est-ce que Long Gil Studio ?",
            'home.faq.a1': "Long Gil Studio est un studio ind\u00E9pendant au Vietnam fond\u00E9 par Huynh Long Gil, avec l'ambition d'apporter une qualit\u00E9 AAA \u00E0 la cr\u00E9ativit\u00E9 du jeu ind\u00E9pendant.",
            'home.faq.q2': 'Quel genre de jeu est GilongWorld ?',
            'home.faq.a2': "GilongWorld est un Action-RPG Sci-Fi immersif. Ma\u00EEtrisez l'alchimie et la pr\u00E9paration de potions, apprivoisez des cr\u00E9atures myst\u00E9rieuses et b\u00E2tissez des bases pour survivre.",
            'home.faq.q3': 'Que signifie \u00AB AAA \u00BB dans AAA Indie Game ?',
            'home.faq.a3': 'Avec humour, AAA signifie :<br>- <b>A</b>lone (D\u00E9veloppeur solo)<br>- <b>A</b> Lot of bugs (Beaucoup de bugs)<br>- <b>A</b>ll-in',

            'cv.meta.title': '\u00C0 propos de Huynh Long Gil | Fondateur de Long Gil Studio',
            'cv.meta.desc': 'D\u00E9couvrez Huynh Long Gil (Gil Huynh Long), fondateur de Long Gil Studio et cr\u00E9ateur du projet GilongWorld.',
            'cv.h1': 'Huynh Long Gil \u2014 Fondateur de Long Gil Studio',
            'cv.hero.intro': 'Bonjour ! Je suis <strong>Huynh Long Gil</strong>, aussi connu sous le nom de <strong>Gil Huynh Long</strong>. Je suis d\u00E9veloppeur de jeux et dipl\u00F4m\u00E9 en informatique au Vietnam.',
            'cv.skills.heading': 'Comp\u00E9tences',
            'cv.info.heading': 'Informations',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F EXP\u00C9RIENCE PROFESSIONNELLE',
            'cv.work.period': '\uD83D\uDCC5 05/2022 \u2013 Pr\u00E9sent',
            'cv.work.desc': "Apprentissage continu et perfectionnement en programmation via la recherche et le d\u00E9veloppement de petits projets de jeux. Exp\u00E9rience avec l'Asset Store, Unity Editor et les syst\u00E8mes de gameplay.",
            'cv.edu.heading': '\uD83C\uDF93 FORMATION',
            'cv.edu.school': 'Universit\u00E9 de Can Tho',
            'cv.edu.major': 'Informatique',
            'cv.edu.desc': 'Solides bases en programmation, intelligence artificielle (IA), algorithmes et bases de donn\u00E9es, compl\u00E9t\u00E9es par la r\u00E9solution de probl\u00E8mes, la logique et le travail en \u00E9quipe.',
            'cv.hobbies.heading': '\uD83C\uDFAE LOISIRS',
            'cv.hobbies.desc': 'Passionn\u00E9 de jeux vid\u00E9o, notamment les RPG et titres AAA, ainsi que de football et de conception de jeux vid\u00E9o de l\u2019id\u00E9e au produit final.',

            'contact.meta.title': 'Contacter Long Gil Studio | Huynh Long Gil',
            'contact.meta.desc': 'Contactez Long Gil Studio pour des collaborations, demandes professionnelles ou retours sur GilongWorld.',
            'contact.h1': 'Contacter Long Gil Studio',
            'contact.heading': 'Contact',
            'contact.subject.label': 'Sujet',
            'contact.subject.personal': 'Personnel',
            'contact.subject.public': 'Public',
            'contact.subject.work': 'Travail',
            'contact.subject.game': 'Jeu Gilong',
            'contact.subject.feedback': 'Commentaires',
            'contact.subject.other': 'Autre',
            'contact.email.label': 'E-mail',
            'contact.message.label': 'Message',
            'contact.time.label': 'Date',
            'contact.submit': 'Envoyer',
            'contact.direct_email': 'Ou contactez-nous directement par e-mail :',
            'contact.alert_mailto': "Votre messagerie par d\u00E9faut est en cours d'ouverture !",

            'links.meta.title': 'Liens \u2014 Long Gil Studio',
            'links.meta.desc': 'Tous les liens officiels de Long Gil Studio \u2014 Steam, Discord, YouTube et r\u00E9seaux sociaux.',
            'links.tagline': 'D\u00E9veloppeur AAA Indie (Alone, A lot of bugs, All-in) \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': 'Ajouter \u00E0 la liste de souhaits',
            'links.sec.games': '\uD83C\uDFAE Jeux & Boutiques',
            'links.steam_dev': 'Page d\u00E9veloppeur Steam',
            'links.sec.web': '\uD83C\uDF10 Site & Blog',
            'links.official_site': 'Site officiel',
            'links.game_page': 'Page du jeu GilongWorld',
            'links.devlog_sub': 'Journal de d\u00E9veloppement',
            'links.sec.social': '\uD83D\uDCFA Vid\u00E9os & R\u00E9seaux',
            'links.discord_sub': 'Rejoindre la communaut\u00E9',
            'links.sec.pro': '\uD83D\uDCBC Professionnel',
            'links.sec.support': '\u2615 Nous soutenir',
            'links.kofi_sub': 'Offrez-nous un caf\u00E9',
            'links.patreon_sub': 'Devenir contributeur',
            'links.back_home': "Retour \u00E0 l'accueil",

            'err404.meta.title': '404 - Page introuvable | Long Gil Studio',
            'err404.heading': 'Page introuvable',
            'err404.desc': "Oups ! La page que vous recherchez n'existe pas ou a \u00E9t\u00E9 d\u00E9plac\u00E9e.",
            'err404.back_home': "Retour \u00E0 l'accueil",
            'err404.explore_gw': 'D\u00E9couvrir GilongWorld',

            'dev.meta.title': 'Portail D\u00E9veloppeurs & Docs API | Long Gil Studio',
            'dev.h1': 'Portail D\u00E9veloppeurs & Agent Hub \u2014 Long Gil Studio',
            'dev.intro': 'Bienvenue sur le Portail D\u00E9veloppeurs officiel de <strong>Long Gil Studio</strong>. Int\u00E9grez des agents IA, scripts et outils via notre REST API v1, la sp\u00E9cification OpenAPI 3.1, le sandbox interactif et le CLI officiel.',
            'dev.callout.tag': '\u2605 Titre phare \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 Action-RPG Sci-Fi ind\u00E9pendant',
            'dev.callout.desc': 'Cr\u00E9\u00E9 par Long Gil Studio au Vietnam. Soutenez notre aventure Triple-I sur Windows PC (Steam) ou interrogez les donn\u00E9es via <code>GET /v1/projects.json</code>.',
            'dev.s1.title': '1. Guide de d\u00E9marrage rapide',
            'dev.s2.title': '2. Authentification & Cl\u00E9s API',
            'dev.s3.title': '3. Environnement Sandbox & Explorateur API',
            'dev.s3.run_btn': 'Ex\u00E9cuter la requ\u00EAte Sandbox',
            'dev.s4.title': '4. Outil CLI officiel (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. Endpoints API, Limites de d\u00E9bit & Versionnage',

            'docs.meta.title': 'Documentation API & R\u00E9f\u00E9rence Agent | Long Gil Studio',
            'docs.h1': 'Documentation REST API v1 \u2014 Long Gil Studio',
            'docs.intro': 'R\u00E9f\u00E9rence compl\u00E8te de la REST API v1 de Long Gil Studio (<code>https://longgilstudio.com/v1</code>), sch\u00E9ma OpenAPI 3.1, authentification, en-t\u00EAtes de limite et outil CLI. Visitez le <a href="/developers" style="color: var(--bs-cyan);">Portail D\u00E9veloppeurs (/developers)</a> pour le sandbox.',
            'docs.callout.tag': '\u2605 Boutique officielle & \u00C9cosyst\u00E8me D\u00E9veloppeurs',
            'docs.callout.title': 'D\u00E9couvrez GilongWorld sur Steam',
            'docs.callout.desc': "Soutenez l'Action-RPG Sci-Fi phare de Long Gil Studio (<code>app/4615990</code>) sur Steam ou testez nos endpoints dans le Developer Sandbox.",
            'docs.callout.sandbox_btn': 'Sandbox interactif \u2192',
            'docs.s1.title': 'Authentification',
            'docs.s2.title': 'Endpoints & Exemples de requ\u00EAtes',
            'docs.s3.title': 'Limites de d\u00E9bit & En-t\u00EAtes de version'
        },

        it: {
            'banner.home': 'GilongWorld \u2014 Il nostro Action-RPG Sci-Fi indipendente arriva su Steam. Aggiungilo alla lista dei desideri!',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 Il nostro Action-RPG Sci-Fi indipendente arriva su Steam. Aggiungilo alla lista dei desideri!',
            'banner.dismiss_aria': 'Chiudi annuncio',
            'nav.home': 'Home',
            'nav.about': 'Chi sono',
            'nav.blog': 'Blog',
            'nav.contact': 'Contatti',
            'nav.developers': 'Sviluppatori',
            'nav.api_docs': 'Documentazione API',
            'nav.toggle_aria': 'Apri/chiudi menu',
            'footer.cv': 'CV',

            'home.meta.title': 'Long Gil Studio | Sviluppatore di giochi AAA Indie - GilongWorld',
            'home.meta.desc': "Long Gil Studio \u00E8 uno studio di sviluppo indipendente in Vietnam nato per unire qualit\u00E0 AAA e creativit\u00E0 indie con GilongWorld.",
            'home.h1': 'Long Gil Studio \u2014 Sviluppatore di giochi AAA Indie dal Vietnam',
            'home.hero.welcome': "Benvenuti a Long Gil Studio! Fondato con l'ambizione di unire qualit\u00E0 AAA e creativit\u00E0 indie \u2014 'AAA Indie Game.'",
            'home.showcase.subtitle': 'Action-RPG Sci-Fi \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball \u00E8 un gioco arcade in cui controlli una palla volante, raccogli collisioni ed eviti ostacoli per fare punti.',
            'home.projects.khht.title': 'Orario - Iscrizione Corsi',
            'home.projects.khht.desc': "Un'applicazione pensata per aiutare gli studenti universitari a organizzare gli orari e iscriversi ai corsi.",
            'home.projects.cute.desc': 'Un tenero gioco a nascondino con protagonista il personaggio Query-chan.',
            'home.progress.heading': 'Diario dei progressi di GilongWorld',
            'home.progress.release': 'Data di uscita',
            'home.progress.status': 'In arrivo su Steam \u00B7 Wishlist aperta',
            'home.progress.intro': 'Cosa abbiamo realizzato ogni settimana, direttamente dal devlog. Aggiornato ogni luned\u00EC.',
            'home.progress.week': 'Settimana',
            'home.progress.more': 'Leggi tutto il devlog \u2192',
            'home.progress.empty': 'Le prime voci settimanali arriveranno presto. Nel frattempo, segui il devlog.',
            'home.faq.heading': 'Domande Frequenti (FAQ)',
            'home.faq.q1': "Cos'\u00E8 Long Gil Studio?",
            'home.faq.a1': "Long Gil Studio \u00E8 uno studio indipendente in Vietnam fondato da Huynh Long Gil, con l'ambizione di fondere qualit\u00E0 AAA e creativit\u00E0 indie.",
            'home.faq.q2': 'Che tipo di gioco \u00E8 GilongWorld?',
            'home.faq.a2': "GilongWorld \u00E8 un Action-RPG Sci-Fi coinvolgente. Padroneggia l'alchimia e la creazione di pozioni, addomestica creature misteriose e costruisci basi per sopravvivere.",
            'home.faq.q3': 'Cosa significa "AAA" in AAA Indie Game?',
            'home.faq.a3': 'In modo ironico, AAA sta per:<br>- <b>A</b>lone (Sviluppatore solitario)<br>- <b>A</b> Lot of bugs (Tantissimi bug)<br>- <b>A</b>ll-in',

            'cv.meta.title': 'Su Huynh Long Gil | Fondatore di Long Gil Studio',
            'cv.meta.desc': 'Scopri Huynh Long Gil (Gil Huynh Long), fondatore di Long Gil Studio e creatore di GilongWorld.',
            'cv.h1': 'Huynh Long Gil \u2014 Fondatore di Long Gil Studio',
            'cv.hero.intro': 'Ciao! Sono <strong>Huynh Long Gil</strong>, conosciuto anche come <strong>Gil Huynh Long</strong>. Sono uno sviluppatore di giochi e laureato in informatica dal Vietnam.',
            'cv.skills.heading': 'Competenze',
            'cv.info.heading': 'Informazioni',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F ESPERIENZA LAVORATIVA',
            'cv.work.period': '\uD83D\uDCC5 05/2022 \u2013 Presente',
            'cv.work.desc': "Apprendimento proattivo e miglioramento delle capacit\u00E0 di programmazione sviluppando piccoli progetti di gioco. Esperienza con l'Asset Store, Unity Editor e sistemi di gameplay di base.",
            'cv.edu.heading': '\uD83C\uDF93 ISTRUZIONE',
            'cv.edu.school': 'Universit\u00E0 di Can Tho',
            'cv.edu.major': 'Informatica',
            'cv.edu.desc': 'Basi solide in programmazione, intelligenza artificiale (IA), algoritmi e database, oltre a problem-solving, pensiero logico e lavoro di squadra.',
            'cv.hobbies.heading': '\uD83C\uDFAE INTERESSI',
            'cv.hobbies.desc': 'Appassionato di videogiochi, soprattutto RPG e AAA, oltre che di calcio e di come i giochi prendono vita dal concept al prodotto finale.',

            'contact.meta.title': 'Contatta Long Gil Studio | Huynh Long Gil',
            'contact.meta.desc': 'Contatta Long Gil Studio per collaborazioni, richieste commerciali o feedback su GilongWorld.',
            'contact.h1': 'Contatta Long Gil Studio',
            'contact.heading': 'Contatti',
            'contact.subject.label': 'Oggetto',
            'contact.subject.personal': 'Personale',
            'contact.subject.public': 'Pubblico',
            'contact.subject.work': 'Lavoro',
            'contact.subject.game': 'Gioco Gilong',
            'contact.subject.feedback': 'Feedback',
            'contact.subject.other': 'Altro',
            'contact.email.label': 'Email',
            'contact.message.label': 'Messaggio',
            'contact.time.label': 'Data',
            'contact.submit': 'Invia',
            'contact.direct_email': 'Oppure contattaci direttamente via Email:',
            'contact.alert_mailto': 'Apertura del client di posta predefinito in corso!',

            'links.meta.title': 'Link \u2014 Long Gil Studio',
            'links.meta.desc': 'Tutti i link ufficiali di Long Gil Studio \u2014 Steam, Discord, YouTube e social media.',
            'links.tagline': 'Sviluppatore AAA Indie (Alone, A lot of bugs, All-in) \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': 'Aggiungi alla Lista dei Desideri',
            'links.sec.games': '\uD83C\uDFAE Giochi & Store',
            'links.steam_dev': 'Pagina Sviluppatore Steam',
            'links.sec.web': '\uD83C\uDF10 Sito & Blog',
            'links.official_site': 'Sito ufficiale',
            'links.game_page': 'Pagina di GilongWorld',
            'links.devlog_sub': 'Diario di sviluppo',
            'links.sec.social': '\uD83D\uDCFA Video & Social',
            'links.discord_sub': 'Unisciti alla community',
            'links.sec.pro': '\uD83D\uDCBC Professionale',
            'links.sec.support': '\u2615 Supportaci',
            'links.kofi_sub': 'Offrici un caff\u00E8',
            'links.patreon_sub': 'Diventa sostenitore',
            'links.back_home': 'Torna alla home',

            'err404.meta.title': '404 - Pagina non trovata | Long Gil Studio',
            'err404.heading': 'Pagina non trovata',
            'err404.desc': 'Ops! La pagina che stai cercando non esiste o \u00E8 stata spostata.',
            'err404.back_home': 'Torna alla Home',
            'err404.explore_gw': 'Scopri GilongWorld',

            'dev.meta.title': 'Portale Sviluppatori & Documentazione API | Long Gil Studio',
            'dev.h1': 'Portale Sviluppatori & Agent Hub \u2014 Long Gil Studio',
            'dev.intro': 'Benvenuti nel Portale Sviluppatori ufficiale di <strong>Long Gil Studio</strong>. Integra agenti IA, script e strumenti tramite REST API v1, specifica OpenAPI 3.1, sandbox interattiva e CLI ufficiale.',
            'dev.callout.tag': '\u2605 Titolo di punta \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 Action-RPG Sci-Fi indipendente',
            'dev.callout.desc': 'Creato da Long Gil Studio in Vietnam. Sostieni il nostro viaggio Triple-I su Windows PC (Steam) o interroga i metadati via <code>GET /v1/projects.json</code>.',
            'dev.s1.title': '1. Guida rapida',
            'dev.s2.title': '2. Autenticazione & Chiavi API',
            'dev.s3.title': '3. Ambiente Sandbox & Explorer API',
            'dev.s3.run_btn': 'Esegui richiesta Sandbox',
            'dev.s4.title': '4. Strumento CLI ufficiale (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. Endpoint API, Rate Limit & Versionamento',

            'docs.meta.title': 'Documentazione API & Riferimento Agent | Long Gil Studio',
            'docs.h1': 'Documentazione REST API v1 \u2014 Long Gil Studio',
            'docs.intro': 'Riferimento completo per la REST API v1 di Long Gil Studio (<code>https://longgilstudio.com/v1</code>), schema OpenAPI 3.1, autenticazione, intestazioni rate-limit e CLI. Visita il <a href="/developers" style="color: var(--bs-cyan);">Portale Sviluppatori (/developers)</a> per la sandbox.',
            'docs.callout.tag': '\u2605 Store ufficiale & Ecosistema Sviluppatori',
            'docs.callout.title': 'Scopri GilongWorld su Steam',
            'docs.callout.desc': "Sostieni l'Action-RPG Sci-Fi principale di Long Gil Studio (<code>app/4615990</code>) su Steam o prova gli endpoint nella Developer Sandbox.",
            'docs.callout.sandbox_btn': 'Sandbox interattiva \u2192',
            'docs.s1.title': 'Autenticazione',
            'docs.s2.title': 'Endpoint & Esempi di richieste',
            'docs.s3.title': 'Intestazioni Rate Limit & Versionamento'
        },

        de: {
            'banner.home': 'GilongWorld \u2014 Unser Sci-Fi-Action-RPG aus Vietnam erscheint bald auf Steam. Jetzt auf die Wunschliste!',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 Unser Sci-Fi-Action-RPG aus Vietnam erscheint bald auf Steam. Jetzt auf die Wunschliste!',
            'banner.dismiss_aria': 'Hinweis schlie\u00DFen',
            'nav.home': 'Startseite',
            'nav.about': '\u00DCber mich',
            'nav.blog': 'Blog',
            'nav.contact': 'Kontakt',
            'nav.developers': 'Entwickler',
            'nav.api_docs': 'API-Doku',
            'nav.toggle_aria': 'Men\u00FC umschalten',
            'footer.cv': 'Lebenslauf',

            'home.meta.title': 'Long Gil Studio | AAA Indie-Spieleentwickler - GilongWorld',
            'home.meta.desc': "Long Gil Studio ist ein unabh\u00E4ngiges Spielestudio aus Vietnam, das AAA-Qualit\u00E4t mit Indie-Kreativit\u00E4t verbindet \u2014 aktuell in Entwicklung: GilongWorld.",
            'home.h1': 'Long Gil Studio \u2014 AAA Indie-Spieleentwickler aus Vietnam',
            'home.hero.welcome': "Willkommen bei Long Gil Studio! Gegr\u00FCndet mit der Vision, AAA-Qualit\u00E4t mit Indie-Kreativit\u00E4t zu verbinden \u2014 'AAA Indie Game.'",
            'home.showcase.subtitle': 'Sci-Fi-Action-RPG \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball ist ein Arcade-Spiel, bei dem Spieler einen fliegenden Ball steuern, kollidieren und Hindernissen ausweichen, um Punkte zu sammeln.',
            'home.projects.khht.title': 'Stundenplan - Kursanmeldung',
            'home.projects.khht.desc': 'Eine App, die Studierende bei der Erstellung von Stundenpl\u00E4nen und der Kursanmeldung unterst\u00FCtzt.',
            'home.projects.cute.desc': 'Ein niedliches Versteckspiel rund um die Hauptfigur Query-chan.',
            'home.progress.heading': 'GilongWorld-Fortschrittslog',
            'home.progress.release': 'Erscheinungsdatum',
            'home.progress.status': 'Bald auf Steam \u00B7 Wunschliste offen',
            'home.progress.intro': 'Was wir jede Woche gebaut haben, direkt aus dem Devlog. Jeden Montag aktualisiert.',
            'home.progress.week': 'Woche',
            'home.progress.more': 'Ganzes Devlog lesen \u2192',
            'home.progress.empty': 'Die ersten Wocheneintr\u00E4ge erscheinen bald hier. Folge bis dahin dem Devlog.',
            'home.faq.heading': 'H\u00E4ufig gestellte Fragen (FAQ)',
            'home.faq.q1': 'Was ist Long Gil Studio?',
            'home.faq.a1': 'Long Gil Studio ist ein unabh\u00E4ngiges Spielestudio in Vietnam, gegr\u00FCndet von Huynh Long Gil mit dem Ziel, AAA-Qualit\u00E4t in kreative Indie-Spiele zu bringen.',
            'home.faq.q2': 'Was f\u00FCr ein Spiel ist GilongWorld?',
            'home.faq.a2': 'GilongWorld ist ein packendes Sci-Fi-Action-RPG. Meistere Alchemie und Trankbraukunst, z\u00E4hme geheimnisvolle Kreaturen und errichte sichere Basen zum \u00DCberleben.',
            'home.faq.q3': 'Wof\u00FCr steht \u201EAAA\u201C bei AAA Indie Game?',
            'home.faq.a3': 'Mit einem Augenzwinkern steht AAA f\u00FCr:<br>- <b>A</b>lone (Solo-Entwickler)<br>- <b>A</b> Lot of bugs (Viele Bugs)<br>- <b>A</b>ll-in',

            'cv.meta.title': '\u00DCber Huynh Long Gil | Gr\u00FCnder von Long Gil Studio',
            'cv.meta.desc': 'Lernen Sie Huynh Long Gil (Gil Huynh Long) kennen, Gr\u00FCnder von Long Gil Studio und Entwickler von GilongWorld.',
            'cv.h1': 'Huynh Long Gil \u2014 Gr\u00FCnder von Long Gil Studio',
            'cv.hero.intro': 'Hallo! Ich bin <strong>Huynh Long Gil</strong>, auch bekannt als <strong>Gil Huynh Long</strong>. Ich bin Informatiker und Spieleentwickler aus Vietnam.',
            'cv.skills.heading': 'F\u00E4higkeiten',
            'cv.info.heading': 'Informationen',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F BERUFSERFAHRUNG',
            'cv.work.period': '\uD83D\uDCC5 05/2022 \u2013 Heute',
            'cv.work.desc': 'Eigenst\u00E4ndige Weiterbildung und Verbesserung der Programmierkenntnisse durch Forschung und kleine Spieleprojekte. Erfahrung mit dem Asset Store, dem Unity Editor und grundlegenden Gameplay-Systemen.',
            'cv.edu.heading': '\uD83C\uDF93 AUSBILDUNG',
            'cv.edu.school': 'Universit\u00E4t Can Tho',
            'cv.edu.major': 'Informatik',
            'cv.edu.desc': 'Fundierte Kenntnisse in Programmierung, K\u00FCnstlicher Intelligenz (KI), Algorithmen, Datenbanken sowie Probleml\u00F6sung, logischem Denken und Teamarbeit.',
            'cv.hobbies.heading': '\uD83C\uDFAE HOBBYS',
            'cv.hobbies.desc': 'Begeisterter Spieler von RPG- und AAA-Titeln, Fu\u00DFballfan und fasziniert davon, wie Spiele vom ersten Konzept bis zum fertigen Produkt entstehen.',

            'contact.meta.title': 'Kontakt zu Long Gil Studio | Huynh Long Gil',
            'contact.meta.desc': 'Kontaktieren Sie Long Gil Studio f\u00FCr Kooperationen, gesch\u00E4ftliche Anfragen oder Feedback zu GilongWorld.',
            'contact.h1': 'Kontakt zu Long Gil Studio',
            'contact.heading': 'Kontakt',
            'contact.subject.label': 'Betreff',
            'contact.subject.personal': 'Pers\u00F6nlich',
            'contact.subject.public': '\u00D6ffentlich',
            'contact.subject.work': 'Arbeit',
            'contact.subject.game': 'Gilong Spiel',
            'contact.subject.feedback': 'Feedback',
            'contact.subject.other': 'Sonstiges',
            'contact.email.label': 'E-Mail',
            'contact.message.label': 'Nachricht',
            'contact.time.label': 'Datum',
            'contact.submit': 'Senden',
            'contact.direct_email': 'Oder kontaktieren Sie uns direkt per E-Mail:',
            'contact.alert_mailto': 'Ihr Standard-E-Mail-Programm wird ge\u00F6ffnet!',

            'links.meta.title': 'Links \u2014 Long Gil Studio',
            'links.meta.desc': 'Alle offiziellen Links von Long Gil Studio \u2014 Steam, Discord, YouTube und soziale Netzwerke.',
            'links.tagline': 'AAA (Alone, A lot of bugs, All-in) Indie-Spieleentwickler \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': 'Jetzt auf die Wunschliste',
            'links.sec.games': '\uD83C\uDFAE Spiele & Stores',
            'links.steam_dev': 'Steam-Entwicklerseite',
            'links.sec.web': '\uD83C\uDF10 Website & Blog',
            'links.official_site': 'Offizielle Website',
            'links.game_page': 'GilongWorld-Spielseite',
            'links.devlog_sub': 'Entwicklungstagebuch',
            'links.sec.social': '\uD83D\uDCFA Video & Social',
            'links.discord_sub': 'Community beitreten',
            'links.sec.pro': '\uD83D\uDCBC Beruflich',
            'links.sec.support': '\u2615 Unterst\u00FCtzen',
            'links.kofi_sub': 'Spendiere uns einen Kaffee',
            'links.patreon_sub': 'Unterst\u00FCtzer werden',
            'links.back_home': 'Zur\u00FCck zur Startseite',

            'err404.meta.title': '404 - Seite nicht gefunden | Long Gil Studio',
            'err404.heading': 'Seite nicht gefunden',
            'err404.desc': 'Hoppla! Die gesuchte Seite existiert nicht oder wurde verschoben.',
            'err404.back_home': 'Zur Startseite',
            'err404.explore_gw': 'GilongWorld entdecken',

            'dev.meta.title': 'Entwicklerportal & API-Dokumentation | Long Gil Studio',
            'dev.h1': 'Long Gil Studio Entwicklerportal & Agent Hub',
            'dev.intro': 'Willkommen im offiziellen Entwicklerportal von <strong>Long Gil Studio</strong>. Integrieren Sie KI-Agenten, Skripte und Tools \u00FCber unsere REST API v1, OpenAPI 3.1-Spezifikation, interaktive Sandbox und offizielle CLI.',
            'dev.callout.tag': '\u2605 Flaggschiff-Titel \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 Unabh\u00E4ngiges Sci-Fi-Action-RPG',
            'dev.callout.desc': 'Entwickelt von Long Gil Studio in Vietnam. Unterst\u00FCtzen Sie unsere Triple-I-Reise auf Windows PC (Steam) oder fragen Sie Metadaten \u00FCber <code>GET /v1/projects.json</code> ab.',
            'dev.s1.title': '1. Schnellstart-Anleitung',
            'dev.s2.title': '2. Authentifizierung & API-Schl\u00FCssel',
            'dev.s3.title': '3. Sandbox-Umgebung & Live-API-Explorer',
            'dev.s3.run_btn': 'Sandbox-Anfrage ausf\u00FChren',
            'dev.s4.title': '4. Offizielles CLI-Tool (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. API-Endpunkte, Rate-Limits & Versionierung',

            'docs.meta.title': 'API-Dokumentation & Agent-Referenz | Long Gil Studio',
            'docs.h1': 'Long Gil Studio REST API v1 Dokumentation',
            'docs.intro': 'Vollst\u00E4ndige Referenz f\u00FCr die Long Gil Studio REST API v1 (<code>https://longgilstudio.com/v1</code>), OpenAPI 3.1-Schema, Authentifizierung, Rate-Limit-Header und CLI. Besuchen Sie das <a href="/developers" style="color: var(--bs-cyan);">Entwicklerportal (/developers)</a> f\u00FCr die Sandbox.',
            'docs.callout.tag': '\u2605 Offizieller Store & Entwickler-\u00D6kosystem',
            'docs.callout.title': 'GilongWorld auf Steam entdecken',
            'docs.callout.desc': 'Unterst\u00FCtzen Sie das Sci-Fi-Action-RPG von Long Gil Studio (<code>app/4615990</code>) auf Steam oder testen Sie Endpunkte live in unserer Developer Sandbox.',
            'docs.callout.sandbox_btn': 'Interaktive Sandbox \u2192',
            'docs.s1.title': 'Authentifizierung',
            'docs.s2.title': 'Endpunkte & Beispielanfragen',
            'docs.s3.title': 'Rate-Limit- & Versionierungs-Header'
        },

        es: {
            'banner.home': 'GilongWorld \u2014 Nuestro Action-RPG de ciencia ficci\u00F3n llega pronto a Steam. \u00A1A\u00F1\u00E1delo a tu lista de deseados!',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 Nuestro Action-RPG de ciencia ficci\u00F3n llega pronto a Steam. \u00A1A\u00F1\u00E1delo a tu lista de deseados!',
            'banner.dismiss_aria': 'Cerrar anuncio',
            'nav.home': 'Inicio',
            'nav.about': 'Sobre m\u00ED',
            'nav.blog': 'Blog',
            'nav.contact': 'Contacto',
            'nav.developers': 'Desarrolladores',
            'nav.api_docs': 'Docs API',
            'nav.toggle_aria': 'Mostrar u ocultar men\u00FA',
            'footer.cv': 'CV',

            'home.meta.title': 'Long Gil Studio | Desarrollador de juegos AAA Indie - GilongWorld',
            'home.meta.desc': 'Long Gil Studio es un estudio independiente de Vietnam que fusiona calidad AAA con creatividad indie. Desarrollando GilongWorld.',
            'home.h1': 'Long Gil Studio \u2014 Estudio de juegos AAA Indie de Vietnam',
            'home.hero.welcome': "\u00A1Bienvenido a Long Gil Studio! Fundado para unir calidad AAA y creatividad independiente \u2014 'AAA Indie Game.'",
            'home.showcase.subtitle': 'Action-RPG Sci-Fi \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball es un juego arcade donde controlas una bola voladora, chocas y esquivas obst\u00E1culos para sumar puntos.',
            'home.projects.khht.title': 'Horario - Matr\u00EDcula de Cursos',
            'home.projects.khht.desc': 'Una aplicaci\u00F3n dise\u00F1ada para ayudar a estudiantes a organizar sus horarios y matricular asignaturas.',
            'home.projects.cute.desc': 'Un encantador juego de escondite protagonizado por Query-chan.',
            'home.progress.heading': 'Registro de progreso de GilongWorld',
            'home.progress.release': 'Fecha de lanzamiento',
            'home.progress.status': 'Pr\u00F3ximamente en Steam \u00B7 Lista de deseados abierta',
            'home.progress.intro': 'Lo que construimos cada semana, directo del devlog. Se actualiza cada lunes.',
            'home.progress.week': 'Semana',
            'home.progress.more': 'Leer todo el devlog \u2192',
            'home.progress.empty': 'Las primeras entradas semanales aparecer\u00E1n pronto. Mientras tanto, sigue el devlog.',
            'home.faq.heading': 'Preguntas Frecuentes (FAQ)',
            'home.faq.q1': '\u00BFQu\u00E9 es Long Gil Studio?',
            'home.faq.a1': 'Long Gil Studio es un estudio independiente en Vietnam fundado por Huynh Long Gil con el prop\u00F3sito de llevar calidad AAA a la creatividad indie.',
            'home.faq.q2': '\u00BFQu\u00E9 tipo de juego es GilongWorld?',
            'home.faq.a2': 'GilongWorld es un inmersivo Action-RPG Sci-Fi. Domina la alquimia y elaboraci\u00F3n de pociones, domestica criaturas misteriosas y construye bases s\u00F3lidas para sobrevivir.',
            'home.faq.q3': '\u00BFQu\u00E9 significa \u00ABAAA\u00BB en AAA Indie Game?',
            'home.faq.a3': 'En tono de humor, AAA significa:<br>- <b>A</b>lone (Desarrollador en solitario)<br>- <b>A</b> Lot of bugs (Muchos errores)<br>- <b>A</b>ll-in',

            'cv.meta.title': 'Sobre Huynh Long Gil | Fundador de Long Gil Studio',
            'cv.meta.desc': 'Conoce a Huynh Long Gil (Gil Huynh Long), fundador de Long Gil Studio y creador de GilongWorld.',
            'cv.h1': 'Huynh Long Gil \u2014 Fundador de Long Gil Studio',
            'cv.hero.intro': '\u00A1Hola! Soy <strong>Huynh Long Gil</strong>, tambi\u00E9n conocido como <strong>Gil Huynh Long</strong>. Soy desarrollador de videojuegos e inform\u00E1tico de Vietnam.',
            'cv.skills.heading': 'Habilidades',
            'cv.info.heading': 'Informaci\u00F3n',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F EXPERIENCIA LABORAL',
            'cv.work.period': '\uD83D\uDCC5 05/2022 \u2013 Actualidad',
            'cv.work.desc': 'Aprendizaje proactivo y mejora constante en programaci\u00F3n investigando y creando peque\u00F1os proyectos de juegos. Experiencia con Asset Store, Unity Editor y sistemas b\u00E1sicos de jugabilidad.',
            'cv.edu.heading': '\uD83C\uDF93 EDUCACI\u00D3N',
            'cv.edu.school': 'Universidad de Can Tho',
            'cv.edu.major': 'Ciencias de la Computaci\u00F3n',
            'cv.edu.desc': 'Formaci\u00F3n s\u00F3lida en programaci\u00F3n, inteligencia artificial (IA), algoritmos, bases de datos, resoluci\u00F3n de problemas, pensamiento l\u00F3gico y trabajo en equipo.',
            'cv.hobbies.heading': '\uD83C\uDFAE AFICIONES',
            'cv.hobbies.desc': 'Apasionado por los videojuegos, especialmente RPG y AAA, el f\u00FAtbol y el proceso completo de creaci\u00F3n de un videojuego desde la idea hasta el producto final.',

            'contact.meta.title': 'Contactar con Long Gil Studio | Huynh Long Gil',
            'contact.meta.desc': 'Contacta con Long Gil Studio para colaboraciones, consultas profesionales o comentarios sobre GilongWorld.',
            'contact.h1': 'Contactar con Long Gil Studio',
            'contact.heading': 'Contacto',
            'contact.subject.label': 'Asunto',
            'contact.subject.personal': 'Personal',
            'contact.subject.public': 'P\u00FAblico',
            'contact.subject.work': 'Trabajo',
            'contact.subject.game': 'Juego Gilong',
            'contact.subject.feedback': 'Comentarios',
            'contact.subject.other': 'Otro',
            'contact.email.label': 'Correo electr\u00F3nico',
            'contact.message.label': 'Mensaje',
            'contact.time.label': 'Fecha',
            'contact.submit': 'Enviar',
            'contact.direct_email': 'O cont\u00E1ctanos directamente por correo electr\u00F3nico:',
            'contact.alert_mailto': '\u00A1Se est\u00E1 abriendo tu aplicaci\u00F3n de correo predeterminada!',

            'links.meta.title': 'Enlaces \u2014 Long Gil Studio',
            'links.meta.desc': 'Todos los enlaces oficiales de Long Gil Studio \u2014 Steam, Discord, YouTube y redes sociales.',
            'links.tagline': 'Desarrollador AAA Indie (Alone, A lot of bugs, All-in) \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': 'A\u00F1adir a deseados ahora',
            'links.sec.games': '\uD83C\uDFAE Juegos y Tiendas',
            'links.steam_dev': 'P\u00E1gina de desarrollador en Steam',
            'links.sec.web': '\uD83C\uDF10 Web y Blog',
            'links.official_site': 'Web oficial',
            'links.game_page': 'P\u00E1gina de GilongWorld',
            'links.devlog_sub': 'Diario de desarrollo',
            'links.sec.social': '\uD83D\uDCFA V\u00EDdeo y Redes',
            'links.discord_sub': '\u00DAnete a la comunidad',
            'links.sec.pro': '\uD83D\uDCBC Profesional',
            'links.sec.support': '\u2615 Ap\u00F3yanos',
            'links.kofi_sub': 'Inv\u00EDtanos a un caf\u00E9',
            'links.patreon_sub': 'Hazte mecenas',
            'links.back_home': 'Volver al inicio',

            'err404.meta.title': '404 - P\u00E1gina no encontrada | Long Gil Studio',
            'err404.heading': 'P\u00E1gina no encontrada',
            'err404.desc': '\u00A1Vaya! La p\u00E1gina que buscas no existe o ha sido movida.',
            'err404.back_home': 'Volver al inicio',
            'err404.explore_gw': 'Explorar GilongWorld',

            'dev.meta.title': 'Portal para Desarrolladores y Docs API | Long Gil Studio',
            'dev.h1': 'Portal para Desarrolladores y Agent Hub \u2014 Long Gil Studio',
            'dev.intro': 'Bienvenido al Portal oficial para Desarrolladores de <strong>Long Gil Studio</strong>. Integra agentes de IA, scripts y herramientas con nuestra REST API v1, especificaci\u00F3n OpenAPI 3.1, sandbox interactivo y CLI oficial.',
            'dev.callout.tag': '\u2605 T\u00EDtulo insignia \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 Action-RPG Sci-Fi independiente',
            'dev.callout.desc': 'Desarrollado por Long Gil Studio en Vietnam. Apoya nuestra aventura Triple-I en Windows PC (Steam) o consulta metadatos en vivo v\u00EDa <code>GET /v1/projects.json</code>.',
            'dev.s1.title': '1. Gu\u00EDa de inicio r\u00E1pido',
            'dev.s2.title': '2. Autenticaci\u00F3n y Claves API',
            'dev.s3.title': '3. Entorno Sandbox y Explorador API en vivo',
            'dev.s3.run_btn': 'Ejecutar petici\u00F3n Sandbox',
            'dev.s4.title': '4. Herramienta CLI oficial (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. Endpoints API, L\u00EDmites de tasa y Versionado',

            'docs.meta.title': 'Documentaci\u00F3n API y Referencia Agent | Long Gil Studio',
            'docs.h1': 'Documentaci\u00F3n REST API v1 \u2014 Long Gil Studio',
            'docs.intro': 'Referencia completa de la REST API v1 de Long Gil Studio (<code>https://longgilstudio.com/v1</code>), esquema OpenAPI 3.1, autenticaci\u00F3n, cabeceras de l\u00EDmite y CLI. Visita el <a href="/developers" style="color: var(--bs-cyan);">Portal para Desarrolladores (/developers)</a> para el sandbox.',
            'docs.callout.tag': '\u2605 Tienda oficial y Ecosistema para Desarrolladores',
            'docs.callout.title': 'Explora GilongWorld en Steam',
            'docs.callout.desc': 'Apoya el Action-RPG Sci-Fi insignia de Long Gil Studio (<code>app/4615990</code>) en Steam o prueba endpoints en vivo en nuestro Developer Sandbox.',
            'docs.callout.sandbox_btn': 'Sandbox interactivo \u2192',
            'docs.s1.title': 'Autenticaci\u00F3n',
            'docs.s2.title': 'Endpoints y Ejemplos de peticiones',
            'docs.s3.title': 'Cabeceras de L\u00EDmite de tasa y Versionado'
        },

        pl: {
            'banner.home': 'GilongWorld \u2014 Nasze autorskie Sci-Fi Action RPG wkr\u00F3tce na Steam. Dodaj do listy \u017Cycze\u0144!',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 Nasze autorskie Sci-Fi Action RPG wkr\u00F3tce na Steam. Dodaj do listy \u017Cycze\u0144!',
            'banner.dismiss_aria': 'Zamknij powiadomienie',
            'nav.home': 'G\u0142\u00F3wna',
            'nav.about': 'O mnie',
            'nav.blog': 'Blog',
            'nav.contact': 'Kontakt',
            'nav.developers': 'Deweloperzy',
            'nav.api_docs': 'Dok. API',
            'nav.toggle_aria': 'Prze\u0142\u0105cz nawigacj\u0119',
            'footer.cv': 'CV',

            'home.meta.title': 'Long Gil Studio | Tw\u00F3rca gier AAA Indie - GilongWorld',
            'home.meta.desc': "Long Gil Studio to niezale\u017Cne studio z Wietnamu \u0142\u0105cz\u0105ce jako\u015B\u0107 AAA z kreatywno\u015Bci\u0105 indie. Obecnie tworzy gr\u0119 GilongWorld.",
            'home.h1': 'Long Gil Studio \u2014 Tw\u00F3rca gier AAA Indie z Wietnamu',
            'home.hero.welcome': "Witamy w Long Gil Studio! Za\u0142o\u017Cone z ambicj\u0105 \u0142\u0105czenia jako\u015Bci AAA z kreatywno\u015Bci\u0105 indie \u2014 'AAA Indie Game.'",
            'home.showcase.subtitle': 'Sci-Fi Action RPG \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball to gra zr\u0119czno\u015Bciowa, w kt\u00F3rej sterujesz lataj\u0105c\u0105 kul\u0105, zderzasz si\u0119 i unikasz przeszk\u00F3d, aby zdobywa\u0107 punkty.',
            'home.projects.khht.title': 'Plan zaj\u0119\u0107 - Rejestracja',
            'home.projects.khht.desc': 'Aplikacja zaprojektowana, aby pomaga\u0107 studentom w uk\u0142adaniu planu zaj\u0119\u0107 i rejestracji na kursy.',
            'home.projects.cute.desc': 'Urocza gra w chowanego z g\u0142\u00F3wn\u0105 bohaterk\u0105 Query-chan.',
            'home.progress.heading': 'Dziennik post\u0119p\u00F3w GilongWorld',
            'home.progress.release': 'Data premiery',
            'home.progress.status': 'Wkr\u00F3tce na Steam \u00B7 Lista \u017Cycze\u0144 otwarta',
            'home.progress.intro': 'Co zbudowali\u015Bmy w ka\u017Cdym tygodniu, prosto z devloga. Aktualizacja w ka\u017Cdy poniedzia\u0142ek.',
            'home.progress.week': 'Tydzie\u0144',
            'home.progress.more': 'Przeczytaj ca\u0142y devlog \u2192',
            'home.progress.empty': 'Pierwsze wpisy tygodniowe pojawi\u0105 si\u0119 tu wkr\u00F3tce. Do tego czasu \u015Bled\u017A devlog.',
            'home.faq.heading': 'Cz\u0119sto Zadawane Pytania (FAQ)',
            'home.faq.q1': 'Czym jest Long Gil Studio?',
            'home.faq.a1': 'Long Gil Studio to niezale\u017Cne studio gier z Wietnamu za\u0142o\u017Cone przez Huynha Long Gila, kt\u00F3re \u0142\u0105czy jako\u015B\u0107 AAA z kreatywno\u015Bci\u0105 gier Indie.',
            'home.faq.q2': 'Jak\u0105 gr\u0105 jest GilongWorld?',
            'home.faq.a2': 'GilongWorld to wci\u0105gaj\u0105ce Sci-Fi Action RPG. Opanuj alchemi\u0119 i tworzenie mikstur, oswajaj tajemnicze stworzenia i buduj bazy, by przetrwa\u0107.',
            'home.faq.q3': 'Co oznacza \u201EAAA\u201D w AAA Indie Game?',
            'home.faq.a3': 'Z przymru\u017Ceniem oka AAA oznacza:<br>- <b>A</b>lone (Tw\u00F3rca solo)<br>- <b>A</b> Lot of bugs (Mn\u00F3stwo b\u0142\u0119d\u00F3w)<br>- <b>A</b>ll-in',

            'cv.meta.title': 'O Huynh Long Gil | Za\u0142o\u017Cyciel Long Gil Studio',
            'cv.meta.desc': 'Poznaj Huynha Long Gila (Gil Huynh Long), za\u0142o\u017Cyciela Long Gil Studio i tw\u00F3rc\u0119 projektu GilongWorld.',
            'cv.h1': 'Huynh Long Gil \u2014 Za\u0142o\u017Cyciel Long Gil Studio',
            'cv.hero.intro': 'Cze\u015B\u0107! Jestem <strong>Huynh Long Gil</strong>, znany r\u00F3wnie\u017C jako <strong>Gil Huynh Long</strong>. Jestem informatykiem i tw\u00F3rc\u0105 gier z Wietnamu.',
            'cv.skills.heading': 'Umiej\u0119tno\u015Bci',
            'cv.info.heading': 'Informacje',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F DO\u015AWIADCZENIE ZAWODOWE',
            'cv.work.period': '\uD83D\uDCC5 05/2022 \u2013 Obecnie',
            'cv.work.desc': 'Aktywne rozwijanie umiej\u0119tno\u015Bci programistycznych poprzez tworzenie mniejszych projekt\u00F3w gier. Do\u015Bwiadczenie z Asset Store, Unity Editor oraz podstawowymi systemami rozgrywki.',
            'cv.edu.heading': '\uD83C\uDF93 EDUKACJA',
            'cv.edu.school': 'Uniwersytet Can Tho',
            'cv.edu.major': 'Informatyka',
            'cv.edu.desc': 'Solidne podstawy z programowania, sztucznej inteligencji (AI), algorytm\u00F3w, baz danych, a tak\u017Ce rozwi\u0105zywania problem\u00F3w, my\u015Blenia logicznego i pracy zespo\u0142owej.',
            'cv.hobbies.heading': '\uD83C\uDFAE ZAINTERESOWANIA',
            'cv.hobbies.desc': 'Pasjonat gier wideo, zw\u0142aszcza RPG i AAA, pi\u0142ki no\u017Cnej oraz procesu powstawania gier od pomys\u0142u po gotowy produkt.',

            'contact.meta.title': 'Kontakt z Long Gil Studio | Huynh Long Gil',
            'contact.meta.desc': 'Skontaktuj si\u0119 z Long Gil Studio w sprawie wsp\u00F3\u0142pracy, zapyta\u0144 biznesowych lub opinii o GilongWorld.',
            'contact.h1': 'Kontakt z Long Gil Studio',
            'contact.heading': 'Kontakt',
            'contact.subject.label': 'Temat',
            'contact.subject.personal': 'Prywatny',
            'contact.subject.public': 'Publiczny',
            'contact.subject.work': 'Praca',
            'contact.subject.game': 'Gra Gilong',
            'contact.subject.feedback': 'Opinia',
            'contact.subject.other': 'Inny',
            'contact.email.label': 'E-mail',
            'contact.message.label': 'Wiadomo\u015B\u0107',
            'contact.time.label': 'Data',
            'contact.submit': 'Wy\u015Blij',
            'contact.direct_email': 'Lub napisz do nas bezpo\u015Brednio na adres E-mail:',
            'contact.alert_mailto': 'Otwieranie domy\u015Blnej aplikacji pocztowej!',

            'links.meta.title': 'Linki \u2014 Long Gil Studio',
            'links.meta.desc': 'Wszystkie oficjalne linki Long Gil Studio \u2014 Steam, Discord, YouTube i media spo\u0142eczno\u015Bciowe.',
            'links.tagline': 'Tw\u00F3rca AAA Indie (Alone, A lot of bugs, All-in) \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': 'Dodaj do listy \u017Cycze\u0144',
            'links.sec.games': '\uD83C\uDFAE Gry i Sklepy',
            'links.steam_dev': 'Strona tw\u00F3rcy na Steam',
            'links.sec.web': '\uD83C\uDF10 Strona i Blog',
            'links.official_site': 'Oficjalna strona',
            'links.game_page': 'Strona gry GilongWorld',
            'links.devlog_sub': 'Dziennik deweloperski',
            'links.sec.social': '\uD83D\uDCFA Wideo i Spo\u0142eczno\u015B\u0107',
            'links.discord_sub': 'Do\u0142\u0105cz do spo\u0142eczno\u015Bci',
            'links.sec.pro': '\uD83D\uDCBC Zawodowe',
            'links.sec.support': '\u2615 Wesprzyj nas',
            'links.kofi_sub': 'Postaw nam kaw\u0119',
            'links.patreon_sub': 'Zosta\u0144 patronem',
            'links.back_home': 'Wr\u00F3\u0107 na stron\u0119 g\u0142\u00F3wn\u0105',

            'err404.meta.title': '404 - Nie znaleziono strony | Long Gil Studio',
            'err404.heading': 'Nie znaleziono strony',
            'err404.desc': 'Ups! Strona, kt\u00F3rej szukasz, nie istnieje lub zosta\u0142a przeniesiona.',
            'err404.back_home': 'Wr\u00F3\u0107 na g\u0142\u00F3wn\u0105',
            'err404.explore_gw': 'Poznaj GilongWorld',

            'dev.meta.title': 'Portal Deweloper\u00F3w i Dokumentacja API | Long Gil Studio',
            'dev.h1': 'Portal Deweloper\u00F3w i Agent Hub \u2014 Long Gil Studio',
            'dev.intro': 'Witamy w oficjalnym Portalu Deweloper\u00F3w <strong>Long Gil Studio</strong>. Integruj agent\u00F3w AI, skrypty i narz\u0119dzia z naszym REST API v1, specyfikacj\u0105 OpenAPI 3.1, interaktywnym sandboxem oraz oficjalnym CLI.',
            'dev.callout.tag': '\u2605 Flagowy Tytu\u0142 \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 Niezale\u017Cne Sci-Fi Action RPG',
            'dev.callout.desc': 'Stworzone przez Long Gil Studio w Wietnamie. Wesprzyj nasz\u0105 przygod\u0119 Triple-I na Windows PC (Steam) lub pobierz dane przez <code>GET /v1/projects.json</code>.',
            'dev.s1.title': '1. Szybki start',
            'dev.s2.title': '2. Uwierzytelnianie i Klucze API',
            'dev.s3.title': '\u015Arodowisko Sandbox i Eksplorator API',
            'dev.s3.run_btn': 'Uruchom \u017C\u0105danie Sandbox',
            'dev.s4.title': '4. Oficjalne narz\u0119dzie CLI (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. Endpointy API, Limity i Wersjonowanie',

            'docs.meta.title': 'Dokumentacja API i Referencja Agent\u00F3w | Long Gil Studio',
            'docs.h1': 'Dokumentacja REST API v1 \u2014 Long Gil Studio',
            'docs.intro': 'Pe\u0142na dokumentacja REST API v1 Long Gil Studio (<code>https://longgilstudio.com/v1</code>), schematu OpenAPI 3.1, uwierzytelniania, nag\u0142\u00F3wk\u00F3w limit\u00F3w i CLI. Odwied\u017A <a href="/developers" style="color: var(--bs-cyan);">Portal Deweloper\u00F3w (/developers)</a>, aby przetestowa\u0107 sandbox.',
            'docs.callout.tag': '\u2605 Oficjalny Sklep i Ekosystem Deweloper\u00F3w',
            'docs.callout.title': 'Odkryj GilongWorld na Steam',
            'docs.callout.desc': 'Wesprzyj flagowe Sci-Fi Action RPG studia Long Gil Studio (<code>app/4615990</code>) na Steam lub przetestuj endpointy w naszym Developer Sandbox.',
            'docs.callout.sandbox_btn': 'Interaktywny Sandbox \u2192',
            'docs.s1.title': 'Uwierzytelnianie',
            'docs.s2.title': 'Endpointy i Przyk\u0142adowe \u017B\u0105dania',
            'docs.s3.title': 'Nag\u0142\u00F3wki Limit\u00F3w i Wersjonowania'
        },

        'pt-BR': {
            'banner.home': 'GilongWorld \u2014 Nosso Action-RPG Sci-Fi indie est\u00E1 chegando ao Steam. Adicione \u00E0 lista de desejos!',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 Nosso Action-RPG Sci-Fi indie est\u00E1 chegando ao Steam. Adicione \u00E0 lista de desejos!',
            'banner.dismiss_aria': 'Fechar aviso',
            'nav.home': 'In\u00EDcio',
            'nav.about': 'Sobre mim',
            'nav.blog': 'Blog',
            'nav.contact': 'Contato',
            'nav.developers': 'Desenvolvedores',
            'nav.api_docs': 'Docs da API',
            'nav.toggle_aria': 'Alternar navega\u00E7\u00E3o',
            'footer.cv': 'Curr\u00EDculo',

            'home.meta.title': 'Long Gil Studio | Desenvolvedor de Jogos AAA Indie - GilongWorld',
            'home.meta.desc': "Long Gil Studio \u00E9 um est\u00FAdio independente do Vietn\u00E3 que une qualidade AAA \u00E0 criatividade indie. Em desenvolvimento: GilongWorld.",
            'home.h1': 'Long Gil Studio \u2014 Desenvolvedor de Jogos AAA Indie do Vietn\u00E3',
            'home.hero.welcome': "Bem-vindo ao Long Gil Studio! Fundado com a ambi\u00E7\u00E3o de unir qualidade AAA e criatividade indie \u2014 'AAA Indie Game.'",
            'home.showcase.subtitle': 'Action-RPG Sci-Fi \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball \u00E9 um jogo arcade onde voc\u00EA controla uma bola voadora, colide e desvia de obst\u00E1culos para marcar pontos.',
            'home.projects.khht.title': 'Hor\u00E1rio - Matr\u00EDcula em Disciplinas',
            'home.projects.khht.desc': 'Um aplicativo criado para ajudar estudantes universit\u00E1rios a montar grades hor\u00E1rias e realizar matr\u00EDculas.',
            'home.projects.cute.desc': 'Um jogo fofo de esconde-esconde estrelado pela personagem Query-chan.',
            'home.progress.heading': 'Di\u00E1rio de progresso de GilongWorld',
            'home.progress.release': 'Data de lan\u00E7amento',
            'home.progress.status': 'Em breve no Steam \u00B7 Lista de desejos aberta',
            'home.progress.intro': 'O que constru\u00EDmos a cada semana, direto do devlog. Atualizado toda segunda-feira.',
            'home.progress.week': 'Semana',
            'home.progress.more': 'Ler o devlog completo \u2192',
            'home.progress.empty': 'As primeiras entradas semanais aparecer\u00E3o aqui em breve. Enquanto isso, acompanhe o devlog.',
            'home.faq.heading': 'Perguntas Frequentes (FAQ)',
            'home.faq.q1': 'O que \u00E9 o Long Gil Studio?',
            'home.faq.a1': 'Long Gil Studio \u00E9 um est\u00FAdio independente de jogos no Vietn\u00E3 fundado por Huynh Long Gil, com o objetivo de unir qualidade AAA e criatividade indie.',
            'home.faq.q2': 'Que tipo de jogo \u00E9 GilongWorld?',
            'home.faq.a2': 'GilongWorld \u00E9 um Action-RPG Sci-Fi imersivo. Domine a alquimia e a cria\u00E7\u00E3o de po\u00E7\u00F5es, dome criaturas misteriosas e construa bases fortes para sobreviver.',
            'home.faq.q3': 'O que significa "AAA" em AAA Indie Game?',
            'home.faq.a3': 'De forma bem-humorada, AAA significa:<br>- <b>A</b>lone (Desenvolvedor solo)<br>- <b>A</b> Lot of bugs (Muitos bugs)<br>- <b>A</b>ll-in',

            'cv.meta.title': 'Sobre Huynh Long Gil | Fundador do Long Gil Studio',
            'cv.meta.desc': 'Conhe\u00E7a Huynh Long Gil (Gil Huynh Long), fundador do Long Gil Studio e criador de GilongWorld.',
            'cv.h1': 'Huynh Long Gil \u2014 Fundador do Long Gil Studio',
            'cv.hero.intro': 'Ol\u00E1! Eu sou <strong>Huynh Long Gil</strong>, tamb\u00E9m conhecido como <strong>Gil Huynh Long</strong>. Sou cientista da computa\u00E7\u00E3o e desenvolvedor de jogos do Vietn\u00E3.',
            'cv.skills.heading': 'Habilidades',
            'cv.info.heading': 'Informa\u00E7\u00F5es',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F EXPERI\u00CANCIA PROFISSIONAL',
            'cv.work.period': '\uD83D\uDCC5 05/2022 \u2013 Presente',
            'cv.work.desc': 'Aprendizado proativo e evolu\u00E7\u00E3o em programa\u00E7\u00E3o por meio de pesquisa e cria\u00E7\u00E3o de pequenos projetos de jogos. Experi\u00EAncia com Asset Store, Unity Editor e sistemas b\u00E1sicos de gameplay.',
            'cv.edu.heading': '\uD83C\uDF93 FORMA\u00C7\u00C3O',
            'cv.edu.school': 'Universidade de Can Tho',
            'cv.edu.major': 'Ci\u00EAncia da Computa\u00E7\u00E3o',
            'cv.edu.desc': 'Base s\u00F3lida em programa\u00E7\u00E3o, intelig\u00EAncia artificial (IA), algoritmos e bancos de dados, al\u00E9m de resolu\u00E7\u00E3o de problemas, racioc\u00EDnio l\u00F3gico e trabalho em equipe.',
            'cv.hobbies.heading': '\uD83C\uDFAE HOBBIES',
            'cv.hobbies.desc': 'Apaixonado por videogames, especialmente RPG e AAA, futebol e por entender como os jogos s\u00E3o criados do conceito ao produto final.',

            'contact.meta.title': 'Contato Long Gil Studio | Huynh Long Gil',
            'contact.meta.desc': 'Entre em contato com o Long Gil Studio para parcerias, neg\u00F3cios ou feedback sobre GilongWorld.',
            'contact.h1': 'Contato Long Gil Studio',
            'contact.heading': 'Contato',
            'contact.subject.label': 'Assunto',
            'contact.subject.personal': 'Pessoal',
            'contact.subject.public': 'P\u00FAblico',
            'contact.subject.work': 'Trabalho',
            'contact.subject.game': 'Jogo Gilong',
            'contact.subject.feedback': 'Feedback',
            'contact.subject.other': 'Outro',
            'contact.email.label': 'E-mail',
            'contact.message.label': 'Mensagem',
            'contact.time.label': 'Data',
            'contact.submit': 'Enviar',
            'contact.direct_email': 'Ou entre em contato diretamente por E-mail:',
            'contact.alert_mailto': 'Abrindo seu aplicativo de e-mail padr\u00E3o!',

            'links.meta.title': 'Links \u2014 Long Gil Studio',
            'links.meta.desc': 'Todos os links oficiais do Long Gil Studio \u2014 Steam, Discord, YouTube e redes sociais.',
            'links.tagline': 'Desenvolvedor AAA Indie (Alone, A lot of bugs, All-in) \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': 'Adicione \u00E0 lista de desejos',
            'links.sec.games': '\uD83C\uDFAE Jogos e Lojas',
            'links.steam_dev': 'P\u00E1gina de Desenvolvedor Steam',
            'links.sec.web': '\uD83C\uDF10 Site e Blog',
            'links.official_site': 'Site oficial',
            'links.game_page': 'P\u00E1gina de GilongWorld',
            'links.devlog_sub': 'Di\u00E1rio de desenvolvimento',
            'links.sec.social': '\uD83D\uDCFA V\u00EDdeo e Social',
            'links.discord_sub': 'Entre na comunidade',
            'links.sec.pro': '\uD83D\uDCBC Profissional',
            'links.sec.support': '\u2615 Apoie-nos',
            'links.kofi_sub': 'Pague um caf\u00E9 para n\u00F3s',
            'links.patreon_sub': 'Torne-se um apoiador',
            'links.back_home': 'Voltar ao in\u00EDcio',

            'err404.meta.title': '404 - P\u00E1gina n\u00E3o encontrada | Long Gil Studio',
            'err404.heading': 'P\u00E1gina n\u00E3o encontrada',
            'err404.desc': 'Ops! A p\u00E1gina que voc\u00EA procura n\u00E3o existe ou foi movida.',
            'err404.back_home': 'Voltar ao In\u00EDcio',
            'err404.explore_gw': 'Explorar GilongWorld',

            'dev.meta.title': 'Portal de Desenvolvedores e Docs API | Long Gil Studio',
            'dev.h1': 'Portal de Desenvolvedores e Agent Hub \u2014 Long Gil Studio',
            'dev.intro': 'Bem-vindo ao Portal oficial de Desenvolvedores do <strong>Long Gil Studio</strong>. Integre agentes de IA, scripts e ferramentas com nossa REST API v1, especifica\u00E7\u00E3o OpenAPI 3.1, sandbox interativo e CLI oficial.',
            'dev.callout.tag': '\u2605 T\u00EDtulo Principal \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 Action-RPG Sci-Fi independente',
            'dev.callout.desc': 'Feito pelo Long Gil Studio no Vietn\u00E3. Apoie nossa jornada Triple-I no Windows PC (Steam) ou consulte metadados via <code>GET /v1/projects.json</code>.',
            'dev.s1.title': '1. Guia de In\u00EDcio R\u00E1pido',
            'dev.s2.title': '2. Autentica\u00E7\u00E3o e Chaves de API',
            'dev.s3.title': '3. Ambiente Sandbox e Explorador de API',
            'dev.s3.run_btn': 'Executar requisi\u00E7\u00E3o Sandbox',
            'dev.s4.title': '4. Ferramenta CLI Oficial (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. Endpoints da API, Limites de taxa e Versionamento',

            'docs.meta.title': 'Documenta\u00E7\u00E3o da API e Refer\u00EAncia | Long Gil Studio',
            'docs.h1': 'Documenta\u00E7\u00E3o REST API v1 \u2014 Long Gil Studio',
            'docs.intro': 'Refer\u00EAncia completa para a REST API v1 do Long Gil Studio (<code>https://longgilstudio.com/v1</code>), esquema OpenAPI 3.1, autentica\u00E7\u00E3o, cabe\u00E7alhos de limite e CLI. Visite o <a href="/developers" style="color: var(--bs-cyan);">Portal de Desenvolvedores (/developers)</a> para testar o sandbox.',
            'docs.callout.tag': '\u2605 Loja Oficial e Ecossistema Dev',
            'docs.callout.title': 'Explore GilongWorld no Steam',
            'docs.callout.desc': 'Apoie o Action-RPG Sci-Fi principal do Long Gil Studio (<code>app/4615990</code>) no Steam ou teste endpoints no nosso Developer Sandbox.',
            'docs.callout.sandbox_btn': 'Sandbox Interativo \u2192',
            'docs.s1.title': 'Autentica\u00E7\u00E3o',
            'docs.s2.title': 'Endpoints e Exemplos de Requisi\u00E7\u00F5es',
            'docs.s3.title': 'Cabe\u00E7alhos de Limite de Taxa e Vers\u00E3o'
        },

        'pt-PT': {
            'banner.home': 'GilongWorld \u2014 O nosso Action-RPG Sci-Fi independente est\u00E1 a chegar ao Steam. Adicione \u00E0 lista de desejos!',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 O nosso Action-RPG Sci-Fi independente est\u00E1 a chegar ao Steam. Adicione \u00E0 lista de desejos!',
            'banner.dismiss_aria': 'Fechar an\u00FAncio',
            'nav.home': 'In\u00EDcio',
            'nav.about': 'Sobre mim',
            'nav.blog': 'Blogue',
            'nav.contact': 'Contacto',
            'nav.developers': 'Programadores',
            'nav.api_docs': 'Docs API',
            'nav.toggle_aria': 'Alternar navega\u00E7\u00E3o',
            'footer.cv': 'CV',

            'home.meta.title': 'Long Gil Studio | Programador de Jogos AAA Indie - GilongWorld',
            'home.meta.desc': 'Long Gil Studio \u00E9 um est\u00FAdio independente do Vietname dedicado a unir qualidade AAA e criatividade indie. Em desenvolvimento: GilongWorld.',
            'home.h1': 'Long Gil Studio \u2014 Programador de Jogos AAA Indie do Vietname',
            'home.hero.welcome': "Bem-vindo ao Long Gil Studio! Fundado com a ambi\u00E7\u00E3o de combinar qualidade AAA com criatividade indie \u2014 'AAA Indie Game.'",
            'home.showcase.subtitle': 'Action-RPG Sci-Fi \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball \u00E9 um videojogo em que controlas uma bola voadora, colides e desvias de obst\u00E1culos para somar pontos.',
            'home.projects.khht.title': 'Hor\u00E1rio - Inscri\u00E7\u00E3o em Unidades',
            'home.projects.khht.desc': 'Uma aplica\u00E7\u00E3o concebida para auxiliar estudantes universit\u00E1rios na cria\u00E7\u00E3o de hor\u00E1rios e inscri\u00E7\u00F5es.',
            'home.projects.cute.desc': 'Um jogo ador\u00E1vel das escondidas protagonizado por Query-chan.',
            'home.progress.heading': 'Di\u00E1rio de progresso de GilongWorld',
            'home.progress.release': 'Data de lan\u00E7amento',
            'home.progress.status': 'Em breve no Steam \u00B7 Lista de desejos aberta',
            'home.progress.intro': 'O que constru\u00EDmos em cada semana, diretamente do devlog. Atualizado todas as segundas-feiras.',
            'home.progress.week': 'Semana',
            'home.progress.more': 'Ler o devlog completo \u2192',
            'home.progress.empty': 'As primeiras entradas semanais v\u00E3o aparecer aqui em breve. Entretanto, acompanhe o devlog.',
            'home.faq.heading': 'Perguntas Frequentes (FAQ)',
            'home.faq.q1': 'O que \u00E9 o Long Gil Studio?',
            'home.faq.a1': 'Long Gil Studio \u00E9 um est\u00FAdio independente no Vietname fundado por Huynh Long Gil, com o prop\u00F3sito de unir qualidade AAA e criatividade indie.',
            'home.faq.q2': 'Que tipo de jogo \u00E9 o GilongWorld?',
            'home.faq.a2': 'GilongWorld \u00E9 um Action-RPG Sci-Fi imersivo. Domina a alquimia e a prepara\u00E7\u00E3o de po\u00E7\u00F5es, domestica criaturas misteriosas e constr\u00F3i bases para sobreviver.',
            'home.faq.q3': 'O que significa "AAA" em AAA Indie Game?',
            'home.faq.a3': 'De forma bem-disposta, AAA significa:<br>- <b>A</b>lone (Programador a solo)<br>- <b>A</b> Lot of bugs (Muitos bugs)<br>- <b>A</b>ll-in',

            'cv.meta.title': 'Sobre Huynh Long Gil | Fundador do Long Gil Studio',
            'cv.meta.desc': 'Conhece Huynh Long Gil (Gil Huynh Long), fundador do Long Gil Studio e criador de GilongWorld.',
            'cv.h1': 'Huynh Long Gil \u2014 Fundador do Long Gil Studio',
            'cv.hero.intro': 'Ol\u00E1! Sou o <strong>Huynh Long Gil</strong>, tamb\u00E9m conhecido por <strong>Gil Huynh Long</strong>. Sou inform\u00E1tico e programador de videojogos do Vietname.',
            'cv.skills.heading': 'Compet\u00EAncias',
            'cv.info.heading': 'Informa\u00E7\u00F5es',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F EXPERI\u00CANCIA PROFISSIONAL',
            'cv.work.period': '\uD83D\uDCC5 05/2022 \u2013 Presente',
            'cv.work.desc': 'Aprendizagem ativa e aperfei\u00E7oamento de programa\u00E7\u00E3o atrav\u00E9s da investiga\u00E7\u00E3o e desenvolvimento de pequenos projetos de jogos. Experi\u00EAncia com Asset Store, Unity Editor e sistemas b\u00E1sicos.',
            'cv.edu.heading': '\uD83C\uDF93 EDUCA\u00C7\u00C3O',
            'cv.edu.school': 'Universidade de Can Tho',
            'cv.edu.major': 'Ci\u00EAncias da Computa\u00E7\u00E3o',
            'cv.edu.desc': 'S\u00F3lidos conhecimentos em programa\u00E7\u00E3o, intelig\u00EAncia artificial (IA), algoritmos e bases de dados, al\u00E9m de resolu\u00E7\u00E3o de problemas, pensamento l\u00F3gico e trabalho em equipa.',
            'cv.hobbies.heading': '\uD83C\uDFAE PASSATEMPOS',
            'cv.hobbies.desc': 'Entusiasta de videojogos, em particular RPG e AAA, futebol e de compreender como um jogo nasce do conceito at\u00E9 ao produto final.',

            'contact.meta.title': 'Contactar Long Gil Studio | Huynh Long Gil',
            'contact.meta.desc': 'Contacte o Long Gil Studio para colabora\u00E7\u00F5es, assuntos profissionais ou coment\u00E1rios sobre GilongWorld.',
            'contact.h1': 'Contactar Long Gil Studio',
            'contact.heading': 'Contacto',
            'contact.subject.label': 'Assunto',
            'contact.subject.personal': 'Pessoal',
            'contact.subject.public': 'P\u00FAblico',
            'contact.subject.work': 'Trabalho',
            'contact.subject.game': 'Jogo Gilong',
            'contact.subject.feedback': 'Coment\u00E1rios',
            'contact.subject.other': 'Outro',
            'contact.email.label': 'E-mail',
            'contact.message.label': 'Mensagem',
            'contact.time.label': 'Data',
            'contact.submit': 'Enviar',
            'contact.direct_email': 'Ou contacte-nos diretamente por E-mail:',
            'contact.alert_mailto': 'A abrir a sua aplica\u00E7\u00E3o de correio predefinida!',

            'links.meta.title': 'Liga\u00E7\u00F5es \u2014 Long Gil Studio',
            'links.meta.desc': 'Todas as liga\u00E7\u00F5es oficiais do Long Gil Studio \u2014 Steam, Discord, YouTube e redes sociais.',
            'links.tagline': 'Programador AAA Indie (Alone, A lot of bugs, All-in) \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': 'Adicionar \u00E0 lista de desejos',
            'links.sec.games': '\uD83C\uDFAE Jogos e Lojas',
            'links.steam_dev': 'P\u00E1gina de Programador Steam',
            'links.sec.web': '\uD83C\uDF10 Site e Blogue',
            'links.official_site': 'Site oficial',
            'links.game_page': 'P\u00E1gina de GilongWorld',
            'links.devlog_sub': 'Di\u00E1rio de desenvolvimento',
            'links.sec.social': '\uD83D\uDCFA V\u00EDdeo e Social',
            'links.discord_sub': 'Junte-se \u00E0 comunidade',
            'links.sec.pro': '\uD83D\uDCBC Profissional',
            'links.sec.support': '\u2615 Apoie-nos',
            'links.kofi_sub': 'Ofere\u00E7a-nos um caf\u00E9',
            'links.patreon_sub': 'Torne-se apoiante',
            'links.back_home': 'Voltar \u00E0 p\u00E1gina inicial',

            'err404.meta.title': '404 - P\u00E1gina n\u00E3o encontrada | Long Gil Studio',
            'err404.heading': 'P\u00E1gina n\u00E3o encontrada',
            'err404.desc': 'Ups! A p\u00E1gina que procura n\u00E3o existe ou foi movida.',
            'err404.back_home': 'Voltar ao In\u00EDcio',
            'err404.explore_gw': 'Explorar GilongWorld',

            'dev.meta.title': 'Portal de Programadores e Docs API | Long Gil Studio',
            'dev.h1': 'Portal de Programadores e Agent Hub \u2014 Long Gil Studio',
            'dev.intro': 'Bem-vindo ao Portal oficial de Programadores do <strong>Long Gil Studio</strong>. Integre agentes de IA, scripts e ferramentas com a nossa REST API v1, especifica\u00E7\u00E3o OpenAPI 3.1, sandbox interativa e CLI oficial.',
            'dev.callout.tag': '\u2605 T\u00EDtulo Principal \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 Action-RPG Sci-Fi independente',
            'dev.callout.desc': 'Desenvolvido pelo Long Gil Studio no Vietname. Apoie a nossa jornada Triple-I no Windows PC (Steam) ou consulte metadados via <code>GET /v1/projects.json</code>.',
            'dev.s1.title': '1. Guia de In\u00EDcio R\u00E1pido',
            'dev.s2.title': '2. Autentica\u00E7\u00E3o e Chaves de API',
            'dev.s3.title': '3. Ambiente Sandbox e Explorador de API',
            'dev.s3.run_btn': 'Executar pedido Sandbox',
            'dev.s4.title': '4. Ferramenta CLI Oficial (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. Endpoints da API, Limites e Versionamento',

            'docs.meta.title': 'Documenta\u00E7\u00E3o da API e Refer\u00EAncia | Long Gil Studio',
            'docs.h1': 'Documenta\u00E7\u00E3o REST API v1 \u2014 Long Gil Studio',
            'docs.intro': 'Refer\u00EAncia completa da REST API v1 do Long Gil Studio (<code>https://longgilstudio.com/v1</code>), esquema OpenAPI 3.1, autentica\u00E7\u00E3o, cabe\u00E7alhos de limite e CLI. Visite o <a href="/developers" style="color: var(--bs-cyan);">Portal de Programadores (/developers)</a> para a sandbox.',
            'docs.callout.tag': '\u2605 Loja Oficial e Ecossistema Dev',
            'docs.callout.title': 'Explore o GilongWorld no Steam',
            'docs.callout.desc': 'Apoie o Action-RPG Sci-Fi principal do Long Gil Studio (<code>app/4615990</code>) no Steam ou teste endpoints na nossa Developer Sandbox.',
            'docs.callout.sandbox_btn': 'Sandbox Interativa \u2192',
            'docs.s1.title': 'Autentica\u00E7\u00E3o',
            'docs.s2.title': 'Endpoints e Exemplos de Pedidos',
            'docs.s3.title': 'Cabe\u00E7alhos de Limite e Vers\u00E3o'
        },

        ko: {
            'banner.home': 'GilongWorld \u2014 \uC6B0\uB9AC\uC758 SF \uC561\uC158 RPG\uAC00 Steam\uC5D0 \uACE7 \uCD9C\uC2DC\uB429\uB2C8\uB2E4. \uC9C0\uAE08 \uCC1C\uD558\uC138\uC694!',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 \uC6B0\uB9AC\uC758 SF \uC561\uC158 RPG\uAC00 Steam\uC5D0 \uACE7 \uCD9C\uC2DC\uB429\uB2C8\uB2E4. \uC9C0\uAE08 \uCC1C\uD558\uC138\uC694!',
            'banner.dismiss_aria': '\uACF5\uC9C0 \uB2EB\uAE30',
            'nav.home': '\uD648',
            'nav.about': '\uC18C\uAC1C',
            'nav.blog': '\uBE14\uB85C\uADF8',
            'nav.contact': '\uBB38\uC758',
            'nav.developers': '\uAC1C\uBC1C\uC790',
            'nav.api_docs': 'API \uBB38\uC11C',
            'nav.toggle_aria': '\uBA54\uB274 \uC5F4\uAE30/\uB2EB\uAE30',
            'footer.cv': '\uC774\uB825\uC11C',

            'home.meta.title': 'Long Gil Studio | AAA \uC778\uB514 \uAC8C\uC784 \uAC1C\uBC1C\uC0AC - GilongWorld',
            'home.meta.desc': 'Long Gil Studio\uB294 AAA\uAE09 \uD488\uC9C8\uACFC \uC778\uB514\uC758 \uCC3D\uC758\uC131\uC744 \uACB0\uD569\uD558\uB294 \uBCA0\uD2B8\uB0A8 \uB3C5\uB9BD \uAC8C\uC784 \uC2A4\uD29C\uB514\uC624\uC785\uB2C8\uB2E4. \uD604\uC7AC GilongWorld\uB97C \uAC1C\uBC1C \uC911\uC785\uB2C8\uB2E4.',
            'home.h1': 'Long Gil Studio \u2014 \uBCA0\uD2B8\uB0A8 AAA \uC778\uB514 \uAC8C\uC784 \uAC1C\uBC1C\uC0AC',
            'home.hero.welcome': "Long Gil Studio\uC5D0 \uC624\uC2E0 \uAC83\uC744 \uD658\uC601\uD569\uB2C8\uB2E4! AAA \uD488\uC9C8\uACFC \uC778\uB514\uC758 \uCC3D\uC758\uC131\uC744 \uACB0\uD569\uD55C 'AAA \uC778\uB514 \uAC8C\uC784'\uC744 \uAC1C\uBC1C\uD569\uB2C8\uB2E4.",
            'home.showcase.subtitle': 'SF \uC561\uC158 RPG \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball\uC740 \uB0A0\uC544\uB2E4\uB2C8\uB294 \uACF5\uC744 \uC870\uC885\uD558\uC5EC \uCDA9\uB3CC\uD558\uACE0 \uC7A5\uC560\uBB3C\uC744 \uD53C\uD558\uBA70 \uC810\uC218\uB97C \uC5BB\uB294 \uC544\uCF00\uC774\uB4DC \uAC8C\uC784\uC785\uB2C8\uB2E4.',
            'home.projects.khht.title': '\uC2DC\uAC04\uD45C - \uC218\uAC15 \uC2E0\uCCAD',
            'home.projects.khht.desc': '\uB300\uD559\uC0DD\uB4E4\uC774 \uAC15\uC758 \uC2DC\uAC04\uD45C\uB97C \uC9DC\uACE0 \uC218\uAC15 \uC2E0\uCCAD\uC744 \uAD00\uB9AC\uD560 \uC218 \uC788\uB3C4\uB85D \uB3C4\uC640\uC8FC\uB294 \uC571\uC785\uB2C8\uB2E4.',
            'home.projects.cute.desc': '\uC8FC\uC778\uACF5 Query-chan\uACFC \uD568\uAED8\uD558\uB294 \uADC0\uC5EC\uC6B4 \uC228\uBC14\uAF2D\uC9C8 \uAC8C\uC784\uC785\uB2C8\uB2E4.',
            'home.progress.heading': 'GilongWorld \uAC1C\uBC1C \uC9C4\uD589 \uC77C\uC9C0',
            'home.progress.release': '\uCD9C\uC2DC\uC77C',
            'home.progress.status': 'Steam \uCD9C\uC2DC \uC608\uC815 \u00B7 \uC704\uC2DC\uB9AC\uC2A4\uD2B8 \uC624\uD508',
            'home.progress.intro': '\uB9E4\uC8FC \uB9CC\uB4E0 \uAC83\uB4E4\uC744 \uB370\uBE0C\uB85C\uADF8\uC5D0\uC11C \uBC14\uB85C \uAC00\uC838\uC635\uB2C8\uB2E4. \uB9E4\uC8FC \uC6D4\uC694\uC77C \uC5C5\uB370\uC774\uD2B8.',
            'home.progress.week': '\uC8FC\uCC28',
            'home.progress.more': '\uB370\uBE0C\uB85C\uADF8 \uC804\uCCB4 \uBCF4\uAE30 \u2192',
            'home.progress.empty': '\uCCAB \uC8FC\uAC04 \uAE30\uB85D\uC774 \uACE7 \uC5EC\uAE30\uC5D0 \uD45C\uC2DC\uB429\uB2C8\uB2E4. \uADF8\uB3D9\uC548 \uB370\uBE0C\uB85C\uADF8\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.',
            'home.faq.heading': '\uC790\uC8FC \uBB3B\uB294 \uC9C8\uBB38 (FAQ)',
            'home.faq.q1': 'Long Gil Studio\uB294 \uC5B4\uB5A4 \uACF3\uC778\uAC00\uC694?',
            'home.faq.a1': 'Long Gil Studio\uB294 Huynh Long Gil\uC774 \uC124\uB9BD\uD55C \uBCA0\uD2B8\uB0A8\uC758 \uC778\uB514 \uAC8C\uC784 \uC2A4\uD29C\uB514\uC624\uB85C, \uC778\uB514 \uAC8C\uC784\uC758 \uCC3D\uC758\uC131\uC5D0 AAA \uD488\uC9C8\uC744 \uACB0\uD569\uD558\uB294 \uAC83\uC744 \uBAA9\uD45C\uB85C \uD569\uB2C8\uB2E4.',
            'home.faq.q2': 'GilongWorld\uB294 \uC5B4\uB5A4 \uAC8C\uC784\uC778\uAC00\uC694?',
            'home.faq.a2': 'GilongWorld\uB294 \uBAB0\uC785\uAC10 \uB118\uCE58\uB294 SF \uC561\uC158 RPG\uC785\uB2C8\uB2E4. \uC5F0\uAE08\uC220\uACFC \uBB3C\uC57D \uC81C\uC870\uB97C \uC775\uD788\uACE0, \uC2E0\uBE44\uD55C \uC0DD\uBB3C\uC744 \uAE38\uB4E4\uC774\uBA70, \uAC70\uC810\uC744 \uAC74\uC124\uD574 \uC0DD\uC874\uD558\uC138\uC694.',
            'home.faq.q3': 'AAA Indie Game\uC5D0\uC11C "AAA"\uB294 \uBB34\uC5C7\uC744 \uC758\uBBF8\uD558\uB098\uC694?',
            'home.faq.a3': '\uC720\uBA38\uB7EC\uC2A4\uD558\uAC8C \uD480\uC774\uD558\uBA74 AAA\uB294 \uB2E4\uC74C\uC744 \uB73B\uD569\uB2C8\uB2E4:<br>- <b>A</b>lone (1\uC778 \uAC1C\uBC1C)<br>- <b>A</b> Lot of bugs (\uC218\uB9CE\uC740 \uBC84\uADF8)<br>- <b>A</b>ll-in',

            'cv.meta.title': 'Huynh Long Gil \uC18C\uAC1C | Long Gil Studio \uC124\uB9BD\uC790',
            'cv.meta.desc': 'Long Gil Studio \uC124\uB9BD\uC790\uC774\uC790 GilongWorld \uAC1C\uBC1C\uC790 Huynh Long Gil(Gil Huynh Long)\uC744 \uB9CC\uB098\uBCF4\uC138\uC694.',
            'cv.h1': 'Huynh Long Gil \u2014 Long Gil Studio \uC124\uB9BD\uC790',
            'cv.hero.intro': '\uC548\uB155\uD558\uC138\uC694! \uBCA0\uD2B8\uB0A8\uC758 \uCEF4\uD4E8\uD130 \uACFC\uD559\uC790 \uBC0F \uAC8C\uC784 \uAC1C\uBC1C\uC790 <strong>Huynh Long Gil</strong>(<strong>Gil Huynh Long</strong>)\uC785\uB2C8\uB2E4.',
            'cv.skills.heading': '\uAE30\uC220',
            'cv.info.heading': '\uC815\uBCF4',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F \uACBD\uB825',
            'cv.work.period': '\uD83D\uDCC5 05/2022 \u2013 \uD604\uC7AC',
            'cv.work.desc': '\uC18C\uADDC\uBAA8 \uAC8C\uC784 \uD504\uB85C\uC81D\uD2B8 \uC5F0\uAD6C \uBC0F \uAC1C\uBC1C\uC744 \uD1B5\uD574 \uD504\uB85C\uADF8\uB798\uBC0D \uC5ED\uB7C9\uC744 \uAFB8\uC900\uD788 \uB192\uC5EC\uC654\uC2B5\uB2C8\uB2E4. Asset Store, Unity Editor \uBC0F \uAE30\uBCF8 \uAC8C\uC784\uD50C\uB808\uC774 \uC2DC\uC2A4\uD15C \uACBD\uD5D8\uC744 \uBCF4\uC720\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4.',
            'cv.edu.heading': '\uD83C\uDF93 \uD559\uB825',
            'cv.edu.school': '\uCE94\uD130 \uB300\uD559\uAD50',
            'cv.edu.major': '\uCEF4\uD4E8\uD130\uACF5\uD559',
            'cv.edu.desc': '\uD504\uB85C\uADF8\uB798\uBC0D, \uC778\uACF5\uC9C0\uB2A5(AI), \uC54C\uACE0\uB9AC\uC998, \uB370\uC774\uD130\uBCA0\uC774\uC2A4\uC758 \uAE30\uCD08 \uC9C0\uC2DD\uACFC \uBB38\uC81C \uD574\uACB0, \uB17C\uB9AC\uC801 \uC0AC\uACE0, \uD300\uC6CC\uD06C \uC5ED\uB7C9\uC744 \uAC16\uCD94\uC5C8\uC2B5\uB2C8\uB2E4.',
            'cv.hobbies.heading': '\uD83C\uDFAE \uCDE8\uBBF8',
            'cv.hobbies.desc': 'RPG\uC640 AAA \uC7A5\uB974 \uAC8C\uC784 \uD50C\uB808\uC774, \uCD95\uAD6C, \uADF8\uB9AC\uACE0 \uC544\uC774\uB514\uC5B4\uBD80\uD130 \uC644\uC131\uD488\uAE4C\uC9C0 \uAC8C\uC784\uC774 \uB9CC\uB4E4\uC5B4\uC9C0\uB294 \uACFC\uC815\uC744 \uD0D0\uAD6C\uD558\uB294 \uAC83\uC744 \uC88B\uC544\uD569\uB2C8\uB2E4.',

            'contact.meta.title': 'Long Gil Studio \uBB38\uC758 | Huynh Long Gil',
            'contact.meta.desc': '\uAC8C\uC784 \uAC1C\uBC1C \uD611\uC5C5, \uBE44\uC988\uB2C8\uC2A4 \uBB38\uC758 \uB610\uB294 GilongWorld \uD53C\uB4DC\uBC31\uC744 \uBCF4\uB0B4\uC8FC\uC138\uC694.',
            'contact.h1': 'Long Gil Studio \uBB38\uC758',
            'contact.heading': '\uBB38\uC758\uD558\uAE30',
            'contact.subject.label': '\uC81C\uBAA9',
            'contact.subject.personal': '\uAC1C\uC778',
            'contact.subject.public': '\uC77C\uBC18',
            'contact.subject.work': '\uC5C5\uBB34',
            'contact.subject.game': 'Gilong \uAC8C\uC784',
            'contact.subject.feedback': '\uD53C\uB4DC\uBC31',
            'contact.subject.other': '\uAE30\uD0C0',
            'contact.email.label': '\uC774\uBA54\uC77C',
            'contact.message.label': '\uB0B4\uC6A9',
            'contact.time.label': '\uB0A0\uC9DC',
            'contact.submit': '\uBCF4\uB0B4\uAE30',
            'contact.direct_email': '\uB610\uB294 \uC774\uBA54\uC77C\uB85C \uC9C1\uC811 \uBB38\uC758\uD558\uC138\uC694:',
            'contact.alert_mailto': '\uAE30\uBCF8 \uBA54\uC77C \uC571\uC5D0\uC11C \uC774\uBA54\uC77C\uC744 \uC5EC\uB294 \uC911\uC785\uB2C8\uB2E4!',

            'links.meta.title': '\uB9C1\uD06C \u2014 Long Gil Studio',
            'links.meta.desc': 'Long Gil Studio \uACF5\uC2DD \uB9C1\uD06C \uBAA8\uC74C \u2014 Steam, Discord, YouTube \uBC0F \uC18C\uC15C \uBBF8\uB514\uC5B4.',
            'links.tagline': 'AAA (Alone, A lot of bugs, All-in) \uC778\uB514 \uAC8C\uC784 \uAC1C\uBC1C\uC0AC \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': '\uC9C0\uAE08 \uCC1C\uD558\uAE30 \uCD94\uAC00',
            'links.sec.games': '\uD83C\uDFAE \uAC8C\uC784 & \uC2A4\uD1A0\uC5B4',
            'links.steam_dev': 'Steam \uAC1C\uBC1C\uC790 \uD398\uC774\uC9C0',
            'links.sec.web': '\uD83C\uDF10 \uC6F9\uC0AC\uC774\uD2B8 & \uBE14\uB85C\uADF8',
            'links.official_site': '\uACF5\uC2DD \uC6F9\uC0AC\uC774\uD2B8',
            'links.game_page': 'GilongWorld \uAC8C\uC784 \uD398\uC774\uC9C0',
            'links.devlog_sub': '\uAC8C\uC784 \uAC1C\uBC1C \uC77C\uC9C0',
            'links.sec.social': '\uD83D\uDCFA \uC601\uC0C1 & \uC18C\uC15C',
            'links.discord_sub': '\uCEE4\uBBA4\uB2C8\uD2F0 \uCC38\uC5EC\uD558\uAE30',
            'links.sec.pro': '\uD83D\uDCBC \uD504\uB85C\uD398\uC154\uB110',
            'links.sec.support': '\u2615 \uD6C4\uC6D0\uD558\uAE30',
            'links.kofi_sub': '\uCEE4\uD53C \uD55C \uC794 \uD6C4\uC6D0\uD558\uAE30',
            'links.patreon_sub': '\uD6C4\uC6D0\uC790\uAC00 \uB418\uC5B4\uC8FC\uC138\uC694',
            'links.back_home': '\uD648\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30',

            'err404.meta.title': '404 - \uD398\uC774\uC9C0\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4 | Long Gil Studio',
            'err404.heading': '\uD398\uC774\uC9C0\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4',
            'err404.desc': '\uC8C4\uC1A1\uD569\uB2C8\uB2E4! \uCC3E\uC73C\uC2DC\uB294 \uD398\uC774\uC9C0\uAC00 \uC874\uC7AC\uD558\uC9C0 \uC54A\uAC70\uB098 \uB2E4\uB978 \uACBD\uB85C\uB85C \uC774\uB3D9\uB418\uC5C8\uC2B5\uB2C8\uB2E4.',
            'err404.back_home': '\uD648\uC73C\uB85C \uAC00\uAE30',
            'err404.explore_gw': 'GilongWorld \uB458\uB7EC\uBCF4\uAE30',

            'dev.meta.title': '\uAC1C\uBC1C\uC790 \uD3EC\uD138 & API \uBB38\uC11C | Long Gil Studio',
            'dev.h1': 'Long Gil Studio \uAC1C\uBC1C\uC790 \uD3EC\uD138 & Agent Hub',
            'dev.intro': '<strong>Long Gil Studio</strong> \uACF5\uC2DD \uAC1C\uBC1C\uC790 \uD3EC\uD138\uC5D0 \uC624\uC2E0 \uAC83\uC744 \uD658\uC601\uD569\uB2C8\uB2E4. REST API v1, OpenAPI 3.1 \uBA85\uC138, \uB300\uD654\uD615 \uC0CC\uB4DC\uBC15\uC2A4 \uBC0F \uACF5\uC2DD CLI \uB3C4\uAD6C\uB85C AI \uC5D0\uC774\uC804\uD2B8\uC640 \uC2A4\uD06C\uB9BD\uD2B8\uB97C \uC5F0\uB3D9\uD558\uC138\uC694.',
            'dev.callout.tag': '\u2605 \uB300\uD45C \uD0C0\uC774\uD2C0 \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 \uBCA0\uD2B8\uB0A8 \uB3C5\uC790 \uAC1C\uBC1C SF \uC561\uC158 RPG',
            'dev.callout.desc': '\uBCA0\uD2B8\uB0A8 Long Gil Studio \uC81C\uC791. Windows PC(Steam)\uC5D0\uC11C Triple-I \uC778\uB514 \uC5EC\uC815\uC744 \uC751\uC6D0\uD558\uAC70\uB098 <code>GET /v1/projects.json</code>\uC73C\uB85C \uBA54\uD0C0\uB370\uC774\uD130\uB97C \uC870\uD68C\uD558\uC138\uC694.',
            'dev.s1.title': '1. \uBE60\uB978 \uC2DC\uC791 \uAC00\uC774\uB4DC',
            'dev.s2.title': '2. \uC778\uC99D \uBC0F API \uD0A4',
            'dev.s3.title': '3. \uC0CC\uB4DC\uBC15\uC2A4 \uD658\uACBD \uBC0F \uC2E4\uC2DC\uAC04 API \uD0D0\uC0C9\uAE30',
            'dev.s3.run_btn': '\uC0CC\uB4DC\uBC15\uC2A4 \uC694\uCCAD \uC2E4\uD589',
            'dev.s4.title': '4. \uACF5\uC2DD CLI \uB3C4\uAD6C (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. API \uC5D4\uB4DC\uD3EC\uC778\uD2B8, \uC694\uCCAD \uC81C\uD55C \uBC0F \uBC84\uC804 \uAD00\uB9AC',

            'docs.meta.title': 'API \uBB38\uC11C & Agent \uB808\uD37C\uB7F0\uC2A4 | Long Gil Studio',
            'docs.h1': 'Long Gil Studio REST API v1 \uBB38\uC11C',
            'docs.intro': 'Long Gil Studio REST API v1(<code>https://longgilstudio.com/v1</code>), OpenAPI 3.1 \uC2A4\uD0A4\uB9C8, \uC778\uC99D, \uC694\uCCAD \uC81C\uD55C \uD5E4\uB354 \uBC0F CLI \uC804\uCCB4 \uB808\uD37C\uB7F0\uC2A4\uC785\uB2C8\uB2E4. \uB300\uD654\uD615 \uC0CC\uB4DC\uBC15\uC2A4\uB294 <a href="/developers" style="color: var(--bs-cyan);">\uAC1C\uBC1C\uC790 \uD3EC\uD138(/developers)</a>\uC744 \uBC29\uBB38\uD558\uC138\uC694.',
            'docs.callout.tag': '\u2605 \uACF5\uC2DD \uC2A4\uD1A0\uC5B4 & \uAC1C\uBC1C\uC790 \uC0DD\uD0DC\uACC4',
            'docs.callout.title': 'Steam\uC5D0\uC11C GilongWorld \uB9CC\uB098\uBCF4\uAE30',
            'docs.callout.desc': 'Long Gil Studio\uC758 \uB300\uD45C SF \uC561\uC158 RPG(<code>app/4615990</code>)\uB97C Steam\uC5D0\uC11C \uC751\uC6D0\uD558\uAC70\uB098 \uAC1C\uBC1C\uC790 \uC0CC\uB4DC\uBC15\uC2A4\uC5D0\uC11C \uC5D4\uB4DC\uD3EC\uC778\uD2B8\uB97C \uD14C\uC2A4\uD2B8\uD558\uC138\uC694.',
            'docs.callout.sandbox_btn': '\uB300\uD654\uD615 \uC0CC\uB4DC\uBC15\uC2A4 \u2192',
            'docs.s1.title': '\uC778\uC99D',
            'docs.s2.title': '\uC5D4\uB4DC\uD3EC\uC778\uD2B8 & \uC608\uC81C \uC694\uCCAD',
            'docs.s3.title': '\uC694\uCCAD \uC81C\uD55C & \uBC84\uC804 \uD5E4\uB354'
        },

        ru: {
            'banner.home': 'GilongWorld \u2014 \u041D\u0430\u0448\u0430 \u0430\u0432\u0442\u043E\u0440\u0441\u043A\u0430\u044F \u043D\u0430\u0443\u0447\u043D\u043E-\u0444\u0430\u043D\u0442\u0430\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F Action-RPG \u0441\u043A\u043E\u0440\u043E \u0432\u044B\u0439\u0434\u0435\u0442 \u0432 Steam. \u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0432 \u0441\u043F\u0438\u0441\u043E\u043A \u0436\u0435\u043B\u0430\u0435\u043C\u043E\u0433\u043E!',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 \u041D\u0430\u0448\u0430 \u0430\u0432\u0442\u043E\u0440\u0441\u043A\u0430\u044F \u043D\u0430\u0443\u0447\u043D\u043E-\u0444\u0430\u043D\u0442\u0430\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F Action-RPG \u0441\u043A\u043E\u0440\u043E \u0432\u044B\u0439\u0434\u0435\u0442 \u0432 Steam. \u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0432 \u0441\u043F\u0438\u0441\u043E\u043A \u0436\u0435\u043B\u0430\u0435\u043C\u043E\u0433\u043E!',
            'banner.dismiss_aria': '\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435',
            'nav.home': '\u0413\u043B\u0430\u0432\u043D\u0430\u044F',
            'nav.about': '\u041E\u0431\u043E \u043C\u043D\u0435',
            'nav.blog': '\u0411\u043B\u043E\u0433',
            'nav.contact': '\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B',
            'nav.developers': '\u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u0430\u043C',
            'nav.api_docs': 'API-\u0434\u043E\u043A\u0438',
            'nav.toggle_aria': '\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E',
            'footer.cv': '\u0420\u0435\u0437\u044E\u043C\u0435',

            'home.meta.title': 'Long Gil Studio | \u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A AAA-\u0438\u043D\u0434\u0438-\u0438\u0433\u0440 - GilongWorld',
            'home.meta.desc': 'Long Gil Studio \u2014 \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u0430\u044F \u0441\u0442\u0443\u0434\u0438\u044F \u0438\u0437 \u0412\u044C\u0435\u0442\u043D\u0430\u043C\u0430, \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u044E\u0449\u0430\u044F AAA-\u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0438 \u0438\u043D\u0434\u0438-\u0442\u0432\u043E\u0440\u0447\u0435\u0441\u0442\u0432\u043E. \u0421\u0435\u0439\u0447\u0430\u0441 \u0432 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0435: GilongWorld.',
            'home.h1': 'Long Gil Studio \u2014 AAA-\u0438\u043D\u0434\u0438-\u0441\u0442\u0443\u0434\u0438\u044F \u0438\u0437 \u0412\u044C\u0435\u0442\u043D\u0430\u043C\u0430',
            'home.hero.welcome': "\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 Long Gil Studio! \u041C\u044B \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u043C \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E AAA \u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u0443 \u0438\u043D\u0434\u0438 \u2014 'AAA Indie Game.'",
            'home.showcase.subtitle': 'Sci-Fi Action RPG \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball \u2014 \u0430\u0440\u043A\u0430\u0434\u0430, \u0433\u0434\u0435 \u0432\u044B \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0435 \u043B\u0435\u0442\u044F\u0449\u0438\u043C \u0448\u0430\u0440\u043E\u043C, \u0441\u0442\u0430\u043B\u043A\u0438\u0432\u0430\u0435\u0442\u0435\u0441\u044C \u0438 \u0443\u043A\u043B\u043E\u043D\u044F\u0435\u0442\u0435\u0441\u044C \u043E\u0442 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0439 \u0440\u0430\u0434\u0438 \u043E\u0447\u043A\u043E\u0432.',
            'home.projects.khht.title': '\u0420\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0438 \u043A\u0443\u0440\u0441\u044B',
            'home.projects.khht.desc': '\u041F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432, \u043F\u043E\u043C\u043E\u0433\u0430\u044E\u0449\u0435\u0435 \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0442\u044C \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0438 \u0437\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B.',
            'home.projects.cute.desc': '\u041C\u0438\u043B\u0430\u044F \u0438\u0433\u0440\u0430 \u0432 \u043F\u0440\u044F\u0442\u043A\u0438 \u0441 \u0433\u043B\u0430\u0432\u043D\u043E\u0439 \u0433\u0435\u0440\u043E\u0438\u043D\u0435\u0439 Query-chan.',
            'home.progress.heading': '\u0416\u0443\u0440\u043D\u0430\u043B \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441\u0430 GilongWorld',
            'home.progress.release': '\u0414\u0430\u0442\u0430 \u0432\u044B\u0445\u043E\u0434\u0430',
            'home.progress.status': '\u0421\u043A\u043E\u0440\u043E \u0432 Steam \u00B7 \u0421\u043F\u0438\u0441\u043E\u043A \u0436\u0435\u043B\u0430\u0435\u043C\u043E\u0433\u043E \u043E\u0442\u043A\u0440\u044B\u0442',
            'home.progress.intro': '\u0427\u0442\u043E \u043C\u044B \u0441\u0434\u0435\u043B\u0430\u043B\u0438 \u0437\u0430 \u043A\u0430\u0436\u0434\u0443\u044E \u043D\u0435\u0434\u0435\u043B\u044E, \u043F\u0440\u044F\u043C\u043E \u0438\u0437 \u0434\u0435\u0432\u043B\u043E\u0433\u0430. \u041E\u0431\u043D\u043E\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043A\u0430\u0436\u0434\u044B\u0439 \u043F\u043E\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u0438\u043A.',
            'home.progress.week': '\u041D\u0435\u0434\u0435\u043B\u044F',
            'home.progress.more': '\u0427\u0438\u0442\u0430\u0442\u044C \u0432\u0435\u0441\u044C \u0434\u0435\u0432\u043B\u043E\u0433 \u2192',
            'home.progress.empty': '\u041F\u0435\u0440\u0432\u044B\u0435 \u0435\u0436\u0435\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u0441\u043A\u043E\u0440\u043E \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C. \u0410 \u043F\u043E\u043A\u0430 \u0441\u043B\u0435\u0434\u0438\u0442\u0435 \u0437\u0430 \u0434\u0435\u0432\u043B\u043E\u0433\u043E\u043C.',
            'home.faq.heading': '\u0427\u0430\u0441\u0442\u044B\u0435 \u0432\u043E\u043F\u0440\u043E\u0441\u044B (FAQ)',
            'home.faq.q1': '\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 Long Gil Studio?',
            'home.faq.a1': 'Long Gil Studio \u2014 \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u0430\u044F \u0441\u0442\u0443\u0434\u0438\u044F \u0432\u043E \u0412\u044C\u0435\u0442\u043D\u0430\u043C\u0435, \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u043D\u0430\u044F Huynh Long Gil, \u0441\u0442\u0440\u0435\u043C\u044F\u0449\u0430\u044F\u0441\u044F \u043F\u0440\u0438\u0432\u043D\u0435\u0441\u0442\u0438 AAA-\u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0432 \u0438\u043D\u0434\u0438-\u0438\u0433\u0440\u044B.',
            'home.faq.q2': '\u0427\u0442\u043E \u0437\u0430 \u0438\u0433\u0440\u0430 GilongWorld?',
            'home.faq.a2': 'GilongWorld \u2014 \u0437\u0430\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u044E\u0449\u0430\u044F Sci-Fi Action-RPG. \u041E\u0441\u0432\u043E\u0439\u0442\u0435 \u0430\u043B\u0445\u0438\u043C\u0438\u044E \u0438 \u0437\u0435\u043B\u044C\u0435\u0432\u0430\u0440\u0435\u043D\u0438\u0435, \u043F\u0440\u0438\u0440\u0443\u0447\u0430\u0439\u0442\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432 \u0438 \u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u0431\u0430\u0437\u044B \u0434\u043B\u044F \u0432\u044B\u0436\u0438\u0432\u0430\u043D\u0438\u044F.',
            'home.faq.q3': '\u0427\u0442\u043E \u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442 \u00ABAAA\u00BB \u0432 AAA Indie Game?',
            'home.faq.a3': '\u0412 \u0448\u0443\u0442\u043A\u0443 AAA \u0440\u0430\u0441\u0448\u0438\u0444\u0440\u043E\u0432\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0442\u0430\u043A:<br>- <b>A</b>lone (\u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u0432 \u043E\u0434\u0438\u043D\u043E\u0447\u043A\u0443)<br>- <b>A</b> Lot of bugs (\u041C\u043D\u043E\u0433\u043E \u0431\u0430\u0433\u043E\u0432)<br>- <b>A</b>ll-in',

            'cv.meta.title': '\u041E Huynh Long Gil | \u041E\u0441\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u044C Long Gil Studio',
            'cv.meta.desc': '\u0423\u0437\u043D\u0430\u0439\u0442\u0435 \u043E Huynh Long Gil (Gil Huynh Long), \u043E\u0441\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u0435 Long Gil Studio \u0438 \u0441\u043E\u0437\u0434\u0430\u0442\u0435\u043B\u0435 GilongWorld.',
            'cv.h1': 'Huynh Long Gil \u2014 \u041E\u0441\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u044C Long Gil Studio',
            'cv.hero.intro': '\u041F\u0440\u0438\u0432\u0435\u0442! \u041C\u0435\u043D\u044F \u0437\u043E\u0432\u0443\u0442 <strong>Huynh Long Gil</strong> (\u0442\u0430\u043A\u0436\u0435 \u0438\u0437\u0432\u0435\u0441\u0442\u0435\u043D \u043A\u0430\u043A <strong>Gil Huynh Long</strong>). \u042F \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A \u0438\u0433\u0440 \u0438 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0438\u0441\u0442 \u0438\u0437 \u0412\u044C\u0435\u0442\u043D\u0430\u043C\u0430.',
            'cv.skills.heading': '\u041D\u0430\u0432\u044B\u043A\u0438',
            'cv.info.heading': '\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F \u041E\u041F\u042B\u0422 \u0420\u0410\u0411\u041E\u0422\u042B',
            'cv.work.period': '\uD83D\uDCC5 05/2022 \u2013 \u041D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0435 \u0432\u0440\u0435\u043C\u044F',
            'cv.work.desc': '\u0410\u043A\u0442\u0438\u0432\u043D\u043E\u0435 \u0438\u0437\u0443\u0447\u0435\u043D\u0438\u0435 \u0438 \u0440\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u043D\u0430\u0432\u044B\u043A\u043E\u0432 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0447\u0435\u0440\u0435\u0437 \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u044B. \u041E\u043F\u044B\u0442 \u0440\u0430\u0431\u043E\u0442\u044B \u0441 Asset Store, Unity Editor \u0438 \u0431\u0430\u0437\u043E\u0432\u044B\u043C\u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u0430\u043C\u0438 \u0433\u0435\u0439\u043C\u043F\u043B\u0435\u044F.',
            'cv.edu.heading': '\uD83C\uDF93 \u041E\u0411\u0420\u0410\u0417\u041E\u0412\u0410\u041D\u0418\u0415',
            'cv.edu.school': '\u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0438\u0442\u0435\u0442 \u041A\u0430\u043D\u0442\u0445\u043E',
            'cv.edu.major': '\u041A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u043D\u044B\u0435 \u043D\u0430\u0443\u043A\u0438',
            'cv.edu.desc': '\u0424\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0437\u043D\u0430\u043D\u0438\u044F \u0432 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0438, \u0438\u0441\u043A\u0443\u0441\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u043C \u0438\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442\u0435 (\u0418\u0418), \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0430\u0445, \u0431\u0430\u0437\u0430\u0445 \u0434\u0430\u043D\u043D\u044B\u0445, \u0430 \u0442\u0430\u043A\u0436\u0435 \u043D\u0430\u0432\u044B\u043A\u0438 \u043B\u043E\u0433\u0438\u043A\u0438 \u0438 \u0440\u0430\u0431\u043E\u0442\u044B \u0432 \u043A\u043E\u043C\u0430\u043D\u0434\u0435.',
            'cv.hobbies.heading': '\uD83C\uDFAE \u0423\u0412\u041B\u0415\u0427\u0415\u041D\u0418\u042F',
            'cv.hobbies.desc': '\u041B\u044E\u0431\u043B\u044E \u0438\u0433\u0440\u0430\u0442\u044C \u0432 \u0438\u0433\u0440\u044B, \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E \u0432 \u0436\u0430\u043D\u0440\u0430\u0445 RPG \u0438 AAA, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0443\u0432\u043B\u0435\u043A\u0430\u044E\u0441\u044C \u0444\u0443\u0442\u0431\u043E\u043B\u043E\u043C \u0438 \u0438\u0437\u0443\u0447\u0430\u044E \u043F\u0440\u043E\u0446\u0435\u0441\u0441 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F \u0438\u0433\u0440 \u043E\u0442 \u0438\u0434\u0435\u0438 \u0434\u043E \u0440\u0435\u043B\u0438\u0437\u0430.',

            'contact.meta.title': '\u0421\u0432\u044F\u0437\u0430\u0442\u044C\u0441\u044F \u0441 Long Gil Studio | Huynh Long Gil',
            'contact.meta.desc': '\u0421\u0432\u044F\u0436\u0438\u0442\u0435\u0441\u044C \u0441 Long Gil Studio \u043F\u043E \u0432\u043E\u043F\u0440\u043E\u0441\u0430\u043C \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u0447\u0435\u0441\u0442\u0432\u0430, \u0434\u0435\u043B\u043E\u0432\u044B\u043C \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F\u043C \u0438\u043B\u0438 \u043E\u0442\u0437\u044B\u0432\u0430\u043C \u043E GilongWorld.',
            'contact.h1': '\u0421\u0432\u044F\u0437\u0430\u0442\u044C\u0441\u044F \u0441 Long Gil Studio',
            'contact.heading': '\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B',
            'contact.subject.label': '\u0422\u0435\u043C\u0430',
            'contact.subject.personal': '\u041B\u0438\u0447\u043D\u043E\u0435',
            'contact.subject.public': '\u041F\u0443\u0431\u043B\u0438\u0447\u043D\u043E\u0435',
            'contact.subject.work': '\u0420\u0430\u0431\u043E\u0442\u0430',
            'contact.subject.game': '\u0418\u0433\u0440\u0430 Gilong',
            'contact.subject.feedback': '\u041E\u0442\u0437\u044B\u0432',
            'contact.subject.other': '\u0414\u0440\u0443\u0433\u043E\u0435',
            'contact.email.label': 'Email',
            'contact.message.label': '\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435',
            'contact.time.label': '\u0414\u0430\u0442\u0430',
            'contact.submit': '\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C',
            'contact.direct_email': '\u0418\u043B\u0438 \u043D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u043D\u0430\u043C \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E \u043D\u0430 Email:',
            'contact.alert_mailto': '\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u043C \u0432\u0430\u0448 \u043F\u043E\u0447\u0442\u043E\u0432\u044B\u0439 \u043A\u043B\u0438\u0435\u043D\u0442!',

            'links.meta.title': '\u0421\u0441\u044B\u043B\u043A\u0438 \u2014 Long Gil Studio',
            'links.meta.desc': '\u0412\u0441\u0435 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0441\u044B\u043B\u043A\u0438 Long Gil Studio \u2014 Steam, Discord, YouTube \u0438 \u0441\u043E\u0446\u0441\u0435\u0442\u0438.',
            'links.tagline': 'AAA (Alone, A lot of bugs, All-in) \u0438\u043D\u0434\u0438-\u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': '\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0432 \u0436\u0435\u043B\u0430\u0435\u043C\u043E\u0435',
            'links.sec.games': '\uD83C\uDFAE \u0418\u0433\u0440\u044B \u0438 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u044B',
            'links.steam_dev': '\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u0430 \u0432 Steam',
            'links.sec.web': '\uD83C\uDF10 \u0421\u0430\u0439\u0442 \u0438 \u0431\u043B\u043E\u0433',
            'links.official_site': '\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0430\u0439\u0442',
            'links.game_page': '\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0438\u0433\u0440\u044B GilongWorld',
            'links.devlog_sub': '\u0414\u043D\u0435\u0432\u043D\u0438\u043A \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0438',
            'links.sec.social': '\uD83D\uDCFA \u0412\u0438\u0434\u0435\u043E \u0438 \u0441\u043E\u0446\u0441\u0435\u0442\u0438',
            'links.discord_sub': '\u041F\u0440\u0438\u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C\u0441\u044F \u043A \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0443',
            'links.sec.pro': '\uD83D\uDCBC \u041F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0435',
            'links.sec.support': '\u2615 \u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u043D\u0430\u0441',
            'links.kofi_sub': '\u0423\u0433\u043E\u0441\u0442\u0438\u0442\u0435 \u043D\u0430\u0441 \u043A\u043E\u0444\u0435',
            'links.patreon_sub': '\u0421\u0442\u0430\u0442\u044C \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044E\u0449\u0438\u043C',
            'links.back_home': '\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E',

            'err404.meta.title': '404 - \u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 | Long Gil Studio',
            'err404.heading': '\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430',
            'err404.desc': '\u0423\u0432\u044B! \u0417\u0430\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u043C\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043D\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442 \u0438\u043B\u0438 \u0431\u044B\u043B\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0430.',
            'err404.back_home': '\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E',
            'err404.explore_gw': '\u0423\u0437\u043D\u0430\u0442\u044C \u043E GilongWorld',

            'dev.meta.title': '\u041F\u043E\u0440\u0442\u0430\u043B \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u043E\u0432 \u0438 API | Long Gil Studio',
            'dev.h1': '\u041F\u043E\u0440\u0442\u0430\u043B \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u043E\u0432 \u0438 Agent Hub \u2014 Long Gil Studio',
            'dev.intro': '\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u043D\u0430 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u043E\u0432 <strong>Long Gil Studio</strong>. \u0418\u043D\u0442\u0435\u0433\u0440\u0438\u0440\u0443\u0439\u0442\u0435 \u0418\u0418-\u0430\u0433\u0435\u043D\u0442\u043E\u0432 \u0438 \u0441\u043A\u0440\u0438\u043F\u0442\u044B \u0447\u0435\u0440\u0435\u0437 REST API v1, OpenAPI 3.1, \u043F\u0435\u0441\u043E\u0447\u043D\u0438\u0446\u0443 \u0438 CLI.',
            'dev.callout.tag': '\u2605 \u0424\u043B\u0430\u0433\u043C\u0430\u043D\u0441\u043A\u0430\u044F \u0438\u0433\u0440\u0430 \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 \u0412\u044C\u0435\u0442\u043D\u0430\u043C\u0441\u043A\u0430\u044F Sci-Fi Action-RPG',
            'dev.callout.desc': '\u0421\u043E\u0437\u0434\u0430\u043D\u043E Long Gil Studio \u0432\u043E \u0412\u044C\u0435\u0442\u043D\u0430\u043C\u0435. \u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0442\u0435 \u043D\u0430\u0448 Triple-I \u043F\u0440\u043E\u0435\u043A\u0442 \u043D\u0430 Windows PC (Steam) \u0438\u043B\u0438 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u0435 \u043C\u0435\u0442\u0430\u0434\u0430\u043D\u043D\u044B\u0435 \u0447\u0435\u0440\u0435\u0437 <code>GET /v1/projects.json</code>.',
            'dev.s1.title': '1. \u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0441\u0442\u0430\u0440\u0442',
            'dev.s2.title': '2. \u0410\u0443\u0442\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044F \u0438 API-\u043A\u043B\u044E\u0447\u0438',
            'dev.s3.title': '3. \u041F\u0435\u0441\u043E\u0447\u043D\u0438\u0446\u0430 \u0438 Live API Explorer',
            'dev.s3.run_btn': '\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441 \u0432 Sandbox',
            'dev.s4.title': '4. \u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 CLI (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. \u042D\u043D\u0434\u043F\u043E\u0438\u043D\u0442\u044B API, \u043B\u0438\u043C\u0438\u0442\u044B \u0438 \u0432\u0435\u0440\u0441\u0438\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435',

            'docs.meta.title': '\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u044F API \u0438 \u0441\u043F\u0440\u0430\u0432\u043A\u0430 | Long Gil Studio',
            'docs.h1': '\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u044F REST API v1 \u2014 Long Gil Studio',
            'docs.intro': '\u041F\u043E\u043B\u043D\u0430\u044F \u0441\u043F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E REST API v1 Long Gil Studio (<code>https://longgilstudio.com/v1</code>), \u0441\u0445\u0435\u043C\u0435 OpenAPI 3.1, \u0430\u0443\u0442\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0438, \u043B\u0438\u043C\u0438\u0442\u0430\u043C \u0438 CLI. \u041F\u0435\u0440\u0435\u0439\u0434\u0438\u0442\u0435 \u043D\u0430 <a href="/developers" style="color: var(--bs-cyan);">\u041F\u043E\u0440\u0442\u0430\u043B \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u043E\u0432 (/developers)</a> \u0434\u043B\u044F \u043F\u0435\u0441\u043E\u0447\u043D\u0438\u0446\u044B.',
            'docs.callout.tag': '\u2605 \u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u043C\u0430\u0433\u0430\u0437\u0438\u043D \u0438 \u044D\u043A\u043E\u0441\u0438\u0441\u0442\u0435\u043C\u0430',
            'docs.callout.title': '\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 GilongWorld \u0432 Steam',
            'docs.callout.desc': '\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0442\u0435 \u0444\u043B\u0430\u0433\u043C\u0430\u043D\u0441\u043A\u0443\u044E Sci-Fi Action-RPG \u043E\u0442 Long Gil Studio (<code>app/4615990</code>) \u0432 Steam \u0438\u043B\u0438 \u043F\u0440\u043E\u0442\u0435\u0441\u0442\u0438\u0440\u0443\u0439\u0442\u0435 API \u0432 \u043F\u0435\u0441\u043E\u0447\u043D\u0438\u0446\u0435.',
            'docs.callout.sandbox_btn': '\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043F\u0435\u0441\u043E\u0447\u043D\u0438\u0446\u0430 \u2192',
            'docs.s1.title': '\u0410\u0443\u0442\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044F',
            'docs.s2.title': '\u042D\u043D\u0434\u043F\u043E\u0438\u043D\u0442\u044B \u0438 \u043F\u0440\u0438\u043C\u0435\u0440\u044B \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432',
            'docs.s3.title': '\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432 \u0438 \u0432\u0435\u0440\u0441\u0438\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F'
        },

        ja: {
            'banner.home': 'GilongWorld \u2014 \u30D9\u30C8\u30CA\u30E0\u767A\u306ESci-Fi\u30A2\u30AF\u30B7\u30E7\u30F3RPG\u304CSteam\u306B\u8FD1\u65E5\u767B\u5834\u3002\u4ECA\u3059\u3050\u30A6\u30A3\u30C3\u30B7\u30E5\u30EA\u30B9\u30C8\u306B\u8FFD\u52A0\uFF01',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 \u30D9\u30C8\u30CA\u30E0\u767A\u306ESci-Fi\u30A2\u30AF\u30B7\u30E7\u30F3RPG\u304CSteam\u306B\u8FD1\u65E5\u767B\u5834\u3002\u4ECA\u3059\u3050\u30A6\u30A3\u30C3\u30B7\u30E5\u30EA\u30B9\u30C8\u306B\u8FFD\u52A0\uFF01',
            'banner.dismiss_aria': '\u304A\u77E5\u3089\u305B\u3092\u9589\u3058\u308B',
            'nav.home': '\u30DB\u30FC\u30E0',
            'nav.about': '\u7D39\u4ECB',
            'nav.blog': '\u30D6\u30ED\u30B0',
            'nav.contact': '\u304A\u554F\u3044\u5408\u308F\u305B',
            'nav.developers': '\u958B\u767A\u8005\u5411\u3051',
            'nav.api_docs': 'API\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8',
            'nav.toggle_aria': '\u30CA\u30D3\u30B2\u30FC\u30B7\u30E7\u30F3\u5207\u66FF',
            'footer.cv': '\u7D4C\u6B74',

            'home.meta.title': 'Long Gil Studio | AAA\u30A4\u30F3\u30C7\u30A3\u30FC\u30B2\u30FC\u30E0\u958B\u767A - GilongWorld',
            'home.meta.desc': 'Long Gil Studio\u306FAAA\u54C1\u8CEA\u3068\u30A4\u30F3\u30C7\u30A3\u30FC\u306E\u5275\u9020\u6027\u3092\u878D\u5408\u3059\u308B\u30D9\u30C8\u30CA\u30E0\u306E\u72EC\u7ACB\u7CFB\u30B2\u30FC\u30E0\u30B9\u30BF\u30B8\u30AA\u3067\u3059\u3002GilongWorld\u3092\u958B\u767A\u4E2D\u3002',
            'home.h1': 'Long Gil Studio \u2014 \u30D9\u30C8\u30CA\u30E0\u306EAAA\u30A4\u30F3\u30C7\u30A3\u30FC\u30B2\u30FC\u30E0\u958B\u767A\u30B9\u30BF\u30B8\u30AA',
            'home.hero.welcome': "Long Gil Studio\u3078\u3088\u3046\u3053\u305D\uFF01AAA\u54C1\u8CEA\u3068\u30A4\u30F3\u30C7\u30A3\u30FC\u306E\u5275\u9020\u6027\u3092\u878D\u5408\u3059\u308B\u300CAAA\u30A4\u30F3\u30C7\u30A3\u30FC\u30B2\u30FC\u30E0\u300D\u3092\u8FFD\u6C42\u3057\u3066\u3044\u307E\u3059\u3002",
            'home.showcase.subtitle': 'Sci-Fi\u30A2\u30AF\u30B7\u30E7\u30F3RPG \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball\u306F\u3001\u7A7A\u98DB\u3076\u30DC\u30FC\u30EB\u3092\u64CD\u4F5C\u3057\u3066\u885D\u7A81\u3084\u969C\u5BB3\u7269\u56DE\u907F\u3067\u30B9\u30B3\u30A2\u3092\u7AF6\u3046\u30A2\u30FC\u30B1\u30FC\u30C9\u30B2\u30FC\u30E0\u3067\u3059\u3002',
            'home.projects.khht.title': '\u6642\u9593\u5272 \u2014 \u5C65\u4FEE\u767B\u9332',
            'home.projects.khht.desc': '\u5B66\u751F\u304C\u8B1B\u7FA9\u306E\u6642\u9593\u5272\u4F5C\u6210\u3084\u5C65\u4FEE\u767B\u9332\u3092\u884C\u3046\u305F\u3081\u306E\u30B5\u30DD\u30FC\u30C8\u30A2\u30D7\u30EA\u3067\u3059\u3002',
            'home.projects.cute.desc': 'Query-chan\u304C\u4E3B\u4EBA\u516C\u306E\u304B\u308F\u3044\u3044\u304B\u304F\u308C\u3093\u307C\u30B2\u30FC\u30E0\u3067\u3059\u3002',
            'home.progress.heading': 'GilongWorld \u958B\u767A\u9032\u6357\u30ED\u30B0',
            'home.progress.release': '\u767A\u58F2\u65E5',
            'home.progress.status': 'Steam\u3067\u8FD1\u65E5\u767B\u5834 \u00B7 \u30A6\u30A3\u30C3\u30B7\u30E5\u30EA\u30B9\u30C8\u53D7\u4ED8\u4E2D',
            'home.progress.intro': '\u6BCE\u9031\u306E\u958B\u767A\u5185\u5BB9\u3092\u30C7\u30D6\u30ED\u30B0\u304B\u3089\u305D\u306E\u307E\u307E\u304A\u5C4A\u3051\u3057\u307E\u3059\u3002\u6BCE\u9031\u6708\u66DC\u65E5\u306B\u66F4\u65B0\u3002',
            'home.progress.week': '\u9031',
            'home.progress.more': '\u30C7\u30D6\u30ED\u30B0\u3092\u3059\u3079\u3066\u8AAD\u3080 \u2192',
            'home.progress.empty': '\u6700\u521D\u306E\u9031\u6B21\u8A18\u9332\u306F\u307E\u3082\u306A\u304F\u3053\u3053\u306B\u8868\u793A\u3055\u308C\u307E\u3059\u3002\u305D\u308C\u307E\u3067\u306F\u30C7\u30D6\u30ED\u30B0\u3092\u3054\u89A7\u304F\u3060\u3055\u3044\u3002',
            'home.faq.heading': '\u3088\u304F\u3042\u308B\u8CEA\u554F (FAQ)',
            'home.faq.q1': 'Long Gil Studio\u3068\u306F\u4F55\u3067\u3059\u304B\uFF1F',
            'home.faq.a1': 'Long Gil Studio\u306FHuynh Long Gil\u304C\u5275\u8A2D\u3057\u305F\u30D9\u30C8\u30CA\u30E0\u306E\u72EC\u7ACB\u7CFB\u30B2\u30FC\u30E0\u30B9\u30BF\u30B8\u30AA\u3067\u3001AAA\u54C1\u8CEA\u3068\u30A4\u30F3\u30C7\u30A3\u30FC\u306E\u5275\u9020\u6027\u306E\u878D\u5408\u3092\u76EE\u6307\u3057\u3066\u3044\u307E\u3059\u3002',
            'home.faq.q2': 'GilongWorld\u306F\u3069\u3093\u306A\u30B2\u30FC\u30E0\u3067\u3059\u304B\uFF1F',
            'home.faq.a2': 'GilongWorld\u306F\u6CA1\u5165\u611F\u3042\u308B\u30B5\u30A4\u30D5\u30A1\u30A4\u30FB\u30A2\u30AF\u30B7\u30E7\u30F3RPG\u3067\u3059\u3002\u932C\u91D1\u8853\u3084\u30DD\u30FC\u30B7\u30E7\u30F3\u8ABF\u5408\u3092\u6975\u3081\u3001\u795E\u79D8\u7684\u306A\u751F\u7269\u3092\u624B\u306A\u305A\u3051\u3001\u62E0\u70B9\u3092\u7BC9\u3044\u3066\u751F\u304D\u6B8B\u308A\u307E\u3057\u3087\u3046\u3002',
            'home.faq.q3': 'AAA Indie Game\u306E\u300CAAA\u300D\u306E\u610F\u5473\u306F\uFF1F',
            'home.faq.a3': '\u30E6\u30FC\u30E2\u30A2\u3092\u8FBC\u3081\u308B\u3068\u6B21\u306E\u901A\u308A\u3067\u3059\uFF1A<br>- <b>A</b>lone (\u30BD\u30ED\u958B\u767A)<br>- <b>A</b> Lot of bugs (\u5927\u91CF\u306E\u30D0\u30B0)<br>- <b>A</b>ll-in',

            'cv.meta.title': 'Huynh Long Gil\u306B\u3064\u3044\u3066 | Long Gil Studio\u5275\u8A2D\u8005',
            'cv.meta.desc': 'Long Gil Studio\u5275\u8A2D\u8005\u304B\u3064GilongWorld\u958B\u767A\u8005\u306EHuynh Long Gil\uFF08Gil Huynh Long\uFF09\u306E\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u3002',
            'cv.h1': 'Huynh Long Gil \u2014 Long Gil Studio \u5275\u8A2D\u8005',
            'cv.hero.intro': '\u3053\u3093\u306B\u3061\u306F\uFF01\u30D9\u30C8\u30CA\u30E0\u306E\u30B3\u30F3\u30D4\u30E5\u30FC\u30BF\u30B5\u30A4\u30A8\u30F3\u30B9\u30FB\u30B2\u30FC\u30E0\u958B\u767A\u8005 <strong>Huynh Long Gil</strong>\uFF08<strong>Gil Huynh Long</strong>\uFF09\u3067\u3059\u3002',
            'cv.skills.heading': '\u30B9\u30AD\u30EB',
            'cv.info.heading': '\u57FA\u672C\u60C5\u5831',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F \u8077\u52D9\u7D4C\u6B74',
            'cv.work.period': '\uD83D\uDCC5 2022/05 \u2013 \u73FE\u5728',
            'cv.work.desc': '\u5C0F\u898F\u6A21\u30B2\u30FC\u30E0\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306E\u7814\u7A76\u3068\u958B\u767A\u3092\u901A\u3058\u3066\u30D7\u30ED\u30B0\u30E9\u30DF\u30F3\u30B0\u6280\u8853\u3092\u78E8\u3044\u3066\u304D\u307E\u3057\u305F\u3002Asset Store\u3001Unity Editor\u3001\u57FA\u672C\u30B2\u30FC\u30E0\u30D7\u30EC\u30A4\u69CB\u7BC9\u306E\u7D4C\u9A13\u304C\u3042\u308A\u307E\u3059\u3002',
            'cv.edu.heading': '\uD83C\uDF93 \u5B66\u6B74',
            'cv.edu.school': '\u30AB\u30F3\u30C8\u30FC\u5927\u5B66',
            'cv.edu.major': '\u30B3\u30F3\u30D4\u30E5\u30FC\u30BF\u30B5\u30A4\u30A8\u30F3\u30B9',
            'cv.edu.desc': '\u30D7\u30ED\u30B0\u30E9\u30DF\u30F3\u30B0\u3001\u4EBA\u5DE5\u77E5\u80FD\uFF08AI\uFF09\u3001\u30A2\u30EB\u30B4\u30EA\u30BA\u30E0\u3001\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9\u306E\u57FA\u790E\u77E5\u8B58\u3068\u3001\u554F\u984C\u89E3\u6C7A\u30FB\u8AD6\u7406\u7684\u601D\u8003\u30FB\u30C1\u30FC\u30E0\u30EF\u30FC\u30AF\u3092\u4FEE\u5F97\u3057\u307E\u3057\u305F\u3002',
            'cv.hobbies.heading': '\uD83C\uDFAE \u8DA3\u5473',
            'cv.hobbies.desc': 'RPG\u3084AAA\u30B2\u30FC\u30E0\u306E\u30D7\u30EC\u30A4\u3001\u30B5\u30C3\u30AB\u30FC\u3001\u305D\u3057\u3066\u30B2\u30FC\u30E0\u304C\u4F01\u753B\u304B\u3089\u5B8C\u6210\u307E\u3067\u3069\u3046\u5236\u4F5C\u3055\u308C\u308B\u304B\u3092\u63A2\u6C42\u3059\u308B\u3053\u3068\u304C\u597D\u304D\u3067\u3059\u3002',

            'contact.meta.title': 'Long Gil Studio \u304A\u554F\u3044\u5408\u308F\u305B | Huynh Long Gil',
            'contact.meta.desc': '\u30B2\u30FC\u30E0\u958B\u767A\u306E\u30B3\u30E9\u30DC\u30EC\u30FC\u30B7\u30E7\u30F3\u3084\u30D3\u30B8\u30CD\u30B9\u306E\u3054\u76F8\u8AC7\u3001GilongWorld\u3078\u306E\u30D5\u30A3\u30FC\u30C9\u30D0\u30C3\u30AF\u306F\u3053\u3061\u3089\u304B\u3089\u3002',
            'contact.h1': 'Long Gil Studio \u304A\u554F\u3044\u5408\u308F\u305B',
            'contact.heading': '\u304A\u554F\u3044\u5408\u308F\u305B',
            'contact.subject.label': '\u4EF6\u540D',
            'contact.subject.personal': '\u500B\u4EBA',
            'contact.subject.public': '\u4E00\u822C',
            'contact.subject.work': '\u304A\u4ED5\u4E8B',
            'contact.subject.game': 'Gilong \u30B2\u30FC\u30E0',
            'contact.subject.feedback': '\u30D5\u30A3\u30FC\u30C9\u30D0\u30C3\u30AF',
            'contact.subject.other': '\u305D\u306E\u4ED6',
            'contact.email.label': '\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9',
            'contact.message.label': '\u30E1\u30C3\u30BB\u30FC\u30B8',
            'contact.time.label': '\u65E5\u4ED8',
            'contact.submit': '\u9001\u4FE1',
            'contact.direct_email': '\u307E\u305F\u306F\u30E1\u30FC\u30EB\u3067\u76F4\u63A5\u304A\u554F\u3044\u5408\u308F\u305B\u304F\u3060\u3055\u3044\uFF1A',
            'contact.alert_mailto': '\u65E2\u5B9A\u306E\u30E1\u30FC\u30EB\u30A2\u30D7\u30EA\u3092\u8D77\u52D5\u3057\u3066\u3044\u307E\u3059\uFF01',

            'links.meta.title': '\u30EA\u30F3\u30AF\u96C6 \u2014 Long Gil Studio',
            'links.meta.desc': 'Long Gil Studio \u516C\u5F0F\u30EA\u30F3\u30AF\u4E00\u89A7 \u2014 Steam\u3001Discord\u3001YouTube\u3001SNS\u306A\u3069\u3002',
            'links.tagline': 'AAA (Alone, A lot of bugs, All-in) \u30A4\u30F3\u30C7\u30A3\u30FC\u30B2\u30FC\u30E0\u958B\u767A\u8005 \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': '\u4ECA\u3059\u3050\u30A6\u30A3\u30C3\u30B7\u30E5\u30EA\u30B9\u30C8\u3078',
            'links.sec.games': '\uD83C\uDFAE \u30B2\u30FC\u30E0\uFF06\u30B9\u30C8\u30A2',
            'links.steam_dev': 'Steam \u958B\u767A\u8005\u30DA\u30FC\u30B8',
            'links.sec.web': '\uD83C\uDF10 Web\u30B5\u30A4\u30C8\uFF06\u30D6\u30ED\u30B0',
            'links.official_site': '\u516C\u5F0F\u30B5\u30A4\u30C8',
            'links.game_page': 'GilongWorld \u516C\u5F0F\u30DA\u30FC\u30B8',
            'links.devlog_sub': '\u30B2\u30FC\u30E0\u958B\u767A\u65E5\u8A8C',
            'links.sec.social': '\uD83D\uDCFA \u52D5\u753B\uFF06SNS',
            'links.discord_sub': '\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u306B\u53C2\u52A0',
            'links.sec.pro': '\uD83D\uDCBC \u30D7\u30ED\u30D5\u30A7\u30C3\u30B7\u30E7\u30CA\u30EB',
            'links.sec.support': '\u2615 \u5FDC\u63F4\u3059\u308B',
            'links.kofi_sub': '\u30B3\u30FC\u30D2\u30FC\u3092\u5DEE\u3057\u5165\u308C\u308B',
            'links.patreon_sub': '\u30B5\u30DD\u30FC\u30BF\u30FC\u306B\u306A\u308B',
            'links.back_home': '\u30C8\u30C3\u30D7\u30DA\u30FC\u30B8\u306B\u623B\u308B',

            'err404.meta.title': '404 - \u30DA\u30FC\u30B8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093 | Long Gil Studio',
            'err404.heading': '\u30DA\u30FC\u30B8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093',
            'err404.desc': '\u304A\u63A2\u3057\u306E\u30DA\u30FC\u30B8\u306F\u5B58\u5728\u3057\u306A\u3044\u304B\u3001\u5225\u306E\u30D1\u30B9\u3078\u79FB\u52D5\u3057\u307E\u3057\u305F\u3002',
            'err404.back_home': '\u30DB\u30FC\u30E0\u3078\u623B\u308B',
            'err404.explore_gw': 'GilongWorld\u3092\u898B\u308B',

            'dev.meta.title': '\u958B\u767A\u8005\u30DD\u30FC\u30BF\u30EB\uFF06API\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8 | Long Gil Studio',
            'dev.h1': 'Long Gil Studio \u958B\u767A\u8005\u30DD\u30FC\u30BF\u30EB & Agent Hub',
            'dev.intro': '<strong>Long Gil Studio</strong> \u516C\u5F0F\u958B\u767A\u8005\u30DD\u30FC\u30BF\u30EB\u3078\u3088\u3046\u3053\u305D\u3002REST API v1\u3001OpenAPI 3.1\u4ED5\u69D8\u3001\u30B5\u30F3\u30C9\u30DC\u30C3\u30AF\u30B9\u3001\u516C\u5F0FCLI\u30C4\u30FC\u30EB\u3067AI\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u3084\u30B9\u30AF\u30EA\u30D7\u30C8\u3092\u9023\u643A\u3067\u304D\u307E\u3059\u3002',
            'dev.callout.tag': '\u2605 \u4E3B\u529B\u30BF\u30A4\u30C8\u30EB \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 \u30D9\u30C8\u30CA\u30E0\u767A\u30A4\u30F3\u30C7\u30A3\u30FCSci-Fi RPG',
            'dev.callout.desc': '\u30D9\u30C8\u30CA\u30E0\u306ELong Gil Studio\u304C\u958B\u767A\u3002Windows PC (Steam) \u3067Triple-I\u306E\u6311\u6226\u3092\u5FDC\u63F4\u3059\u308B\u304B\u3001<code>GET /v1/projects.json</code> \u3067\u30E1\u30BF\u30C7\u30FC\u30BF\u3092\u53D6\u5F97\u3067\u304D\u307E\u3059\u3002',
            'dev.s1.title': '1. \u30AF\u30A4\u30C3\u30AF\u30B9\u30BF\u30FC\u30C8\u30AC\u30A4\u30C9',
            'dev.s2.title': '2. \u8A8D\u8A3C\u3068API\u30AD\u30FC',
            'dev.s3.title': '3. \u30B5\u30F3\u30C9\u30DC\u30C3\u30AF\u30B9\u74B0\u5883\uFF06\u30E9\u30A4\u30D6API\u30A8\u30AF\u30B9\u30D7\u30ED\u30FC\u30E9\u30FC',
            'dev.s3.run_btn': '\u30B5\u30F3\u30C9\u30DC\u30C3\u30AF\u30B9\u3092\u5B9F\u884C',
            'dev.s4.title': '4. \u516C\u5F0FCLI\u30C4\u30FC\u30EB (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. API\u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8\u3001\u30EC\u30FC\u30C8\u5236\u9650\uFF06\u30D0\u30FC\u30B8\u30E7\u30F3\u7BA1\u7406',

            'docs.meta.title': 'API\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8\uFF06Agent\u30EA\u30D5\u30A1\u30EC\u30F3\u30B9 | Long Gil Studio',
            'docs.h1': 'Long Gil Studio REST API v1 \u30C9\u30AD\u30E5\u30E1\u30F3\u30C8',
            'docs.intro': 'Long Gil Studio REST API v1 (<code>https://longgilstudio.com/v1</code>)\u3001OpenAPI 3.1\u30B9\u30AD\u30FC\u30DE\u3001\u8A8D\u8A3C\u3001\u30EC\u30FC\u30C8\u5236\u9650\u30D8\u30C3\u30C0\u30FC\u304A\u3088\u3073CLI\u306E\u5B8C\u5168\u30EA\u30D5\u30A1\u30EC\u30F3\u30B9\u3002\u30B5\u30F3\u30C9\u30DC\u30C3\u30AF\u30B9\u306F <a href="/developers" style="color: var(--bs-cyan);">\u958B\u767A\u8005\u30DD\u30FC\u30BF\u30EB (/developers)</a> \u3078\u3002',
            'docs.callout.tag': '\u2605 \u516C\u5F0F\u30B9\u30C8\u30A2\uFF06\u958B\u767A\u8005\u30A8\u30B3\u30B7\u30B9\u30C6\u30E0',
            'docs.callout.title': 'Steam\u3067GilongWorld\u3092\u30C1\u30A7\u30C3\u30AF',
            'docs.callout.desc': 'Long Gil Studio\u306E\u4E3B\u529BSci-Fi\u30A2\u30AF\u30B7\u30E7\u30F3RPG (<code>app/4615990</code>) \u3092Steam\u3067\u5FDC\u63F4\u3059\u308B\u304B\u3001Developer Sandbox\u3067API\u3092\u8A66\u305B\u307E\u3059\u3002',
            'docs.callout.sandbox_btn': '\u30B5\u30F3\u30C9\u30DC\u30C3\u30AF\u30B9\u3078 \u2192',
            'docs.s1.title': '\u8A8D\u8A3C',
            'docs.s2.title': '\u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8\u3068\u30EA\u30AF\u30A8\u30B9\u30C8\u4F8B',
            'docs.s3.title': '\u30EC\u30FC\u30C8\u5236\u9650\u3068\u30D0\u30FC\u30B8\u30E7\u30CB\u30F3\u30B0\u30D8\u30C3\u30C0\u30FC'
        },

        tr: {
            'banner.home': 'GilongWorld \u2014 Ba\u011F\u0131ms\u0131z Bilim Kurgu Aksiyon RPG oyunumuz yak\u0131nda Steam\u2019de. Hemen istek listene ekle!',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 Ba\u011F\u0131ms\u0131z Bilim Kurgu Aksiyon RPG oyunumuz yak\u0131nda Steam\u2019de. Hemen istek listene ekle!',
            'banner.dismiss_aria': 'Duyuruyu kapat',
            'nav.home': 'Ana Sayfa',
            'nav.about': 'Hakk\u0131mda',
            'nav.blog': 'Blog',
            'nav.contact': '\u0130leti\u015Fim',
            'nav.developers': 'Geli\u015Ftiriciler',
            'nav.api_docs': 'API Belgeleri',
            'nav.toggle_aria': 'Men\u00FCy\u00FC a\u00E7/kapat',
            'footer.cv': '\u00D6zge\u00E7mi\u015F',

            'home.meta.title': 'Long Gil Studio | AAA Indie Oyun Geli\u015Ftiricisi - GilongWorld',
            'home.meta.desc': 'Long Gil Studio, AAA kaliteyi indie yarat\u0131c\u0131l\u0131kla bulu\u015Fturan Vietnaml\u0131 ba\u011F\u0131ms\u0131z oyun st\u00FCdyosudur. GilongWorld geli\u015Ftiriliyor.',
            'home.h1': 'Long Gil Studio \u2014 Vietnam\u2019dan AAA Indie Oyun Geli\u015Ftiricisi',
            'home.hero.welcome': "Long Gil Studio'ya ho\u015F geldiniz! AAA kaliteyi indie yarat\u0131c\u0131l\u0131kla birle\u015Ftirmek i\u00E7in kuruldu \u2014 'AAA Indie Game.'",
            'home.showcase.subtitle': 'Bilim Kurgu Aksiyon RPG \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball, u\u00E7an bir topu kontrol edip puan toplamak i\u00E7in engellerden ka\u00E7t\u0131\u011F\u0131n\u0131z bir arcade oyunudur.',
            'home.projects.khht.title': 'Ders Program\u0131 - Ders Kayd\u0131',
            'home.projects.khht.desc': '\u00DCniversite \u00F6\u011Frencilerinin ders program\u0131 olu\u015Fturmas\u0131na ve ders kayd\u0131 yapmas\u0131na yard\u0131mc\u0131 olan bir uygulama.',
            'home.projects.cute.desc': 'Ana karakter Query-chan ile sevimli bir saklamba\u00E7 oyunu.',
            'home.progress.heading': 'GilongWorld \u0130lerleme G\u00FCnl\u00FC\u011F\u00FC',
            'home.progress.release': '\u00C7\u0131k\u0131\u015F tarihi',
            'home.progress.status': 'Yak\u0131nda Steam\'de \u00B7 \u0130stek listesi a\u00E7\u0131k',
            'home.progress.intro': 'Her hafta neler yapt\u0131\u011F\u0131m\u0131z, do\u011Frudan devlog\'dan. Her pazartesi g\u00FCncellenir.',
            'home.progress.week': 'Hafta',
            'home.progress.more': 'T\u00FCm devlog\'u oku \u2192',
            'home.progress.empty': '\u0130lk haftal\u0131k kay\u0131tlar yak\u0131nda burada olacak. O zamana kadar devlog\'u takip edin.',
            'home.faq.heading': 'S\u0131k\u00E7a Sorulan Sorular (SSS)',
            'home.faq.q1': 'Long Gil Studio nedir?',
            'home.faq.a1': 'Long Gil Studio, Huynh Long Gil taraf\u0131ndan Vietnam\u2019da kurulan ve AAA kaliteyi Indie oyun yarat\u0131c\u0131l\u0131\u011F\u0131yla harmanlayan ba\u011F\u0131ms\u0131z bir oyun st\u00FCdyosudur.',
            'home.faq.q2': 'GilongWorld nas\u0131l bir oyundur?',
            'home.faq.a2': 'GilongWorld s\u00FCr\u00FCkleyici bir Bilim Kurgu Aksiyon RPG oyunudur. Simya ve iksir yap\u0131m\u0131nda ustala\u015F\u0131n, gizemli yarat\u0131klar\u0131 evcille\u015Ftirin ve hayatta kalmak i\u00E7in \u00FCsler kurun.',
            'home.faq.q3': 'AAA Indie Game\u2019deki "AAA" ne anlama geliyor?',
            'home.faq.a3': 'Esprili bir \u015Fekilde AAA \u015Fu anlama gelir:<br>- <b>A</b>lone (Tek ki\u015Filik geli\u015Ftirici)<br>- <b>A</b> Lot of bugs (Bolca hata)<br>- <b>A</b>ll-in',

            'cv.meta.title': 'Huynh Long Gil Hakk\u0131nda | Long Gil Studio Kurucusu',
            'cv.meta.desc': 'Long Gil Studio kurucusu ve GilongWorld geli\u015Ftiricisi Huynh Long Gil (Gil Huynh Long) ile tan\u0131\u015F\u0131n.',
            'cv.h1': 'Huynh Long Gil \u2014 Long Gil Studio Kurucusu',
            'cv.hero.intro': 'Merhaba! Ben <strong>Huynh Long Gil</strong>, di\u011Fer ad\u0131mla <strong>Gil Huynh Long</strong>. Vietnaml\u0131 bir bilgisayar bilimci ve oyun geli\u015Ftiricisiyim.',
            'cv.skills.heading': 'Yetenekler',
            'cv.info.heading': 'Bilgiler',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F \u0130\u015E DENEY\u0130M\u0130',
            'cv.work.period': '\uD83D\uDCC5 05/2022 \u2013 G\u00FCn\u00FCm\u00FCz',
            'cv.work.desc': 'K\u00FC\u00E7\u00FCk oyun projeleri ara\u015Ft\u0131rarak ve geli\u015Ftirerek programlama becerilerimi aktif olarak geli\u015Ftiriyorum. Asset Store, Unity Editor ve temel oynan\u0131\u015F sistemlerinde deneyimliyim.',
            'cv.edu.heading': '\uD83C\uDF93 E\u011E\u0130T\u0130M',
            'cv.edu.school': 'Can Tho \u00DCniversitesi',
            'cv.edu.major': 'Bilgisayar Bilimleri',
            'cv.edu.desc': 'Programlama, yapay zeka (AI), algoritmalar ve veritabanlar\u0131 konular\u0131nda temel bilgi ile problem \u00E7\u00F6zme, mant\u0131ksal d\u00FC\u015F\u00FCnme ve ekip \u00E7al\u0131\u015Fmas\u0131 becerileri edindim.',
            'cv.hobbies.heading': '\uD83C\uDFAE HOB\u0130LER',
            'cv.hobbies.desc': '\u00D6zellikle RPG ve AAA t\u00FCr\u00FC oyunlar oynamay\u0131, futbolu ve oyunlar\u0131n fikirden son \u00FCr\u00FCne nas\u0131l olu\u015Ftu\u011Funu incelemeyi seviyorum.',

            'contact.meta.title': 'Long Gil Studio \u0130leti\u015Fim | Huynh Long Gil',
            'contact.meta.desc': 'Oyun geli\u015Ftirme i\u015F birlikleri, i\u015F talepleri veya GilongWorld hakk\u0131ndaki g\u00F6r\u00FC\u015Fleriniz i\u00E7in Long Gil Studio ile ileti\u015Fime ge\u00E7in.',
            'contact.h1': 'Long Gil Studio \u0130leti\u015Fim',
            'contact.heading': '\u0130leti\u015Fim',
            'contact.subject.label': 'Konu',
            'contact.subject.personal': 'Ki\u015Fisel',
            'contact.subject.public': 'Genel',
            'contact.subject.work': '\u0130\u015F',
            'contact.subject.game': 'Gilong Oyunu',
            'contact.subject.feedback': 'Geri Bildirim',
            'contact.subject.other': 'Di\u011Fer',
            'contact.email.label': 'E-posta',
            'contact.message.label': 'Mesaj',
            'contact.time.label': 'Tarih',
            'contact.submit': 'G\u00F6nder',
            'contact.direct_email': 'Veya do\u011Frudan E-posta ile ileti\u015Fime ge\u00E7in:',
            'contact.alert_mailto': 'Varsay\u0131lan e-posta uygulaman\u0131z a\u00E7\u0131l\u0131yor!',

            'links.meta.title': 'Ba\u011Flant\u0131lar \u2014 Long Gil Studio',
            'links.meta.desc': 'Long Gil Studio resmi ba\u011Flant\u0131lar\u0131 \u2014 Steam, Discord, YouTube ve sosyal medya.',
            'links.tagline': 'AAA (Alone, A lot of bugs, All-in) Indie Oyun Geli\u015Ftiricisi \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': '\u015Eimdi \u0130stek Listesine Ekle',
            'links.sec.games': '\uD83C\uDFAE Oyun & Ma\u011Faza',
            'links.steam_dev': 'Steam Geli\u015Ftirici Sayfas\u0131',
            'links.sec.web': '\uD83C\uDF10 Web Sitesi & Blog',
            'links.official_site': 'Resmi web sitesi',
            'links.game_page': 'GilongWorld oyun sayfas\u0131',
            'links.devlog_sub': 'Oyun geli\u015Ftirme g\u00FCnl\u00FC\u011F\u00FC',
            'links.sec.social': '\uD83D\uDCFA Video & Sosyal',
            'links.discord_sub': 'Toplulu\u011Fa kat\u0131l',
            'links.sec.pro': '\uD83D\uDCBC Profesyonel',
            'links.sec.support': '\u2615 Bizi Destekle',
            'links.kofi_sub': 'Bize bir kahve \u0131smarla',
            'links.patreon_sub': 'Destek\u00E7i ol',
            'links.back_home': 'Ana sayfaya d\u00F6n',

            'err404.meta.title': '404 - Sayfa Bulunamad\u0131 | Long Gil Studio',
            'err404.heading': 'Sayfa Bulunamad\u0131',
            'err404.desc': '\u00DCzg\u00FCn\u00FCz! Arad\u0131\u011F\u0131n\u0131z sayfa mevcut de\u011Fil veya ta\u015F\u0131nm\u0131\u015F.',
            'err404.back_home': 'Ana Sayfaya D\u00F6n',
            'err404.explore_gw': 'GilongWorld\u2019\u00FC Ke\u015Ffet',

            'dev.meta.title': 'Geli\u015Ftirici Portal\u0131 & API Belgeleri | Long Gil Studio',
            'dev.h1': 'Long Gil Studio Geli\u015Ftirici Portal\u0131 & Agent Hub',
            'dev.intro': '<strong>Long Gil Studio</strong> resmi Geli\u015Ftirici Portal\u0131na ho\u015F geldiniz. REST API v1, OpenAPI 3.1 \u015Femas\u0131, etkile\u015Fimli sandbox ve resmi CLI arac\u0131yla yapay zeka ajanlar\u0131n\u0131 entegre edin.',
            'dev.callout.tag': '\u2605 Amiral Gemisi Oyun \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 Yerli Bilim Kurgu Aksiyon RPG',
            'dev.callout.desc': 'Vietnam\u2019da Long Gil Studio taraf\u0131ndan geli\u015Ftirildi. Windows PC\u2019de (Steam) Triple-I yolculu\u011Fumuzu destekleyin veya <code>GET /v1/projects.json</code> ile canl\u0131 veri al\u0131n.',
            'dev.s1.title': '1. H\u0131zl\u0131 Ba\u015Flang\u0131\u00E7 K\u0131lavuzu',
            'dev.s2.title': '2. Kimlik Do\u011Frulama & API Anahtarlar\u0131',
            'dev.s3.title': '3. Sandbox Ortam\u0131 & Canl\u0131 API Gezgini',
            'dev.s3.run_btn': 'Sandbox \u0130ste\u011Fini \u00C7al\u0131\u015Ft\u0131r',
            'dev.s4.title': '4. Resmi CLI Arac\u0131 (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. API U\u00E7 Noktalar\u0131, H\u0131z S\u0131n\u0131rlar\u0131 & S\u00FCr\u00FCm Y\u00F6netimi',

            'docs.meta.title': 'API Belgeleri & Agent Referans\u0131 | Long Gil Studio',
            'docs.h1': 'Long Gil Studio REST API v1 Belgeleri',
            'docs.intro': 'Long Gil Studio REST API v1 (<code>https://longgilstudio.com/v1</code>), OpenAPI 3.1 \u015Femas\u0131, kimlik do\u011Frulama, h\u0131z s\u0131n\u0131r\u0131 ba\u015Fl\u0131klar\u0131 ve CLI i\u00E7in eksiksiz referans. Sandbox i\u00E7in <a href="/developers" style="color: var(--bs-cyan);">Geli\u015Ftirici Portal\u0131n\u0131 (/developers)</a> ziyaret edin.',
            'docs.callout.tag': '\u2605 Resmi Ma\u011Faza & Geli\u015Ftirici Ekosistemi',
            'docs.callout.title': 'Steam\u2019de GilongWorld\u2019\u00FC Ke\u015Ffet',
            'docs.callout.desc': 'Long Gil Studio\u2019nun amiral gemisi Bilim Kurgu Aksiyon RPG oyununu (<code>app/4615990</code>) Steam\u2019de destekleyin veya Developer Sandbox\u2019ta test edin.',
            'docs.callout.sandbox_btn': 'Etkile\u015Fimli Sandbox \u2192',
            'docs.s1.title': 'Kimlik Do\u011Frulama',
            'docs.s2.title': 'U\u00E7 Noktalar & \u00D6rnek \u0130stekler',
            'docs.s3.title': 'H\u0131z S\u0131n\u0131r\u0131 & S\u00FCr\u00FCm Ba\u015Fl\u0131klar\u0131'
        },

        'zh-CN': {
            'banner.home': 'GilongWorld \u2014 \u6211\u4EEC\u81EA\u4E3B\u5F00\u53D1\u7684\u79D1\u5E7B\u52A8\u4F5C RPG \u5373\u5C06\u767B\u9646 Steam\uFF0C\u7ACB\u5373\u52A0\u5165\u613F\u671B\u5355\uFF01',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 \u6211\u4EEC\u81EA\u4E3B\u5F00\u53D1\u7684\u79D1\u5E7B\u52A8\u4F5C RPG \u5373\u5C06\u767B\u9646 Steam\uFF0C\u7ACB\u5373\u52A0\u5165\u613F\u671B\u5355\uFF01',
            'banner.dismiss_aria': '\u5173\u95ED\u516C\u544A',
            'nav.home': '\u9996\u9875',
            'nav.about': '\u5173\u4E8E\u6211',
            'nav.blog': '\u535A\u5BA2',
            'nav.contact': '\u8054\u7CFB',
            'nav.developers': '\u5F00\u53D1\u8005',
            'nav.api_docs': 'API \u6587\u6863',
            'nav.toggle_aria': '\u5207\u6362\u5BFC\u822A\u83DC\u5355',
            'footer.cv': '\u7B80\u5386',

            'home.meta.title': 'Long Gil Studio | AAA \u72EC\u7ACB\u6E38\u620F\u5F00\u53D1\u5DE5\u4F5C\u5BA4 - GilongWorld',
            'home.meta.desc': 'Long Gil Studio \u662F\u6765\u81EA\u8D8A\u5357\u7684\u72EC\u7ACB\u6E38\u620F\u5DE5\u4F5C\u5BA4\uFF0C\u81F4\u529B\u4E8E\u5C06 AAA \u54C1\u8D28\u4E0E\u72EC\u7ACB\u521B\u610F\u76F8\u7ED3\u5408\uFF0C\u76EE\u524D\u6B63\u5728\u5F00\u53D1 GilongWorld\u3002',
            'home.h1': 'Long Gil Studio \u2014 \u6765\u81EA\u8D8A\u5357\u7684 AAA \u72EC\u7ACB\u6E38\u620F\u5F00\u53D1\u8005',
            'home.hero.welcome': "\u6B22\u8FCE\u6765\u5230 Long Gil Studio\uFF01\u6211\u4EEC\u81F4\u529B\u4E8E\u5C06 AAA \u54C1\u8D28\u4E0E\u72EC\u7ACB\u521B\u610F\u878D\u5408 \u2014 'AAA Indie Game.'",
            'home.showcase.subtitle': '\u79D1\u5E7B\u52A8\u4F5C RPG \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball \u662F\u4E00\u6B3E\u8857\u673A\u6E38\u620F\uFF0C\u73A9\u5BB6\u901A\u8FC7\u63A7\u5236\u98DE\u884C\u7684\u5C0F\u7403\u78B0\u649E\u5E76\u8EB2\u907F\u969C\u788D\u7269\u6765\u83B7\u5F97\u9AD8\u5206\u3002',
            'home.projects.khht.title': '\u8BFE\u8868 - \u9009\u8BFE\u52A9\u624B',
            'home.projects.khht.desc': '\u4E00\u6B3E\u4E13\u4E3A\u5E2E\u52A9\u5927\u5B66\u751F\u5B89\u6392\u8BFE\u7A0B\u8868\u548C\u8FDB\u884C\u9009\u8BFE\u800C\u8BBE\u8BA1\u7684\u5E94\u7528\u3002',
            'home.projects.cute.desc': '\u4EE5 Query-chan \u4E3A\u4E3B\u89D2\u7684\u53EF\u7231\u6349\u8FF7\u85CF\u6E38\u620F\u3002',
            'home.progress.heading': 'GilongWorld \u5F00\u53D1\u8FDB\u5EA6\u65E5\u5FD7',
            'home.progress.release': '\u53D1\u552E\u65E5\u671F',
            'home.progress.status': '\u5373\u5C06\u767B\u9646 Steam \u00B7 \u73B0\u5DF2\u5F00\u653E\u613F\u671B\u5355',
            'home.progress.intro': '\u6BCF\u5468\u7684\u5F00\u53D1\u6210\u679C\uFF0C\u76F4\u63A5\u6765\u81EA\u5F00\u53D1\u65E5\u5FD7\u3002\u6BCF\u5468\u4E00\u66F4\u65B0\u3002',
            'home.progress.week': '\u5468',
            'home.progress.more': '\u9605\u8BFB\u5B8C\u6574\u5F00\u53D1\u65E5\u5FD7 \u2192',
            'home.progress.empty': '\u9996\u6279\u6BCF\u5468\u8BB0\u5F55\u5373\u5C06\u5728\u6B64\u663E\u793A\u3002\u5728\u6B64\u4E4B\u524D\uFF0C\u8BF7\u5173\u6CE8\u5F00\u53D1\u65E5\u5FD7\u3002',
            'home.faq.heading': '\u5E38\u89C1\u95EE\u9898 (FAQ)',
            'home.faq.q1': 'Long Gil Studio \u662F\u4EC0\u4E48\uFF1F',
            'home.faq.a1': 'Long Gil Studio \u662F\u7531 Huynh Long Gil \u5728\u8D8A\u5357\u521B\u7ACB\u7684\u72EC\u7ACB\u6E38\u620F\u5DE5\u4F5C\u5BA4\uFF0C\u65E8\u5728\u5C06 AAA \u7EA7\u54C1\u8D28\u878D\u5165\u72EC\u7ACB\u6E38\u620F\u7684\u521B\u610F\u4E4B\u4E2D\u3002',
            'home.faq.q2': 'GilongWorld \u662F\u4E00\u6B3E\u4EC0\u4E48\u6837\u7684\u6E38\u620F\uFF1F',
            'home.faq.a2': 'GilongWorld \u662F\u4E00\u6B3E\u6C89\u6D78\u5F0F\u79D1\u5E7B\u52A8\u4F5C RPG\u3002\u73A9\u5BB6\u5C06\u638C\u63E1\u70BC\u91D1\u4E0E\u836F\u5242\u70BC\u5236\u3001\u9A6F\u670D\u795E\u79D8\u751F\u7269\u5E76\u5EFA\u9020\u575A\u56FA\u57FA\u5730\uFF0C\u5728\u5371\u673A\u56DB\u4F0F\u7684\u4E16\u754C\u4E2D\u751F\u5B58\u3002',
            'home.faq.q3': 'AAA Indie Game \u4E2D\u7684 \u201CAAA\u201D \u4EE3\u8868\u4EC0\u4E48\uFF1F',
            'home.faq.a3': '\u7528\u5E7D\u9ED8\u7684\u65B9\u5F0F\u6765\u8BF4\uFF0CAAA \u4EE3\u8868\uFF1A<br>- <b>A</b>lone (\u72EC\u81EA\u5F00\u53D1)<br>- <b>A</b> Lot of bugs (\u8D85\u591A Bug)<br>- <b>A</b>ll-in',

            'cv.meta.title': '\u5173\u4E8E Huynh Long Gil | Long Gil Studio \u521B\u59CB\u4EBA',
            'cv.meta.desc': '\u4E86\u89E3 Long Gil Studio \u521B\u59CB\u4EBA\u517C GilongWorld \u5F00\u53D1\u8005 Huynh Long Gil (Gil Huynh Long)\u3002',
            'cv.h1': 'Huynh Long Gil \u2014 Long Gil Studio \u521B\u59CB\u4EBA',
            'cv.hero.intro': '\u4F60\u597D\uFF01\u6211\u662F <strong>Huynh Long Gil</strong>\uFF08\u4E5F\u79F0\u4E3A <strong>Gil Huynh Long</strong>\uFF09\uFF0C\u662F\u4E00\u540D\u6765\u81EA\u8D8A\u5357\u7684\u8BA1\u7B97\u673A\u79D1\u5B66\u4E0E\u6E38\u620F\u5F00\u53D1\u8005\u3002',
            'cv.skills.heading': '\u6280\u80FD',
            'cv.info.heading': '\u4E2A\u4EBA\u4FE1\u606F',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F \u5DE5\u4F5C\u7ECF\u5386',
            'cv.work.period': '\uD83D\uDCC5 2022/05 \u2013 \u81F3\u4ECA',
            'cv.work.desc': '\u901A\u8FC7\u7814\u7A76\u548C\u5F00\u53D1\u5C0F\u578B\u6E38\u620F\u9879\u76EE\u4E3B\u52A8\u5B66\u4E60\u5E76\u63D0\u5347\u7F16\u7A0B\u80FD\u529B\u3002\u719F\u6089 Asset Store\u3001Unity Editor \u53CA\u57FA\u7840\u6E38\u620F\u73A9\u6CD5\u7CFB\u7EDF\u3002',
            'cv.edu.heading': '\uD83C\uDF93 \u6559\u80B2\u80CC\u666F',
            'cv.edu.school': '\u82B9\u82DF\u5927\u5B66',
            'cv.edu.major': '\u8BA1\u7B97\u673A\u79D1\u5B66',
            'cv.edu.desc': '\u5177\u5907\u7F16\u7A0B\u3001\u4EBA\u5DE5\u667A\u80FD (AI)\u3001\u7B97\u6CD5\u548C\u6570\u636E\u5E93\u7B49\u624E\u5B9E\u57FA\u7840\uFF0C\u5E76\u57F9\u517B\u4E86\u95EE\u9898\u89E3\u51B3\u3001\u903B\u8F91\u601D\u7EF4\u4E0E\u56E2\u961F\u534F\u4F5C\u80FD\u529B\u3002',
            'cv.hobbies.heading': '\uD83C\uDFAE \u5174\u8DA3\u7231\u597D',
            'cv.hobbies.desc': '\u70ED\u7231\u73A9\u6E38\u620F\uFF0C\u5C24\u5176\u662F RPG \u548C AAA \u5927\u4F5C\uFF1B\u4E5F\u559C\u6B22\u8DB3\u7403\uFF0C\u5E76\u5BF9\u6E38\u620F\u4ECE\u6982\u5FF5\u5230\u6210\u54C1\u7684\u5236\u4F5C\u6D41\u7A0B\u5145\u6EE1\u5174\u8DA3\u3002',

            'contact.meta.title': '\u8054\u7CFB Long Gil Studio | Huynh Long Gil',
            'contact.meta.desc': '\u6B22\u8FCE\u8054\u7CFB Long Gil Studio \u6D3D\u8C08\u6E38\u620F\u5F00\u53D1\u5408\u4F5C\u3001\u5546\u52A1\u54A8\u8BE2\u6216\u63D0\u4F9B GilongWorld \u53CD\u9988\u3002',
            'contact.h1': '\u8054\u7CFB Long Gil Studio',
            'contact.heading': '\u8054\u7CFB\u6211\u4EEC',
            'contact.subject.label': '\u4E3B\u9898',
            'contact.subject.personal': '\u4E2A\u4EBA',
            'contact.subject.public': '\u516C\u5F00',
            'contact.subject.work': '\u5DE5\u4F5C',
            'contact.subject.game': 'Gilong \u6E38\u620F',
            'contact.subject.feedback': '\u53CD\u9988',
            'contact.subject.other': '\u5176\u4ED6',
            'contact.email.label': '\u7535\u5B50\u90AE\u7BB1',
            'contact.message.label': '\u5185\u5BB9',
            'contact.time.label': '\u65E5\u671F',
            'contact.submit': '\u53D1\u9001',
            'contact.direct_email': '\u6216\u76F4\u63A5\u901A\u8FC7\u7535\u5B50\u90AE\u4EF6\u8054\u7CFB\u6211\u4EEC\uFF1A',
            'contact.alert_mailto': '\u6B63\u5728\u6253\u5F00\u60A8\u7684\u9ED8\u8BA4\u90AE\u4EF6\u5BA2\u6237\u7AEF\uFF01',

            'links.meta.title': '\u94FE\u63A5\u5BFC\u822A \u2014 Long Gil Studio',
            'links.meta.desc': 'Long Gil Studio \u5B98\u65B9\u94FE\u63A5\u6C47\u603B \u2014 Steam\u3001Discord\u3001YouTube \u53CA\u793E\u4EA4\u5E73\u53F0\u3002',
            'links.tagline': 'AAA (Alone, A lot of bugs, All-in) \u72EC\u7ACB\u6E38\u620F\u5F00\u53D1\u8005 \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': '\u7ACB\u5373\u52A0\u5165\u613F\u671B\u5355',
            'links.sec.games': '\uD83C\uDFAE \u6E38\u620F\u4E0E\u5546\u5E97',
            'links.steam_dev': 'Steam \u5F00\u53D1\u8005\u4E3B\u9875',
            'links.sec.web': '\uD83C\uDF10 \u5B98\u7F51\u4E0E\u535A\u5BA2',
            'links.official_site': '\u5B98\u65B9\u7F51\u7AD9',
            'links.game_page': 'GilongWorld \u6E38\u620F\u4E3B\u9875',
            'links.devlog_sub': '\u6E38\u620F\u5F00\u53D1\u65E5\u5FD7',
            'links.sec.social': '\uD83D\uDCFA \u89C6\u9891\u4E0E\u793E\u4EA4',
            'links.discord_sub': '\u52A0\u5165\u793E\u533A',
            'links.sec.pro': '\uD83D\uDCBC \u4E13\u4E1A\u4E3B\u9875',
            'links.sec.support': '\u2615 \u652F\u6301\u6211\u4EEC',
            'links.kofi_sub': '\u8BF7\u6211\u4EEC\u559D\u676F\u5496\u5561',
            'links.patreon_sub': '\u6210\u4E3A\u8D5E\u52A9\u8005',
            'links.back_home': '\u8FD4\u56DE\u9996\u9875',

            'err404.meta.title': '404 - \u9875\u9762\u672A\u627E\u5230 | Long Gil Studio',
            'err404.heading': '\u9875\u9762\u672A\u627E\u5230',
            'err404.desc': '\u62B1\u6B49\uFF01\u60A8\u8BBF\u95EE\u7684\u9875\u9762\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u79FB\u52A8\u3002',
            'err404.back_home': '\u8FD4\u56DE\u9996\u9875',
            'err404.explore_gw': '\u63A2\u7D22 GilongWorld',

            'dev.meta.title': '\u5F00\u53D1\u8005\u95E8\u6237\u4E0E API \u6587\u6863 | Long Gil Studio',
            'dev.h1': 'Long Gil Studio \u5F00\u53D1\u8005\u95E8\u6237 & Agent Hub',
            'dev.intro': '\u6B22\u8FCE\u8BBF\u95EE <strong>Long Gil Studio</strong> \u5B98\u65B9\u5F00\u53D1\u8005\u95E8\u6237\u3002\u901A\u8FC7 REST API v1\u3001OpenAPI 3.1 \u89C4\u8303\u3001\u4EA4\u4E92\u5F0F\u6C99\u76D2\u548C\u5B98\u65B9 CLI \u5DE5\u5177\u96C6\u6210 AI \u667A\u80FD\u4F53\u4E0E\u811A\u672C\u3002',
            'dev.callout.tag': '\u2605 \u65D7\u8230\u4F5C\u54C1 \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 \u8D8A\u5357\u81EA\u7814\u79D1\u5E7B\u52A8\u4F5C RPG',
            'dev.callout.desc': '\u7531\u8D8A\u5357 Long Gil Studio \u6253\u9020\u3002\u5728 Windows PC (Steam) \u4E0A\u652F\u6301\u6211\u4EEC\u7684 Triple-I \u72EC\u7ACB\u4E4B\u65C5\uFF0C\u6216\u901A\u8FC7 <code>GET /v1/projects.json</code> \u67E5\u8BE2\u5B9E\u65F6\u5143\u6570\u636E\u3002',
            'dev.s1.title': '1. \u5FEB\u901F\u5165\u95E8\u6307\u5357',
            'dev.s2.title': '2. \u8EAB\u4EFD\u9A8C\u8BC1\u4E0E API \u5BC6\u94A5',
            'dev.s3.title': '3. \u6C99\u76D2\u73AF\u5883\u4E0E\u5B9E\u65F6 API \u6D4F\u89C8\u5668',
            'dev.s3.run_btn': '\u8FD0\u884C\u6C99\u76D2\u8BF7\u6C42',
            'dev.s4.title': '4. \u5B98\u65B9 CLI \u5DE5\u5177 (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. API \u7AEF\u70B9\u3001\u901F\u7387\u9650\u5236\u4E0E\u7248\u672C\u63A7\u5236',

            'docs.meta.title': 'API \u6587\u6863\u4E0E Agent \u53C2\u8003 | Long Gil Studio',
            'docs.h1': 'Long Gil Studio REST API v1 \u6587\u6863',
            'docs.intro': 'Long Gil Studio REST API v1 (<code>https://longgilstudio.com/v1</code>)\u3001OpenAPI 3.1 \u6A21\u5F0F\u3001\u8BA4\u8BC1\u3001\u9650\u6D41\u6807\u5934\u4E0E CLI \u7684\u5B8C\u6574\u53C2\u8003\u3002\u8BF7\u8BBF\u95EE <a href="/developers" style="color: var(--bs-cyan);">\u5F00\u53D1\u8005\u95E8\u6237 (/developers)</a> \u4F53\u9A8C\u4EA4\u4E92\u5F0F\u6C99\u76D2\u3002',
            'docs.callout.tag': '\u2605 \u5B98\u65B9\u5546\u5E97\u4E0E\u5F00\u53D1\u8005\u751F\u6001',
            'docs.callout.title': '\u5728 Steam \u4E0A\u63A2\u7D22 GilongWorld',
            'docs.callout.desc': '\u5728 Steam \u4E0A\u652F\u6301 Long Gil Studio \u7684\u65D7\u8230\u79D1\u5E7B\u52A8\u4F5C RPG (<code>app/4615990</code>)\uFF0C\u6216\u5728\u6211\u4EEC\u7684\u5F00\u53D1\u8005\u6C99\u76D2\u4E2D\u5B9E\u65F6\u6D4B\u8BD5\u63A5\u53E3\u3002',
            'docs.callout.sandbox_btn': '\u4EA4\u4E92\u5F0F\u6C99\u76D2 \u2192',
            'docs.s1.title': '\u8EAB\u4EFD\u9A8C\u8BC1',
            'docs.s2.title': '\u7AEF\u70B9\u4E0E\u8BF7\u6C42\u793A\u4F8B',
            'docs.s3.title': '\u901F\u7387\u9650\u5236\u4E0E\u7248\u672C\u6807\u5934'
        },

        'zh-TW': {
            'banner.home': 'GilongWorld \u2014 \u6211\u5011\u81EA\u4E3B\u958B\u767C\u7684\u79D1\u5E7B\u52D5\u4F5C RPG \u5373\u5C07\u767B\u9678 Steam\uFF0C\u7ACB\u5373\u52A0\u5165\u9858\u671B\u6E05\u55AE\uFF01',
            'banner.dev': 'GilongWorld (Steam App ID: 4615990) \u2014 \u6211\u5011\u81EA\u4E3B\u958B\u767C\u7684\u79D1\u5E7B\u52D5\u4F5C RPG \u5373\u5C07\u767B\u9678 Steam\uFF0C\u7ACB\u5373\u52A0\u5165\u9858\u671B\u6E05\u55AE\uFF01',
            'banner.dismiss_aria': '\u95DC\u9589\u516C\u544A',
            'nav.home': '\u9996\u9801',
            'nav.about': '\u95DC\u65BC\u6211',
            'nav.blog': '\u90E8\u843D\u683C',
            'nav.contact': '\u806F\u7D61',
            'nav.developers': '\u958B\u767C\u8005',
            'nav.api_docs': 'API \u6587\u4EF6',
            'nav.toggle_aria': '\u5207\u63DB\u5C0E\u89BD\u9078\u55AE',
            'footer.cv': '\u5C65\u6B77',

            'home.meta.title': 'Long Gil Studio | AAA \u7368\u7ACB\u904A\u6232\u958B\u767C\u5DE5\u4F5C\u5BA4 - GilongWorld',
            'home.meta.desc': 'Long Gil Studio \u662F\u4F86\u81EA\u8D8A\u5357\u7684\u7368\u7ACB\u904A\u6232\u5DE5\u4F5C\u5BA4\uFF0C\u81F4\u529B\u65BC\u5C07 AAA \u54C1\u8CEA\u8207\u7368\u7ACB\u5275\u610F\u76F8\u7D50\u5408\uFF0C\u76EE\u524D\u6B63\u5728\u958B\u767C GilongWorld\u3002',
            'home.h1': 'Long Gil Studio \u2014 \u4F86\u81EA\u8D8A\u5357\u7684 AAA \u7368\u7ACB\u904A\u6232\u958B\u767C\u8005',
            'home.hero.welcome': "\u6B61\u8FCE\u4F86\u5230 Long Gil Studio\uFF01\u6211\u5011\u81F4\u529B\u65BC\u5C07 AAA \u54C1\u8CEA\u8207\u7368\u7ACB\u5275\u610F\u878D\u5408 \u2014 'AAA Indie Game.'",
            'home.showcase.subtitle': '\u79D1\u5E7B\u52D5\u4F5C RPG \u2022 Windows PC',
            'home.projects.fd.desc': 'Fruit Dodgeball \u662F\u4E00\u6B3E\u8857\u6A5F\u904A\u6232\uFF0C\u73A9\u5BB6\u900F\u904E\u63A7\u5236\u98DB\u884C\u7684\u5C0F\u7403\u78B0\u649E\u4E26\u8EB2\u907F\u969C\u7919\u7269\u4F86\u7372\u5F97\u9AD8\u5206\u3002',
            'home.projects.khht.title': '\u8AB2\u8868 - \u9078\u8AB2\u52A9\u624B',
            'home.projects.khht.desc': '\u4E00\u6B3E\u5C08\u70BA\u5354\u52A9\u5927\u5B78\u751F\u898F\u5283\u8AB2\u7A0B\u8868\u8207\u9032\u884C\u9078\u8AB2\u800C\u8A2D\u8A08\u7684\u61C9\u7528\u7A0B\u5F0F\u3002',
            'home.projects.cute.desc': '\u4EE5 Query-chan \u70BA\u4E3B\u89D2\u7684\u53EF\u611B\u6349\u8FF7\u85CF\u904A\u6232\u3002',
            'home.progress.heading': 'GilongWorld \u958B\u767C\u9032\u5EA6\u65E5\u8A8C',
            'home.progress.release': '\u767C\u552E\u65E5\u671F',
            'home.progress.status': '\u5373\u5C07\u767B\u4E0A Steam \u00B7 \u9858\u671B\u6E05\u55AE\u5DF2\u958B\u653E',
            'home.progress.intro': '\u6BCF\u9031\u7684\u958B\u767C\u6210\u679C\uFF0C\u76F4\u63A5\u53D6\u81EA\u958B\u767C\u65E5\u8A8C\u3002\u6BCF\u9031\u4E00\u66F4\u65B0\u3002',
            'home.progress.week': '\u9031',
            'home.progress.more': '\u95B1\u8B80\u5B8C\u6574\u958B\u767C\u65E5\u8A8C \u2192',
            'home.progress.empty': '\u9996\u6279\u6BCF\u9031\u7D00\u9304\u5373\u5C07\u5728\u6B64\u986F\u793A\u3002\u5728\u6B64\u4E4B\u524D\uFF0C\u8ACB\u95DC\u6CE8\u958B\u767C\u65E5\u8A8C\u3002',
            'home.faq.heading': '\u5E38\u898B\u554F\u984C (FAQ)',
            'home.faq.q1': 'Long Gil Studio \u662F\u4EC0\u9EBC\uFF1F',
            'home.faq.a1': 'Long Gil Studio \u662F\u7531 Huynh Long Gil \u5728\u8D8A\u5357\u5275\u7ACB\u7684\u7368\u7ACB\u904A\u6232\u5DE5\u4F5C\u5BA4\uFF0C\u65E8\u5728\u5C07 AAA \u7D1A\u54C1\u8CEA\u878D\u5165\u7368\u7ACB\u904A\u6232\u7684\u5275\u610F\u4E4B\u4E2D\u3002',
            'home.faq.q2': 'GilongWorld \u662F\u4E00\u6B3E\u4EC0\u9EBC\u6A23\u7684\u904A\u6232\uFF1F',
            'home.faq.a2': 'GilongWorld \u662F\u4E00\u6B3E\u6C89\u6D78\u5F0F\u79D1\u5E7B\u52D5\u4F5C RPG\u3002\u73A9\u5BB6\u5C07\u7CBE\u901A\u934A\u91D1\u8207\u85E5\u5291\u88FD\u4F5C\u3001\u99B4\u670D\u795E\u79D8\u751F\u7269\u4E26\u5EFA\u9020\u5805\u56FA\u57FA\u5730\uFF0C\u5728\u5371\u6A5F\u56DB\u4F0F\u7684\u4E16\u754C\u4E2D\u751F\u5B58\u3002',
            'home.faq.q3': 'AAA Indie Game \u4E2D\u7684\u300CAAA\u300D\u4EE3\u8868\u4EC0\u9EBC\uFF1F',
            'home.faq.a3': '\u7528\u5E7D\u9ED8\u7684\u65B9\u5F0F\u4F86\u8AAA\uFF0CAAA \u4EE3\u8868\uFF1A<br>- <b>A</b>lone (\u7368\u81EA\u958B\u767C)<br>- <b>A</b> Lot of bugs (\u8D85\u591A Bug)<br>- <b>A</b>ll-in',

            'cv.meta.title': '\u95DC\u65BC Huynh Long Gil | Long Gil Studio \u5275\u8FA6\u4EBA',
            'cv.meta.desc': '\u8A8D\u8B58 Long Gil Studio \u5275\u8FA6\u4EBA\u517C GilongWorld \u958B\u767C\u8005 Huynh Long Gil (Gil Huynh Long)\u3002',
            'cv.h1': 'Huynh Long Gil \u2014 Long Gil Studio \u5275\u8FA6\u4EBA',
            'cv.hero.intro': '\u4F60\u597D\uFF01\u6211\u662F <strong>Huynh Long Gil</strong>\uFF08\u4E5F\u7A31\u70BA <strong>Gil Huynh Long</strong>\uFF09\uFF0C\u662F\u4E00\u4F4D\u4F86\u81EA\u8D8A\u5357\u7684\u8CC7\u8A0A\u79D1\u5B78\u8207\u904A\u6232\u958B\u767C\u8005\u3002',
            'cv.skills.heading': '\u5C08\u696D\u6280\u80FD',
            'cv.info.heading': '\u500B\u4EBA\u8CC7\u8A0A',
            'cv.work.heading': '\uD83D\uDEE0\uFE0F \u5DE5\u4F5C\u7D93\u6B77',
            'cv.work.period': '\uD83D\uDCC5 2022/05 \u2013 \u81F3\u4ECA',
            'cv.work.desc': '\u900F\u904E\u7814\u7A76\u8207\u958B\u767C\u5C0F\u578B\u904A\u6232\u5C08\u6848\u4E3B\u52D5\u5B78\u7FD2\u4E26\u63D0\u5347\u7A0B\u5F0F\u958B\u767C\u80FD\u529B\u3002\u719F\u6089 Asset Store\u3001Unity Editor \u53CA\u57FA\u790E\u904A\u6232\u73A9\u6CD5\u7CFB\u7D71\u3002',
            'cv.edu.heading': '\uD83C\uDF93 \u6559\u80B2\u80CC\u666F',
            'cv.edu.school': '\u82B9\u82DF\u5927\u5B78',
            'cv.edu.major': '\u8CC7\u8A0A\u79D1\u5B78',
            'cv.edu.desc': '\u5177\u5099\u7A0B\u5F0F\u8A2D\u8A08\u3001\u4EBA\u5DE5\u667A\u6167 (AI)\u3001\u6F14\u7B97\u6CD5\u8207\u8CC7\u6599\u5EAB\u7B49\u7D2E\u5BE6\u57FA\u790E\uFF0C\u4E26\u57F9\u990A\u554F\u984C\u89E3\u6C7A\u3001\u908F\u8F2F\u601D\u8003\u8207\u5718\u968A\u5408\u4F5C\u80FD\u529B\u3002',
            'cv.hobbies.heading': '\uD83C\uDFAE \u8208\u8DA3\u611B\u597D',
            'cv.hobbies.desc': '\u71B1\u611B\u73A9\u904A\u6232\uFF0C\u5C24\u5176\u662F RPG \u8207 AAA \u5927\u4F5C\uFF1B\u4E5F\u559C\u6B61\u8DB3\u7403\uFF0C\u4E26\u5C0D\u904A\u6232\u5F9E\u69CB\u60F3\u5230\u6210\u54C1\u7684\u88FD\u4F5C\u904E\u7A0B\u5145\u6EFF\u8208\u8DA3\u3002',

            'contact.meta.title': '\u806F\u7D61 Long Gil Studio | Huynh Long Gil',
            'contact.meta.desc': '\u6B61\u8FCE\u806F\u7D61 Long Gil Studio \u6D3D\u8AC7\u904A\u6232\u958B\u767C\u5408\u4F5C\u3001\u5546\u52D9\u8A62\u554F\u6216\u63D0\u4F9B GilongWorld \u610F\u898B\u56DE\u994B\u3002',
            'contact.h1': '\u806F\u7D61 Long Gil Studio',
            'contact.heading': '\u806F\u7D61\u6211\u5011',
            'contact.subject.label': '\u4E3B\u65E8',
            'contact.subject.personal': '\u500B\u4EBA',
            'contact.subject.public': '\u516C\u958B',
            'contact.subject.work': '\u5DE5\u4F5C',
            'contact.subject.game': 'Gilong \u904A\u6232',
            'contact.subject.feedback': '\u610F\u898B\u56DE\u994B',
            'contact.subject.other': '\u5176\u4ED6',
            'contact.email.label': '\u96FB\u5B50\u90F5\u4EF6',
            'contact.message.label': '\u5167\u5BB9',
            'contact.time.label': '\u65E5\u671F',
            'contact.submit': '\u767C\u9001',
            'contact.direct_email': '\u6216\u76F4\u63A5\u900F\u904E\u96FB\u5B50\u90F5\u4EF6\u806F\u7D61\u6211\u5011\uFF1A',
            'contact.alert_mailto': '\u6B63\u5728\u958B\u555F\u60A8\u7684\u9810\u8A2D\u90F5\u4EF6\u61C9\u7528\u7A0B\u5F0F\uFF01',

            'links.meta.title': '\u9023\u7D50\u5C0E\u89BD \u2014 Long Gil Studio',
            'links.meta.desc': 'Long Gil Studio \u5B98\u65B9\u9023\u7D50\u5F59\u6574 \u2014 Steam\u3001Discord\u3001YouTube \u8207\u793E\u7FA4\u5E73\u53F0\u3002',
            'links.tagline': 'AAA (Alone, A lot of bugs, All-in) \u7368\u7ACB\u904A\u6232\u958B\u767C\u8005 \uD83C\uDDFB\uD83C\uDDF3',
            'links.steam_eyebrow': '\u7ACB\u5373\u52A0\u5165\u9858\u671B\u6E05\u55AE',
            'links.sec.games': '\uD83C\uDFAE \u904A\u6232\u8207\u5546\u5E97',
            'links.steam_dev': 'Steam \u958B\u767C\u8005\u9801\u9762',
            'links.sec.web': '\uD83C\uDF10 \u5B98\u7DB2\u8207\u90E8\u843D\u683C',
            'links.official_site': '\u5B98\u65B9\u7DB2\u7AD9',
            'links.game_page': 'GilongWorld \u904A\u6232\u9801\u9762',
            'links.devlog_sub': '\u904A\u6232\u958B\u767C\u65E5\u8A8C',
            'links.sec.social': '\uD83D\uDCFA \u5F71\u7247\u8207\u793E\u7FA4',
            'links.discord_sub': '\u52A0\u5165\u793E\u7FA4',
            'links.sec.pro': '\uD83D\uDCBC \u5C08\u696D\u8CC7\u8A0A',
            'links.sec.support': '\u2615 \u652F\u6301\u6211\u5011',
            'links.kofi_sub': '\u8ACB\u6211\u5011\u559D\u676F\u5496\u5561',
            'links.patreon_sub': '\u6210\u70BA\u8D0A\u52A9\u8005',
            'links.back_home': '\u8FD4\u56DE\u9996\u9801',

            'err404.meta.title': '404 - \u627E\u4E0D\u5230\u9801\u9762 | Long Gil Studio',
            'err404.heading': '\u627E\u4E0D\u5230\u9801\u9762',
            'err404.desc': '\u62B1\u6B49\uFF01\u60A8\u5C0B\u627E\u7684\u9801\u9762\u4E0D\u5B58\u5728\u6216\u5DF2\u88AB\u79FB\u52D5\u3002',
            'err404.back_home': '\u8FD4\u56DE\u9996\u9801',
            'err404.explore_gw': '\u63A2\u7D22 GilongWorld',

            'dev.meta.title': '\u958B\u767C\u8005\u5165\u53E3\u8207 API \u6587\u4EF6 | Long Gil Studio',
            'dev.h1': 'Long Gil Studio \u958B\u767C\u8005\u5165\u53E3 & Agent Hub',
            'dev.intro': '\u6B61\u8FCE\u4F86\u5230 <strong>Long Gil Studio</strong> \u5B98\u65B9\u958B\u767C\u8005\u5165\u53E3\u7DB2\u7AD9\u3002\u900F\u904E REST API v1\u3001OpenAPI 3.1 \u898F\u683C\u3001\u4E92\u52D5\u5F0F\u6C99\u76D2\u8207\u5B98\u65B9 CLI \u5DE5\u5177\u6574\u5408 AI \u4EE3\u7406\u8207\u8173\u672C\u3002',
            'dev.callout.tag': '\u2605 \u65D7\u8266\u4F5C\u54C1 \u2022 Steam App ID 4615990',
            'dev.callout.title': 'GilongWorld \u2014 \u8D8A\u5357\u81EA\u7814\u79D1\u5E7B\u52D5\u4F5C RPG',
            'dev.callout.desc': '\u7531\u8D8A\u5357 Long Gil Studio \u6253\u9020\u3002\u5728 Windows PC (Steam) \u4E0A\u652F\u6301\u6211\u5011\u7684 Triple-I \u7368\u7ACB\u65C5\u7A0B\uFF0C\u6216\u900F\u904E <code>GET /v1/projects.json</code> \u67E5\u8A62\u5373\u6642\u4E2D\u7E7C\u8CC7\u6599\u3002',
            'dev.s1.title': '1. \u5FEB\u901F\u5165\u9580\u6307\u5357',
            'dev.s2.title': '2. \u8EAB\u5206\u9A57\u8B49\u8207 API \u91D1\u9470',
            'dev.s3.title': '3. \u6C99\u76D2\u74B0\u5883\u8207\u5373\u6642 API \u700F\u89BD\u5668',
            'dev.s3.run_btn': '\u57F7\u884C\u6C99\u76D2\u8ACB\u6C42',
            'dev.s4.title': '4. \u5B98\u65B9 CLI \u5DE5\u5177 (<code>@longgilstudio/cli</code>)',
            'dev.s5.title': '5. API \u7AEF\u9EDE\u3001\u901F\u7387\u9650\u5236\u8207\u7248\u672C\u63A7\u5236',

            'docs.meta.title': 'API \u6587\u4EF6\u8207 Agent \u53C3\u8003 | Long Gil Studio',
            'docs.h1': 'Long Gil Studio REST API v1 \u6587\u4EF6',
            'docs.intro': 'Long Gil Studio REST API v1 (<code>https://longgilstudio.com/v1</code>)\u3001OpenAPI 3.1 \u7D50\u69CB\u3001\u9A57\u8B49\u3001\u9650\u6D41\u6A19\u982D\u8207 CLI \u7684\u5B8C\u6574\u53C3\u8003\u3002\u8ACB\u9020\u8A2A <a href="/developers" style="color: var(--bs-cyan);">\u958B\u767C\u8005\u5165\u53E3 (/developers)</a> \u9AD4\u9A57\u4E92\u52D5\u5F0F\u6C99\u76D2\u3002',
            'docs.callout.tag': '\u2605 \u5B98\u65B9\u5546\u5E97\u8207\u958B\u767C\u8005\u751F\u614B',
            'docs.callout.title': '\u5728 Steam \u4E0A\u63A2\u7D22 GilongWorld',
            'docs.callout.desc': '\u5728 Steam \u4E0A\u652F\u6301 Long Gil Studio \u7684\u65D7\u8266\u79D1\u5E7B\u52D5\u4F5C RPG (<code>app/4615990</code>)\uFF0C\u6216\u5728\u6211\u5011\u7684\u958B\u767C\u8005\u6C99\u76D2\u4E2D\u5373\u6642\u6E2C\u8A66\u7AEF\u9EDE\u3002',
            'docs.callout.sandbox_btn': '\u4E92\u52D5\u5F0F\u6C99\u76D2 \u2192',
            'docs.s1.title': '\u8EAB\u5206\u9A57\u8B49',
            'docs.s2.title': '\u7AEF\u9EDE\u8207\u8ACB\u6C42\u7BC4\u4F8B',
            'docs.s3.title': '\u901F\u7387\u9650\u5236\u8207\u7248\u672C\u6A19\u982D'
        }
    };

    var OPTION_BY_CODE = {};
    for (var i = 0; i < LANG_OPTIONS.length; i++) {
        OPTION_BY_CODE[LANG_OPTIONS[i].code] = LANG_OPTIONS[i];
    }

    function normalizeLangCode(raw) {
        if (!raw || typeof raw !== 'string') return null;
        var cleaned = raw.trim().replace(/_/g, '-');
        if (!cleaned) return null;
        var lower = cleaned.toLowerCase();

        if (lower === 'zh-tw' || lower === 'zh-hk' || lower === 'zh-mo' || lower.indexOf('hant') !== -1) {
            return 'zh-TW';
        }
        if (lower === 'zh' || lower === 'zh-cn' || lower === 'zh-sg' || lower.indexOf('hans') !== -1 || lower.indexOf('zh-') === 0) {
            return 'zh-CN';
        }
        if (lower === 'pt-br') return 'pt-BR';
        if (lower === 'pt' || lower === 'pt-pt' || lower.indexOf('pt-') === 0) return 'pt-PT';

        var base = lower.split('-')[0];
        if (OPTION_BY_CODE[base]) return base;
        return null;
    }

    function detectBrowserLang() {
        var candidates = [];
        try {
            if (Array.isArray(navigator.languages) && navigator.languages.length) {
                candidates = navigator.languages;
            } else if (navigator.language) {
                candidates = [navigator.language];
            }
        } catch (e) {}

        for (var idx = 0; idx < candidates.length; idx++) {
            var matched = normalizeLangCode(candidates[idx]);
            if (matched) return matched;
        }
        return null;
    }

    function resolveInitialLang() {
        try {
            var params = new URLSearchParams(window.location.search);
            var queryLang = normalizeLangCode(params.get('lang'));
            if (queryLang) {
                try {
                    localStorage.setItem(STORAGE_KEY, queryLang);
                    localStorage.setItem(LEGACY_KEY, queryLang);
                } catch (e) {}
                return queryLang;
            }
        } catch (e) {}

        try {
            var stored = normalizeLangCode(localStorage.getItem(STORAGE_KEY));
            if (stored) return stored;

            var legacy = normalizeLangCode(localStorage.getItem(LEGACY_KEY));
            if (legacy) {
                localStorage.setItem(STORAGE_KEY, legacy);
                return legacy;
            }
        } catch (e) {}

        var browserLang = detectBrowserLang();
        return browserLang || DEFAULT_LANG;
    }

    var activeLang = resolveInitialLang();

    function translate(key, lang) {
        var code = lang || activeLang;
        var dict = TRANSLATIONS[code] || TRANSLATIONS[DEFAULT_LANG];
        if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
        if (Object.prototype.hasOwnProperty.call(TRANSLATIONS[DEFAULT_LANG], key)) {
            return TRANSLATIONS[DEFAULT_LANG][key];
        }
        return null;
    }

    function closeAllDropdowns(exceptEl) {
        var switchers = document.querySelectorAll('.lgs-lang-switcher.is-open');
        for (var idx = 0; idx < switchers.length; idx++) {
            var sw = switchers[idx];
            if (exceptEl && sw === exceptEl) continue;
            sw.classList.remove('is-open');
            var btn = sw.querySelector('.lgs-lang-dropdown-btn');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        }
    }

    function updateSwitcherUI() {
        var opt = OPTION_BY_CODE[activeLang] || LANG_OPTIONS[0];
        var switchers = document.querySelectorAll('.lgs-lang-switcher');
        for (var s = 0; s < switchers.length; s++) {
            var sw = switchers[s];
            var trigger = sw.querySelector('.lgs-lang-dropdown-btn');
            if (trigger) {
                trigger.setAttribute('title', opt.name);
                var flagEl = trigger.querySelector('.lgs-lang-trigger-flag');
                var labelEl = trigger.querySelector('.lgs-lang-trigger-label');
                if (flagEl) flagEl.textContent = opt.flag;
                if (labelEl) labelEl.textContent = opt.label;
            }
            var options = sw.querySelectorAll('.lgs-lang-option');
            for (var o = 0; o < options.length; o++) {
                var optBtn = options[o];
                var code = optBtn.getAttribute('data-lgs-lang');
                var isSelected = code === activeLang;
                optBtn.classList.toggle('is-active', isSelected);
                optBtn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
                var codeEl = optBtn.querySelector('.lgs-lang-option-code');
                if (codeEl && OPTION_BY_CODE[code]) {
                    codeEl.textContent = isSelected ? '\u2713' : OPTION_BY_CODE[code].label;
                }
            }
        }
    }

    function syncExternalLinks() {
        var devlogLinks = document.querySelectorAll('a[href*="devlog.longgilstudio.com"]');
        for (var d = 0; d < devlogLinks.length; d++) {
            try {
                var devUrl = new URL(devlogLinks[d].getAttribute('href'), window.location.origin);
                if (activeLang === DEFAULT_LANG) {
                    devUrl.searchParams.delete('lang');
                } else {
                    devUrl.searchParams.set('lang', activeLang);
                }
                devlogLinks[d].setAttribute('href', devUrl.toString());
            } catch (e) {}
        }

        var steamLinks = document.querySelectorAll('a[href*="store.steampowered.com/app/4615990"]');
        for (var st = 0; st < steamLinks.length; st++) {
            try {
                var steamUrl = new URL(steamLinks[st].getAttribute('href'), window.location.origin);
                steamUrl.searchParams.set('utm_content', activeLang);
                steamLinks[st].setAttribute('href', steamUrl.toString());
            } catch (e) {}
        }
    }

    function applyTranslations() {
        document.documentElement.setAttribute('lang', activeLang);

        var textEls = document.querySelectorAll('[data-i18n]');
        for (var a = 0; a < textEls.length; a++) {
            var k = textEls[a].getAttribute('data-i18n');
            var v = translate(k);
            if (v !== null) textEls[a].textContent = v;
        }

        var htmlEls = document.querySelectorAll('[data-i18n-html]');
        for (var b = 0; b < htmlEls.length; b++) {
            var hk = htmlEls[b].getAttribute('data-i18n-html');
            var hv = translate(hk);
            if (hv !== null) htmlEls[b].innerHTML = hv;
        }

        var ariaEls = document.querySelectorAll('[data-i18n-aria]');
        for (var c = 0; c < ariaEls.length; c++) {
            var ak = ariaEls[c].getAttribute('data-i18n-aria');
            var av = translate(ak);
            if (av !== null) ariaEls[c].setAttribute('aria-label', av);
        }

        var titleKey = document.documentElement.getAttribute('data-i18n-title');
        if (titleKey) {
            var tv = translate(titleKey);
            if (tv !== null) document.title = tv;
        }

        var descKey = document.documentElement.getAttribute('data-i18n-desc');
        if (descKey) {
            var dv = translate(descKey);
            var metaDesc = document.querySelector('meta[name="description"]');
            if (dv !== null && metaDesc) metaDesc.setAttribute('content', dv);
        }

        updateSwitcherUI();
        syncExternalLinks();

        if (typeof window.syncHeaderOffset === 'function') {
            window.syncHeaderOffset();
        }
    }

    function setLanguage(lang, opts) {
        var normalized = normalizeLangCode(lang) || DEFAULT_LANG;
        var shouldPersist = !opts || opts.persist !== false;
        activeLang = normalized;
        if (shouldPersist) {
            try {
                localStorage.setItem(STORAGE_KEY, activeLang);
                localStorage.setItem(LEGACY_KEY, activeLang);
            } catch (e) {}
        }
        applyTranslations();
    }

    function buildSwitcherElement() {
        var opt = OPTION_BY_CODE[activeLang] || LANG_OPTIONS[0];
        var wrap = document.createElement('div');
        wrap.className = 'lgs-lang-switcher';
        wrap.setAttribute('role', 'group');
        wrap.setAttribute('aria-label', 'Language Switcher');

        var trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'lgs-lang-dropdown-btn';
        trigger.setAttribute('aria-haspopup', 'listbox');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.setAttribute('title', opt.name);

        var flagSpan = document.createElement('span');
        flagSpan.className = 'lgs-lang-trigger-flag';
        flagSpan.setAttribute('aria-hidden', 'true');
        flagSpan.textContent = opt.flag;

        var labelSpan = document.createElement('span');
        labelSpan.className = 'lgs-lang-trigger-label';
        labelSpan.textContent = opt.label;

        var caretSpan = document.createElement('span');
        caretSpan.className = 'lgs-lang-caret';
        caretSpan.setAttribute('aria-hidden', 'true');
        caretSpan.textContent = '\u25BE';

        trigger.appendChild(flagSpan);
        trigger.appendChild(labelSpan);
        trigger.appendChild(caretSpan);

        var menu = document.createElement('div');
        menu.className = 'lgs-lang-dropdown-menu';
        menu.setAttribute('role', 'listbox');

        for (var idx = 0; idx < LANG_OPTIONS.length; idx++) {
            var item = LANG_OPTIONS[idx];
            var optionBtn = document.createElement('button');
            optionBtn.type = 'button';
            optionBtn.className = 'lgs-lang-option' + (item.code === activeLang ? ' is-active' : '');
            optionBtn.setAttribute('role', 'option');
            optionBtn.setAttribute('data-lgs-lang', item.code);
            optionBtn.setAttribute('aria-selected', item.code === activeLang ? 'true' : 'false');
            optionBtn.setAttribute('title', item.name);

            var left = document.createElement('span');
            left.className = 'lgs-lang-option-left';

            var flag = document.createElement('span');
            flag.setAttribute('aria-hidden', 'true');
            flag.textContent = item.flag;

            var name = document.createElement('span');
            name.className = 'lgs-lang-option-name';
            name.textContent = item.name;

            var code = document.createElement('span');
            code.className = 'lgs-lang-option-code';
            code.textContent = item.code === activeLang ? '\u2713' : item.label;

            left.appendChild(flag);
            left.appendChild(name);
            optionBtn.appendChild(left);
            optionBtn.appendChild(code);

            (function (selectedCode) {
                optionBtn.addEventListener('click', function (e) {
                    e.stopPropagation();
                    setLanguage(selectedCode, { persist: true });
                    closeAllDropdowns();
                    trigger.focus();
                });
            })(item.code);

            menu.appendChild(optionBtn);
        }

        trigger.addEventListener('click', function (e) {
            e.stopPropagation();
            var willOpen = !wrap.classList.contains('is-open');
            closeAllDropdowns(wrap);
            wrap.classList.toggle('is-open', willOpen);
            trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            if (willOpen) {
                var activeOpt = menu.querySelector('.lgs-lang-option.is-active');
                if (activeOpt && typeof activeOpt.scrollIntoView === 'function') {
                    activeOpt.scrollIntoView({ block: 'nearest' });
                }
            }
        });

        wrap.appendChild(trigger);
        wrap.appendChild(menu);
        return wrap;
    }

    function mountSwitchers() {
        var mounts = document.querySelectorAll('[data-lgs-switcher]');
        for (var m = 0; m < mounts.length; m++) {
            mounts[m].innerHTML = '';
            mounts[m].appendChild(buildSwitcherElement());
        }
    }

    function init() {
        mountSwitchers();
        applyTranslations();

        document.addEventListener('click', function () {
            closeAllDropdowns();
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                closeAllDropdowns();
            }
        });
    }

    window.LGS_I18N = {
        LANG_OPTIONS: LANG_OPTIONS,
        setLanguage: setLanguage,
        getLanguage: function () { return activeLang; },
        t: function (key) { return translate(key); }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
