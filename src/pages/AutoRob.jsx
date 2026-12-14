// Course portfolio for AutoRob (EECS 367): Projects 1 to 4.
import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { applyMeta, PAGES } from '../seo';
import { asset } from '../site';
// The demo band and frame styles are shared with the project pages.
import '../styles/project-detail.css';
import '../styles/autorob.css';

const media = (name) => asset(`media/autorob/${name}`);
const repo = (name) => `https://github.com/ArjunChavan2/${name}`;

const DEMOS = {
  astar: { label: 'A* planner', Demo: lazy(() => import('../demos/AStarDemo')) },
  fk: { label: 'Forward kinematics', Demo: lazy(() => import('../demos/FkDemo')) },
};

// Looked up by title so the case study links follow the slugs in slugs.json.
const caseStudy = (title) => `/projects/${projects.find((p) => p.title === title).slug}`;

const PROJECTS = [
  {
    title: 'Project 1: A* path planning',
    href: repo('A-Star-Path-Planning'),
    study: caseStudy('A* Path Planning and MBot Navigation'),
    facts: '4-connected A* · binary min-heap · MBot Omni',
    text: [
      'I built a ROS-style runtime in Python (standard library only) with topics and services over a rosbridge-style TCP and JSON gateway. On top of it run a binary min-heap written from scratch and an A* planner over 2D occupancy grids.',
      'To drive a real MBot Omni, the runtime talks to the MBot Bridge websocket: it reads the SLAM map and pose, plans with the same A*, and sends the path to the robot\'s onboard controller. Unknown cells count as obstacles, so the planner never routes through unseen space.',
    ],
    video: 'p1-mbot',
    caption: 'My Project 1 navigation system driving an MBot Omni through a maze, with the planned path on the laptop.',
  },
  {
    title: 'Project 2: Pendularm',
    href: repo('Pendularm'),
    facts: '2 and 3 links · 4 integrators · PID',
    text: [
      'A real-time physics simulator for a planar arm with 2 or 3 links. I implemented the arm dynamics, four numerical integrators (Euler, midpoint, Verlet and RK4), a PID controller for each joint, and closed-form inverse kinematics to move the end effector to a clicked target.',
    ],
    image: 'p2-pendularm.jpg',
    caption: 'The 3-link arm under PID control. The purple trail is the path of the end effector.',
  },
  {
    title: 'Project 3: Forward kinematics',
    href: repo('Forward-Kinematics'),
    study: caseStudy('Forward and Inverse Kinematics for URDF Robots'),
    facts: 'URDF parser · /tf every 0.1 s · RX200',
    text: [
      'A URDF parser and forward kinematics solver that place every link of a robot from its joint angles. Nodes publish the transforms over the same gateway, and a state machine steps through saved choreographies.',
      'I ran a choreography on a real RX200 arm from a browser control panel that draws the arm with forward kinematics.',
    ],
    video: 'p3-rx200',
    caption: 'The RX200 arm performing a wave choreography sent from my Project 3 runtime.',
  },
  {
    title: 'Project 4: Inverse kinematics',
    href: repo('Inverse-Kinematics'),
    facts: '10 steps · 4.29 mm error · 3-link sim',
    text: [
      'Iterative inverse kinematics for URDF robots: a geometric Jacobian, then steps by either the Jacobian transpose or a damped pseudoinverse until the end effector reaches the target.',
    ],
    image: 'p4-ik.jpg',
    caption: 'A 3-link arm reaching a clicked target in 10 steps, with 4.29 mm of error.',
  },
];

export default function AutoRob() {
  useEffect(() => { applyMeta(PAGES.autorob); }, []);
  const [demo, setDemo] = useState('astar');
  const { Demo } = DEMOS[demo];
  return (
    <article className="page-project page-autorob">
      <header className="container">
      <h1>AutoRob portfolio</h1>
      <p className="ar-lede">
        My work on Projects 1 through 4 of AutoRob (EECS 367) at the University of Michigan. Each project
        adds to one robot runtime that I built with AI coding tools, as the course intends.
      </p>
      </header>
      <section className="pd-band pd-demo on-dark" aria-labelledby="demo-title">
        <div className="container">
          <div className="pd-demo-head">
            <h2 id="demo-title">Try it in the browser</h2>
            <p>Browser versions of the Project 1 planner and the Project 3 kinematics.</p>
          </div>
          <div className="segmented" role="group" aria-label="Demo">
            {Object.entries(DEMOS).map(([key, d]) => (
              <button key={key} type="button" className={key === demo ? 'active' : ''} aria-pressed={key === demo} onClick={() => setDemo(key)}>
                {d.label}
              </button>
            ))}
          </div>
          <Suspense fallback={<div className="demo-loading">Loading demo…</div>}>
            <Demo />
          </Suspense>
        </div>
      </section>
      <div className="container">
      {PROJECTS.map((p) => (
        <section key={p.title} className="ar-project" aria-label={p.title}>
          <div>
            <h2>{p.title}</h2>
            <p className="ar-facts">{p.facts}</p>
            {p.text.map((t) => <p key={t}>{t}</p>)}
            <p className="ar-links">
              {p.study && <Link viewTransition className="text-link" to={p.study}>Case study →</Link>}
              <a className="text-link" href={p.href} target="_blank" rel="noreferrer">Source on GitHub →</a>
            </p>
          </div>
          <figure>
            {p.video ? (
              <video controls preload="metadata" playsInline poster={media(`${p.video}.jpg`)} aria-label={p.caption}>
                <source src={media(`${p.video}.mp4`)} type="video/mp4" />
              </video>
            ) : (
              <img src={media(p.image)} alt={p.caption} loading="lazy" />
            )}
            <figcaption>{p.caption}</figcaption>
          </figure>
        </section>
      ))}
      </div>
    </article>
  );
}
