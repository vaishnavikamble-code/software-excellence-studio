# Software Excellence Studio

# ROLE
You are a senior UI/UX designer, PHP developer, frontend architect and enterprise website specialist.

# OBJECTIVE
Design and develop a complete, premium-quality, modern, responsive corporate website for a software development company.

Use the attached website screenshots as the design and content reference. Understand the layout, sections, company services, messaging and business objectives. Create a significantly improved design rather than copying the existing website.

The website must communicate trust, innovation, technical expertise, professionalism and enterprise-level software development capabilities.

# 1. TECHNOLOGY REQUIREMENTS

Use:
- PHP 8+ for server-side development.
- HTML5 for semantic structure.
- CSS3 for styling.
- JavaScript for interactions.
- Bootstrap 5 only where necessary.
- MySQL if database storage is needed for the contact form.
- Font Awesome or Lucide icons.

Use the supplied CSS file as the primary design system. Do not replace its color palette or typography.

# 2. BRAND COLORS — STRICTLY FOLLOW

Use these exact colors:

- Primary: #6633CC
- Dark: #26394C
- Secondary: #69677A
- Accent: #24C8D8
- Background: #F7F9FC
- Cards: #FFFFFF

Color usage:
- Primary purple for headings, links, buttons and brand elements.
- Dark navy for body headings, navigation and important text.
- Secondary grey for paragraphs and supporting information.
- Cyan for small highlights, icons and decorative accents.
- Light background for sections.
- White for cards and content surfaces.

IMPORTANT:
Keep text dark and readable. Never use white text on light backgrounds. Avoid excessive purple or cyan backgrounds. Maintain consistent contrast.

# 3. TYPOGRAPHY — STRICTLY FOLLOW

Use Google Fonts:

- Logo: Michroma
- All headings: Roboto Slab
- Paragraphs, navigation and buttons: Barlow

Maintain consistent font weights, sizes, line heights and spacing.

# 4. WEBSITE STRUCTURE

Develop the following sections:

## A. Header
- Professional company logo and tagline.
- Sticky navigation bar.
- Home.
- Services with dropdown.
- Industries with dropdown.
- Products with dropdown.
- Approach with dropdown.
- Company with dropdown.
- Blog.
- Contact Us button.
- Responsive mobile navigation.

## B. Hero Section
Create an impressive first impression.

Include:
- Strong business-oriented headline.
- Short description explaining the company's expertise.
- Primary CTA: Explore Our Services.
- Secondary CTA: Contact Us.
- Relevant software development / technology illustration.
- Subtle brand-colored gradients and decorative elements.

Avoid excessive animation.

## C. Company Advantages
Present four attractive feature cards:

1. Guarantee of Success.
2. Warranty.
3. Transparency.
4. Unique Offerings.

Each card should have:
- Professional icon.
- Heading.
- Short description.
- Consistent spacing.

Use a clean horizontal layout on desktop and responsive grid on mobile.

## D. About the Company
Explain the company's philosophy and its commitment to software excellence.

Use:
- Compelling heading.
- Meaningful company description.
- Supporting illustration or image.
- Key benefits.
- Learn More CTA.

## E. Our Offerings
Create three premium service cards:

1. Application Development.
2. Modernization.
3. Consulting.

Each card must contain an icon, heading, description and Read More link.

## F. AI & Generative AI Solutions
Create a dedicated section containing:

1. Generative AI Applications.
2. AI Automation.
3. NLP & Document Intelligence.
4. AI Chatbots.

Use attractive cards with modern icons and clear descriptions.

## G. Need Help Choosing?
Create a professional CTA section inviting visitors to contact the company.

## H. Sample Engagements / Case Studies
Display project examples:

- GenAI POC for EdTech.
- Manufacturing.
- Gaming Modernization.
- NLP for HR Intelligence.
- Turnaround Consulting.
- RAD for IoT.

Use consistent cards with project descriptions and Read More links.

## I. Client Testimonials
Create an elegant testimonial section featuring:
- Client feedback.
- Client name.
- Organization.
- Country.
- Optional testimonial slider.

## J. Final CTA
Use an attractive section with the heading:

"Ready to Carve Out Your Success Story with Us?"

Include a Contact Us button.

## K. Footer
Include:
- Company logo and description.
- Company registration information.
- Services.
- About.
- Blog.
- Contact details.
- Social media links.
- Copyright information.

# 5. DESIGN QUALITY REQUIREMENTS

The website must look like a professionally designed software development company's website.

Follow these design principles:

1. Use consistent spacing and alignment.
2. Create a clear visual hierarchy.
3. Use premium-looking cards with subtle shadows.
4. Apply rounded corners consistently.
5. Use subtle hover effects.
6. Maintain consistent icon sizes.
7. Avoid oversized empty sections.
8. Avoid overlapping content.
9. Prevent text clipping and horizontal scrolling.
10. Use appropriate image sizes and aspect ratios.
11. Keep all text readable.
12. Maintain consistent section widths.
13. Use responsive layouts for desktop, tablet and mobile.
14. Do not stretch content across the entire screen unnecessarily.

# 6. PHP PROJECT STRUCTURE

Create reusable PHP components.

Suggested structure:

- index.php
- includes/header.php
- includes/footer.php
- includes/navigation.php
- includes/config.php
- pages/about.php
- pages/services.php
- pages/contact.php
- assets/css/style.css
- assets/css/acism-xsemble-theme.css
- assets/js/main.js
- assets/images/

Use PHP includes to avoid repeating header and footer code.

Implement functional navigation, dropdowns, mobile menu and contact form.

Use secure PHP form validation and sanitization. Do not expose database credentials.

# 7. IMPORTANT IMPLEMENTATION RULES

- Use the supplied CSS file as the foundation.
- Preserve the specified colors and fonts.
- Do not introduce unrelated color palettes.
- Do not use excessive gradients.
- Do not create large solid-color blocks like the problematic sections in the reference screenshots.
- Use dark text on light backgrounds.
- Do not use placeholder icons or broken images.
- Do not leave buttons and navigation links non-functional.
- Avoid unnecessary CSS duplication.
- Keep PHP, CSS and JavaScript organized.
- Ensure the website works correctly on localhost using XAMPP.

# 8. FINAL EXPECTATION

Deliver a complete, functional, visually polished corporate website.

The final result should feel modern, trustworthy, elegant, unique and suitable for a professional software development company.

Prioritize design quality, readability, responsiveness, consistency and clean PHP architecture.

Before completing the project, test all pages, navigation links, responsive layouts, images, forms and browser console errors.

Do not just provide a design explanation. Generate the actual working project files and complete source code.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1ad430ee-60b5-597e-9db1-e047a7244e24).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
