# Tanishq Pal — Personal Portfolio

A little corner of the internet where I bring together my work, experiments, and the things I've been learning along the way.

This portfolio is more than just a list of projects. I wanted to build something that feels like me — a little creative, a little technical, and full of small details that make browsing enjoyable.

**Live Website:** [Add your Vercel deployment URL]

---

## ✦ About the Project

I'm a Full Stack Developer who enjoys turning complicated ideas into simple, usable experiences.

While building this portfolio, I wanted to move away from the usual developer portfolio layouts. Instead, I experimented with a paper-inspired design, scrapbook elements, handwritten typography, playful interactions, and smooth scrolling.

The idea was simple: make a portfolio that feels personal while still presenting my technical work professionally.

## ✦ What's Inside?

### 1. Home
A personal introduction with my name, role, and a little glimpse of what I do.

### 2. About Me
A short introduction, personal photographs presented in a Polaroid-style layout, and a scrolling showcase of my interests and skills.

### 3. Featured Projects
A collection of projects I've built and experimented with.

Each project has its own description, technology tags, preview image, development date, and GitHub repository link.

The project showcase is data-driven, so adding another project doesn't require creating an entirely new component.

### 4. Contact
A dedicated contact section where visitors can reach out and connect with me.

### 5. Little Details
Some of the things I enjoyed experimenting with include:

- Paper-inspired backgrounds and scrapbook elements.
- Responsive layouts for desktop, tablet, and mobile.
- Infinite horizontal scrolling effects.
- Scroll-based project navigation.
- Interactive navigation with active section highlighting.
- Background video audio with playback controls.
- Custom animations and playful visual details.

---

## ✦ Tech Stack

Here's what went into building this portfolio:

| Technology | Usage |
|---|---|
| React.js | Component-based UI |
| Vite | Development environment and build tool |
| JavaScript | Application logic |
| CSS3 | Styling, responsive layouts and animations |
| Lucide React | Icons |
| HTML5 | Page structure |
| Vercel | Deployment |

---

## ✦ Getting Started

Want to run the project locally or experiment with the code?

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/TAQNK/portfolio.git
```

### 2. Navigate into the project

```bash
cd portfolio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### 5. Create a production build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## ✦ Adding Your Own Content

One thing I wanted to keep simple was managing portfolio content.

Personal information, skills, photographs, and projects are maintained through a JavaScript object rather than being hardcoded into every component.

A project follows this structure:

```javascript
{
    title: "Project Name",
    tags: ["REACT", "JAVA", "SPRING BOOT"],
    description: "A brief description of the project.",
    gitLink: "https://github.com/username/project",
    dated: "Dec 19, 2026",
    image: "/project-image.jpg"
}
```

To add another project, simply add another object to the projects array.

### Adding Images and Videos

Place static assets inside the `public` directory.

```text
public/
├── project1.jpg
├── project2.jpg
├── img1.jpeg
├── img2.jpeg
└── videos/
    └── background.mp4
```

Reference them using root-relative paths:

```javascript
image: "/project1.jpg"
```

---

## ✦ Deployment

The portfolio is configured for deployment through Vercel.

The easiest way to deploy it:

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Select Vite as the framework preset.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Click Deploy.

Once GitHub integration is configured, future pushes to the connected production branch can trigger automatic deployments.

---

## ✦ A Little More About Me

Outside development, I enjoy drawing, reading, singing occasionally, and playing volleyball.

I also enjoy exploring new technologies and understanding not just how something works, but why it works that way.

I believe in **smart work over hard work**, paying attention to details, and continuously getting better at what I do.

---

## ✦ Let's Connect

I'm always happy to connect with developers, explore interesting ideas, and collaborate on projects.

- **GitHub:** [TAQNK](https://github.com/TAQNK)
- **LinkedIn:** [Tanishq Pal](https://www.linkedin.com/in/tanishqpal/)
- **Instagram:** [@tanishq_pal_0902](https://www.instagram.com/tanishq_pal_0902/)
- **LeetCode:** [Tanishq](https://leetcode.com/u/tangama/)
- **Email:** tanishqpal175@gmail.com

---

*Built with curiosity, creativity, and lots of little iterations. Thanks for stopping by!* ♡
