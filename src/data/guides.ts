// Guides: /guides/<slug>. Each targets a real "how / what" search Google already shows us for,
// and links to the matching free tool. Section bodies are trusted HTML written here.
import type { ToolSlug } from './tools';

export interface Guide {
  slug: string;
  title: string;        // <title>, ≤ 60 chars
  description: string;  // ≤ 155 chars
  heading: string;      // H1
  lead: string;
  tool: ToolSlug;       // the free tool this guide links to
  toolCta: string;
  sections: { h: string; html: string }[];
  faqs: [string, string][];
}

export const GUIDES_UPDATED = '2026-12-04';

export const GUIDES: Guide[] = [
  {
    slug: 'how-to-check-if-a-website-is-down',
    title: 'How to Check if a Website Is Down (or Just You)',
    description: 'Is a website down for everyone or just you? 6 quick checks to find out, what each error means, and what to do if it’s your own site.',
    heading: 'How to check if a website is down (or just you)',
    lead: 'A site won’t load. Is it down for everyone, or is the problem your connection, DNS or browser? These checks tell you in about a minute.',
    tool: 'website-down-checker',
    toolCta: 'Check any website from our servers now',
    sections: [
      {
        h: '1. Check it from somewhere else',
        html: `<p>The fastest test is to load the site from a different network. Paste the address into our <a href="/tools/website-down-checker">website down checker</a>: it requests the page from our servers and shows the HTTP status code, response time and final URL. If it loads for us but not for you, the site is up and the problem is on your side.</p>
<p>No tool handy? Turn off Wi-Fi on your phone and open the site on mobile data. A different network rules out your router, office firewall and ISP in one step.</p>`,
      },
      {
        h: '2. Rule out your browser',
        html: `<p>Open the page in a private (incognito) window or a different browser. If it works there, clear the site’s cookies and cache, or turn off extensions one by one. Ad blockers and privacy extensions break more sites than you would expect.</p>`,
      },
      {
        h: '3. Rule out DNS',
        html: `<p>If the browser says <strong>“This site can’t be reached”</strong> or <code>DNS_PROBE_FINISHED_NXDOMAIN</code>, your computer couldn’t turn the name into an IP address. Run <code>nslookup example.com</code> in a terminal. If it fails, try a public resolver such as <code>nslookup example.com 1.1.1.1</code>. When that works, your network’s DNS is the problem, not the site.</p>
<p>If the name doesn’t resolve anywhere, the domain itself may have expired. Check it with the <a href="/tools/domain-expiry-checker">domain expiry checker</a>.</p>`,
      },
      {
        h: '4. Read the error the site returns',
        html: `<p>If you get a page back, the status code tells you what failed:</p>
<ul>
<li><strong>500 Internal Server Error</strong>: the site’s code crashed. Down for everyone.</li>
<li><strong>502 Bad Gateway / 504 Gateway Timeout</strong>: a proxy or CDN couldn’t reach the server behind it. Usually down for everyone.</li>
<li><strong>503 Service Unavailable</strong>: overloaded or in maintenance. Often temporary.</li>
<li><strong>403 Forbidden</strong>: the server refused you. Can be just you (blocked IP, country or VPN).</li>
<li><strong>404 Not Found</strong>: the site is up, but that page doesn’t exist.</li>
</ul>
<p>Our <a href="/tools/http-status-checker">HTTP status checker</a> shows the exact code and every redirect on the way.</p>`,
      },
      {
        h: '5. Look for a certificate error',
        html: `<p>“Your connection is not private” or <code>NET::ERR_CERT_DATE_INVALID</code> means the site’s SSL certificate expired or doesn’t match the name. The server is up, but every visitor sees the warning. The <a href="/tools/ssl-checker">SSL certificate checker</a> shows the expiry date and issuer.</p>`,
      },
      {
        h: '6. Check the official status page',
        html: `<p>Bigger services publish a status page, often at <code>status.example.com</code>. If they have declared an incident, it’s not you. Social media searches for “example down” also show quickly whether other people are affected.</p>`,
      },
      {
        h: 'If it’s your own website',
        html: `<p>Work from the outside in: domain (not expired?), DNS (pointing at the right server?), SSL (valid?), hosting (provider status page, server running, disk not full?), then your application logs. Most outages are one of the first four.</p>
<p>Better still, don’t wait for a customer to tell you. An <a href="/">uptime monitor</a> checks your site every minute and emails you the moment it goes down, with the error it saw. UptimeRun is free for 10 websites.</p>`,
      },
    ],
    faqs: [
      ['How do I know if a website is down for everyone?', 'Check it from a different network. A website down checker requests the page from its own servers: if it loads there but not for you, the problem is your connection, DNS or browser.'],
      ['Why does a website work on my phone but not my computer?', 'Usually DNS cache, a browser extension, or your Wi-Fi network blocking it. Try a private window, then flush DNS (ipconfig /flushdns on Windows) or switch to a public DNS resolver like 1.1.1.1.'],
      ['What does 503 Service Unavailable mean?', 'The server is up but refusing requests for now, often because it’s overloaded or in maintenance. It is usually temporary and affects everyone.'],
      ['How can I get alerted when my website goes down?', 'Use an uptime monitor. It checks your site every few minutes from outside and emails you when it stops responding. UptimeRun is free for up to 10 websites.'],
    ],
  },
  {
    slug: 'what-happens-when-a-domain-expires',
    title: 'What Happens When a Domain Expires? Timeline & Fixes',
    description: 'What happens when your domain expires: when the site goes down, the grace and redemption periods, what it costs to get it back, and how to avoid it.',
    heading: 'What happens when a domain expires?',
    lead: 'Your website and email stop working, then the domain moves through grace and redemption periods before anyone else can register it. Here is the timeline and how to get it back.',
    tool: 'domain-expiry-checker',
    toolCta: 'Check your domain’s expiry date now',
    sections: [
      {
        h: 'The short answer',
        html: `<p>When a domain expires, the registrar usually stops it from resolving within a few days, so your <strong>website and email stop working</strong>. You can still renew it at the normal price for a while, then only for an extra restore fee, and after that the domain is deleted and anyone can register it.</p>`,
      },
      {
        h: 'The typical timeline for .com, .net and .org',
        html: `<p>Exact days depend on your registrar and the domain ending, but most generic domains follow this path:</p>
<ul>
<li><strong>Day 0, expiry:</strong> the registration ends. Many registrars point the domain at a parking or “renew now” page, so your site goes offline. Email to your domain starts bouncing.</li>
<li><strong>Grace period (usually up to 30–45 days):</strong> you can renew at the normal price, or close to it. Everything comes back once DNS updates.</li>
<li><strong>Redemption period (about 30 days):</strong> the domain is pulled from your account. You can still get it back, but the registrar charges a restore fee on top of the renewal, often far more than a year’s renewal.</li>
<li><strong>Pending delete (about 5 days):</strong> nobody can renew or restore it.</li>
<li><strong>Released:</strong> the domain is available to anyone. Valuable names are often caught by drop-catching services within seconds.</li>
</ul>
<p>Country domains (.uk, .de, .in, .io and so on) have their own rules and can be shorter. Check your registrar’s renewal policy for the exact numbers.</p>`,
      },
      {
        h: 'Why the website goes down',
        html: `<p>Your site’s server keeps running. What breaks is the name: the registrar changes or removes the nameservers, so visitors’ browsers can’t find your server. That is why an expired domain looks like a DNS error (“This site can’t be reached”) or shows a registrar parking page instead of your site.</p>`,
      },
      {
        h: 'How to get an expired domain back',
        html: `<ul>
<li>Log in to your registrar and renew it. In the grace period this is usually instant at the normal price.</li>
<li>In the redemption period, contact the registrar’s support and pay the restore fee.</li>
<li>After renewing, give DNS a few hours to update. Check that the site loads and email arrives again.</li>
<li>If the domain was already released and someone else registered it, your only options are buying it from them or, for trademark abuse, a UDRP dispute.</li>
</ul>`,
      },
      {
        h: 'How to make sure it never happens',
        html: `<ul>
<li>Turn on <strong>auto-renew</strong>, and keep the card on file up to date. An expired card is the most common reason domains lapse.</li>
<li>Make sure the registrar’s contact email is one you read, and isn’t on the same domain that could expire.</li>
<li>Renew important domains for several years at once.</li>
<li>Check the expiry date now with our <a href="/tools/domain-expiry-checker">domain expiry checker</a>, which reads it straight from the registry.</li>
<li>Get an alert before it’s too late. UptimeRun’s <a href="/pricing">Pro plan</a> watches your domain and SSL expiry dates and emails you weeks ahead, alongside <a href="/">uptime monitoring</a>.</li>
</ul>`,
      },
    ],
    faqs: [
      ['How long after a domain expires does the website go down?', 'Often the same day or within a few days. Many registrars switch the domain to a parking page right after expiry, so the site and email stop working well before the domain is deleted.'],
      ['Can I renew a domain after it expires?', 'Yes. During the grace period you renew at about the normal price. In the redemption period you can still restore it, but with an extra restore fee. After that it is deleted and released.'],
      ['How long is the domain redemption period?', 'For most generic domains like .com it is about 30 days, followed by about 5 days of pending delete. Country domains have their own rules.'],
      ['Does an expired domain affect SEO?', 'A few days offline usually recovers. If the domain is deleted and someone else registers it, you lose the backlinks and rankings tied to it, so renew as fast as possible.'],
    ],
  },
  {
    slug: '301-vs-302-redirect',
    title: '301 vs 302 Redirect: Differences and SEO Impact',
    description: '301 vs 302 redirect explained: permanent vs temporary, how Google treats each, when to use 307 and 308, and how to check which one your URL uses.',
    heading: '301 vs 302 redirect: which one should you use?',
    lead: 'Both send visitors to a new URL. The difference is what they tell browsers and search engines: is the move permanent, or temporary?',
    tool: 'http-status-checker',
    toolCta: 'See which redirect a URL uses',
    sections: [
      {
        h: 'The short answer',
        html: `<p>Use a <strong>301</strong> when a page has moved for good: a new domain, HTTP to HTTPS, a changed URL. Use a <strong>302</strong> only when the move is temporary and the original URL will come back, like a page under maintenance or a short campaign.</p>`,
      },
      {
        h: '301 Moved Permanently',
        html: `<ul>
<li>Tells search engines to index the new URL and pass the old URL’s ranking signals to it.</li>
<li>Browsers may cache it, so visitors who saw it once can keep being redirected even after you remove it.</li>
<li>Right for: site migrations, http → https, non-www → www (or the reverse), merged or renamed pages.</li>
</ul>`,
      },
      {
        h: '302 Found (temporary)',
        html: `<ul>
<li>Tells search engines to keep the original URL indexed, because it will return.</li>
<li>Not cached by default, so you can change or remove it freely.</li>
<li>Right for: A/B tests, temporary maintenance pages, sending users to a login page, geo or language routing.</li>
</ul>
<p>Google says that if a 302 stays in place for a long time it may treat it like a 301. Still, use the code that matches your intent so you don’t depend on that guess.</p>`,
      },
      {
        h: 'What about 307 and 308?',
        html: `<p>These are the stricter versions. <strong>307</strong> is temporary like 302 and <strong>308</strong> is permanent like 301, but both guarantee the browser repeats the same method and body. That matters for forms and APIs: a POST redirected with 301 or 302 may turn into a GET, while 307 and 308 keep it a POST.</p>`,
      },
      {
        h: 'Common redirect mistakes',
        html: `<ul>
<li><strong>Redirect chains:</strong> http → https → www → final page. Each hop adds delay. Point every old URL straight at the final one.</li>
<li><strong>Redirect loops:</strong> A → B → A. Browsers show “too many redirects”.</li>
<li><strong>302 for a permanent move:</strong> the old URL can stay in search results instead of the new one.</li>
<li><strong>Redirecting everything to the home page:</strong> Google may treat it as a soft 404. Redirect to the closest matching page instead.</li>
</ul>
<p>Our <a href="/tools/http-status-checker">HTTP status and redirect checker</a> shows every hop, its status code and timing, so chains and loops are easy to spot.</p>`,
      },
    ],
    faqs: [
      ['Is a 301 or 302 better for SEO?', 'For a permanent move, 301. It tells search engines to index the new URL and pass the old one’s signals to it. A 302 tells them to keep the old URL because it will come back.'],
      ['Does a 302 redirect pass link value?', 'Google says it can, and a long-standing 302 may be treated like a 301. But it keeps the original URL indexed, so use 301 when the move is permanent.'],
      ['What is the difference between 302 and 307?', 'Both are temporary. A 307 guarantees the browser repeats the same method and body, so a POST stays a POST. With a 302 many clients switch to GET.'],
      ['How do I check what redirect a URL uses?', 'Run it through an HTTP status checker. It follows each hop and shows the code (301, 302, 307, 308) and where it points.'],
    ],
  },
  {
    slug: 'how-to-check-ssl-certificate-expiry-date',
    title: 'How to Check an SSL Certificate Expiry Date (3 Ways)',
    description: 'Check when an SSL certificate expires: in the browser, with an online SSL checker, or with one OpenSSL command. Plus what happens when it expires.',
    heading: 'How to check an SSL certificate’s expiry date',
    lead: 'An expired certificate puts a full-page security warning in front of every visitor. Here are three ways to see when yours expires.',
    tool: 'ssl-checker',
    toolCta: 'Check a certificate’s expiry date now',
    sections: [
      {
        h: '1. In your browser',
        html: `<p>Open the site, click the icon to the left of the address bar, then <strong>Connection is secure → Certificate is valid</strong> (Chrome and Edge) or <strong>Connection secure → More information → View certificate</strong> (Firefox). The “Valid to” or “Expires on” line is the expiry date.</p>`,
      },
      {
        h: '2. With an online SSL checker',
        html: `<p>Paste the domain into our <a href="/tools/ssl-checker">SSL certificate checker</a>. It connects to the server and shows the expiry date, days left, issuer and the names the certificate covers. It works for any public site, and it sees the same certificate your visitors get.</p>`,
      },
      {
        h: '3. From the command line',
        html: `<p>With OpenSSL installed (macOS, Linux, or Git Bash on Windows), run:</p>
<p><code>echo | openssl s_client -connect example.com:443 -servername example.com 2&gt;/dev/null | openssl x509 -noout -enddate</code></p>
<p>It prints a line like <code>notAfter=Mar 1 12:00:00 2027 GMT</code>. Keep <code>-servername</code>: without it, servers that host many sites may return a different certificate.</p>`,
      },
      {
        h: 'What happens when an SSL certificate expires',
        html: `<p>Browsers block the page with “Your connection is not private” (<code>NET::ERR_CERT_DATE_INVALID</code>). Most visitors leave, API clients and webhooks fail, and some apps stop working completely. The server is fine; the trust is gone until a new certificate is installed.</p>`,
      },
      {
        h: 'Certificates are getting shorter',
        html: `<p>The industry is cutting the maximum certificate lifetime in steps: from 398 days to 200 days in March 2026, then 100 days in 2027 and 47 days by 2029. Free Let’s Encrypt certificates already last 90 days. Shorter certificates mean more renewals, so automatic renewal plus an independent expiry alert is now the safe setup.</p>`,
      },
      {
        h: 'Never miss an expiry again',
        html: `<ul>
<li>Use automatic renewal (Let’s Encrypt with Certbot, or your host’s or CDN’s managed certificates).</li>
<li>Check that renewal actually installed the new certificate: auto-renewal can fail silently because of DNS changes, firewalls or an expired payment card.</li>
<li>Get an alert from outside your server. UptimeRun’s <a href="/pricing">Pro plan</a> watches SSL and domain expiry dates and emails you weeks before, together with <a href="/">uptime monitoring</a>.</li>
</ul>`,
      },
    ],
    faqs: [
      ['How do I check when an SSL certificate expires?', 'Click the padlock in your browser and view the certificate, use an online SSL checker, or run openssl s_client with openssl x509 -noout -enddate.'],
      ['What happens if my SSL certificate expires?', 'Browsers show a full-page “Your connection is not private” warning, most visitors leave, and API clients refuse to connect until a new certificate is installed.'],
      ['How long is an SSL certificate valid?', 'Since March 2026 the maximum is 200 days, dropping to 100 days in 2027 and 47 days by 2029. Let’s Encrypt certificates last 90 days.'],
      ['How early should I renew an SSL certificate?', 'Automated setups renew about 30 days before expiry. Get an alert at least 2 weeks ahead so you have time to fix a failed renewal.'],
    ],
  },
];
