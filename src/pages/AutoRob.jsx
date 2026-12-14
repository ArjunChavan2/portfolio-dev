// Course portfolio for AutoRob (EECS 367): Projects 1 to 4.
import { useEffect } from 'react';
import { applyMeta, PAGES } from '../seo';
import { asset } from '../site';
import '../styles/autorob.css';

const media = (name) => asset(`media/autorob/${name}`);
const repo = (name) => `https://github.com/ArjunChavan2/${name}`;

const PROJECTS = [
  {
    title: 'Project 1: A* path planning',
    href: repo('A-Star-Path-Planning'),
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
    text: [
      'A real-time physics simulator for a planar arm with 2 or 3 links. I implemented the arm dynamics, four numerical integrators (Euler, midpoint, Verlet and RK4), a PID controller for each joint, and closed-form inverse kinematics to move the end effector to a clicked target.',
    ],
    image: 'p2-pendularm.jpg',
    caption: 'The 3-link arm under PID control. The purple trail is the path of the end effector.',
  },
  {
    title: 'Project 3: Forward kinematics',
    href: repo('Forward-Kinematics'),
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
    text: [
      'Iterative inverse kinematics for URDF robots: a geometric Jacobian, then steps by either the Jacobian transpose or a damped pseudoinverse until the end effector reaches the target.',
    ],
    image: 'p4-ik.jpg',
    caption: 'A 3-link arm reaching a clicked target in 10 steps, with 4.29 mm of error.',
  },
];

export default function AutoRob() {
  useEffect(() => { applyMeta(PAGES.autorob); }, []);
  return (
    <article className="page-autorob container">
      <h1>AutoRob portfolio</h1>
      <p className="ar-lede">
        My work on Projects 1 through 4 of AutoRob (EECS 367) at the University of Michigan. Each project
        adds to one robot runtime that I built with AI coding tools, as the course intends.
      </p>
      {PROJECTS.map((p) => (
        <section key={p.title} aria-label={p.title}>
          <div>
            <h2>{p.title}</h2>
            {p.text.map((t) => <p key={t}>{t}</p>)}
            <a className="text-link" href={p.href} target="_blank" rel="noreferrer">Source on GitHub →</a>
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
    </article>
  );
}
