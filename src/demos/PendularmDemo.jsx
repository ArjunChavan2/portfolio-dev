import { useEffect, useRef, useState } from 'react';
import PlanarArm from './PlanarArm';
import { closedFormIk, DT, INTEGRATORS, step } from './pendularm';
import { points } from './ik';

const rest = () => ({ q: [0, 0, 0], qd: [0, 0, 0], integral: [0, 0, 0] });

export default function PendularmDemo() {
  const [target, setTarget] = useState([1.2, 1.6]);
  const [pid, setPid] = useState(true);
  const [method, setMethod] = useState('rk4');
  const [q, setQ] = useState([0, 0, 0]);
  const sim = useRef(rest());
  const setpoint = useRef(closedFormIk(1.2, 1.6));

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame;
    let last = performance.now();
    const tick = (now) => {
      // Reduced motion: jump to where the controller would settle.
      if (still && pid) sim.current = { ...rest(), q: setpoint.current };
      else {
        // Capped so a hidden tab does not replay minutes of physics on return.
        for (let t = Math.min((now - last) / 1000, 0.05); t >= DT; t -= DT) {
          sim.current = step(sim.current, setpoint.current, method, pid);
        }
        // shortcut: Euler with the PID off can blow up; restart instead of drawing NaN.
        if (!sim.current.q.every(Number.isFinite)) sim.current = rest();
      }
      last = now;
      setQ(sim.current.q);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [pid, method]);

  const aim = (p) => {
    const goal = closedFormIk(...p);
    if (!goal) return;
    setTarget(p);
    setpoint.current = goal;
  };

  return (
    <div className="demo">
      <div className="demo-toolbar">
        <button type="button" className="btn btn-primary" aria-pressed={pid} onClick={() => setPid((on) => !on)}>
          {pid ? 'Turn PID off' : 'Turn PID on'}
        </button>
        <label>
          Integrator{' '}
          <select value={method} onChange={(e) => setMethod(e.target.value)}>
            {Object.keys(INTEGRATORS).map((m) => <option key={m}>{m}</option>)}
          </select>
        </label>
      </div>
      <PlanarArm joints={points(q, [1, 1, 1])} target={target} reach={3} onTarget={aim} label="Three-link arm under gravity. Click to set a target." />
      <p className="demo-hint">Click to move the target. Turn the PID off and the arm swings under gravity.</p>
    </div>
  );
}
