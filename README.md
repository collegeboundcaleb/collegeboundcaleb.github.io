# Caleb Carpenter — Software Engineer

I turn slow, old workflows into software people actually like using.

**[Portfolio](https://collegeboundcaleb.github.io)** ·
**[Resume](public/Caleb_Carpenter_Resume.pdf)** ·
**[LinkedIn](https://www.linkedin.com/in/caleb-carpenter-software)** ·
**[caleb.carpenter.swe@gmail.com](mailto:caleb.carpenter.swe@gmail.com)**

I'm a full-stack engineer working in C#, .NET, Vue and TypeScript. I'm finishing an Honors B.S. in
Computer Science at the University of Arkansas (May 2027, GPA 3.85) and am **open to full-time
software engineering roles**.

## Highlights

- **About 150 hours saved per year** by a C#/.NET and Vue.js app I built at ArcBest to replace a manual COBOL workflow.
- **80% perfect exam score rate** in a pilot with 15 nursing students, which my XR patient simulation research contributed to.
- **Founder and President of XR at Arkansas**, a student organization of 10+ developers.

## Experience

| Role | Where | When |
| --- | --- | --- |
| Software Engineer, Part-Time | ArcBest | Aug 2026 – Present |
| Software Engineer, Intern | ArcBest | Jun – Jul 2026 |
| Undergraduate Research Assistant | Institute for Integrative and Innovative Research (I³R) | Feb 2025 – Present |

## Selected work

| Project | What it does | Built with |
| --- | --- | --- |
| [Collar Scholars Web Portal](https://collar-scholars-website.vercel.app) | Live role-based portal for a student organization that raises future service dogs | Vue, TypeScript, Vuetify, Supabase, Vercel |
| Hurricane Express Driver App *(in progress)* | Capstone with a team of 6: a driver app paired with an admin web portal | React Native |
| XR Medical Simulation *(research)* | Nursing students practice clinical and communication skills with a patient who talks back | C#, Unity, LLMs |

## Skills

**Languages:** C#, TypeScript, JavaScript, C++, Python, Java, SQL, HTML, CSS  
**Frameworks:** .NET, ADO.NET, Vue.js, Vuetify, React Native, Unity, OpenXR, Vuforia  
**Data and tools:** REST APIs, DB2, Supabase, Git, DevOps, Linux, OpenAPI, Swagger, LLMs

---

# About this repository

This is the source for my portfolio site, built with Vue 3, TypeScript and Vite.

## Run it

```sh
npm install
npm run dev      # local preview with hot reload
npm run build    # type-check and build into dist/
npm run preview  # serve the built site
```

## Update it

| To change…               | Edit                                                      |
| ------------------------ | --------------------------------------------------------- |
| Projects, jobs, skills   | `src/data/content.ts`                                     |
| Photos                   | Add files to `src/assets/photos/` (see its README)        |
| Resume                   | Replace `public/Caleb_Carpenter_Resume.pdf`               |
| Headline and intro       | `src/components/HeroSection.vue`                          |
| XR at Arkansas           | `src/components/ExperienceSection.vue`                    |
| Education                | `src/components/AboutSection.vue`                         |
| Colors and fonts         | `src/styles/base.css`                                     |

## Publish it

Pushing to `main` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`.

One-time setup: in the repository on GitHub, go to **Settings → Pages → Build and deployment**
and set **Source** to **GitHub Actions**. Do this before the first push, otherwise Pages serves the
unbuilt source and the page is blank.
