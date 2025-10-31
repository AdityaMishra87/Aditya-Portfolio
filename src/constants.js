// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';


// Experience Section Logo's
import webverseLogo from './assets/company_logo/webverse_logo.png';
import agcLogo from './assets/company_logo/agc_logo.png';
import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
import nwpintercollegeLogo from './assets/education_logo/nwpintercollege_logo.png';
import bcaLogo from './assets/education_logo/srmu_logo.png';

// Project Section Logo's
import calculatorLogo from './assets/work_logo/calculator.png';
import pasteappLogo from './assets/work_logo/paste_app.png';

import weatherLogo from './assets/work_logo/weatherscr.png'


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      
    ],
  },
  {
    title: 'Backend',
    skills: [

      { name: 'Node JS', logo: nodejsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

 

  export const experiences = [
    {
      id: 0,
      img:0,
      role: "0",
      company: "0",
      date: "0",
      desc: "Worked on multiple academic and personal projects focused on web development, UI design, and programming using HTML, CSS, JavaScript, and Java.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "Node JS",
        "Tailwind CSS",
        "Redux",
       
      ],
    },
    
  ];
  
  export const education = [
    {
      id: 0,
      img: nwpintercollegeLogo,
      school: "N.W.P Inter College, Lucknow",
      date: "Sept 2019 - July 2020",
      grade: "83.83%",
      desc: "I completed my class 10 education from New Wisdom Way Progressive Inter College, Lucknow, under the U.P board, where I studied Science with Computer. ",
      degree: "U.P BOARD(X) -  Science with Computer Application",
    },
    {
      id: 1,
      img: nwpintercollegeLogo,
      school: "N.W.P Inter College, Lucknow",
      date: "Apr 2022 - March 2023",
      grade: "61%",
      desc: "I completed my class 12 education from New Wisdom Way Progressive Inter College, Lucknow, under the U.P board, where I studied Hindi, English, Physics, Chemistry, and Mathematics (PCM) .",
      degree: "U.P BOARD(XII) - PCM " ,
    },
    {
      id: 2,
      img: bcaLogo,
      school: "S.R.M.U",
      date: "Aug 2023 - May 2026",
      grade: "6.45 cgpa ",
      desc: "I’m pursuing a Bachelor Of Computer Application from Shri Ramswaroop Memorial University, Barabanki, with a passion for programming, web development, and creative digital solutions. ",
      degree: "BCA ",
    },
    
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Simple Calculator",
      description:
        "A responsive calculator built using HTML, CSS, and JavaScript to perform basic arithmetic operations with an interactive interface.",
      image: calculatorLogo,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/AdityaMishra87/task3_Calculator",
      webapp: "/",
    },
    {
      id: 1,
      title: "Weather App",
      description:
        "A simple and responsive Weather App built using HTML, CSS, and JavaScript to display real-time weather updates.",
      image: weatherLogo,
      tags: [ "HTML", "CSS", "JavaScript"],
      github: "https://github.com/AdityaMishra87/Weather-Application",
      webapp: "/",
    },
    {
      id: 2,
      title: "Notes Saver Applicaton",
      description:"A responsive Note Saver app built with React and Tailwind CSS to create, edit, and manage notes easily.",
      image: pasteappLogo,
      tags: ["React JS", "API",  "TailwindCSS", "JavaScript"],
      github: "https://github.com/AdityaMishra87/Notes-Saver-Application",
      webapp: "/",
    },
    
   
    
   
    
    
  ];  