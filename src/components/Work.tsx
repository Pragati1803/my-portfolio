import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    num: "01",
    name: "PeerLink",
    category: "P2P File Sharing App",
    tools: "Java, WebSockets, Next.js, Docker, Nginx, REST APIs",
    desc: "Java backend with WebSockets for secure peer-to-peer file transfers using invite codes. Next.js drag-and-drop UI. Orchestrated with Docker & Nginx reverse proxy.",
    link: "https://peer-link-p2-p-file-sharing-app.vercel.app",

  },
  {
    num: "02",
    name: "GAMBIT",
    category: "VSCode Extension",
    tools: "React, TypeScript, Tailwind CSS, Node.js, Express, Socket.IO",
    desc: "Designed VSCode extension for debugging multi-threaded programs. Integrated Docker-based debugger enabling input query handling, used by 15+ engineers.",
    link: "https://github.com/Pragati1803",

  },
  {
    num: "03",
    name: "FusionX",
    category: "Collaborative Code Editor",
    tools: "React, TypeScript, Tailwind, Node.js, Express, Socket.IO, Vercel",
    desc: "Browser-based collaborative code editor for 10-15 users syncing code changes in <100ms. Integrated live chat, user presence, and syntax highlighting for 10+ languages.",
    link: "https://github.com/Pragati1803/FusionX.git",

  },
  {
    num: "04",
    name: "OrderUp",
    category: "AI-enabled Canteen App",
    tools: "React, Node.js, MongoDB, Python, ML (demand forecasting), Razorpay, AWS",
    desc: "Campus food ordering web app with Razorpay. Applied ML-based demand prediction on historical orders to forecast item demand, reducing wait times by 25%.",
    link: "https://order-up-frontend-gray.vercel.app",

  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`, // Use actual scroll width
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Clean up (optional, good practice)
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.num}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p style={{ marginBottom: "15px" }}>{project.tools}</p>
                <p>{project.desc}</p>
              </div>
              <WorkImage image="/images/placeholder.webp" alt={project.name} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
