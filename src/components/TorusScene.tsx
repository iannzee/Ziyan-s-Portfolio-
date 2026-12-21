"use client";
import { useEffect, useRef } from "react";

/* Theme 2: Metallic Torus — real WebGL (Three.js) torus knot, chrome gradient,
   mouse parallax + scroll rotation, mobile/reduced-motion safe. */
export default function TorusScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, visible = true, disposed = false;
    let cleanup = () => {};
    const load = async () => {
      try {
        // @ts-ignore CDN ESM, no bundled dependency
        const THREE = await import(/* webpackIgnore: true */ "https://unpkg.com/three@0.160.0/build/three.module.js");
        if (disposed) return;
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.innerWidth < 640 ? 1.25 : 1.75, window.devicePixelRatio || 1));
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100); camera.position.z = 7;
        const geo = new THREE.TorusKnotGeometry(1.55, 0.46, window.innerWidth < 640 ? 160 : 260, 36);
        const mat = new THREE.MeshPhysicalMaterial({ color: 0xdfe6f2, metalness: 1, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.12, iridescence: 0.85, iridescenceIOR: 1.6 });
        const knot = new THREE.Mesh(geo, mat); scene.add(knot);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.018, 12, 180), new THREE.MeshBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.55 }));
        ring.rotation.x = 1.15; scene.add(ring);
        const pts = new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({length:260},()=>new THREE.Vector3((Math.random()-0.5)*9,(Math.random()-0.5)*6,(Math.random()-0.5)*4))), new THREE.PointsMaterial({color:0x818cf8,size:0.025,transparent:true,opacity:0.7}));
        scene.add(pts);
        scene.add(new THREE.AmbientLight(0xffffff, 0.7));
        const lights = [[0x38bdf8,60,-4,3,4],[0xe879f9,55,4,-2,3],[0xf59e0b,35,0,4,-2],[0xffffff,40,0,0,6]].map(([c,i,x,y,z]:any)=>{const l=new THREE.PointLight(c,i);l.position.set(x,y,z);scene.add(l);return l;});
        let mx=0,my=0,tx=0,ty=0;
        const onMove=(e:PointerEvent)=>{tx=(e.clientX/window.innerWidth-0.5);ty=(e.clientY/window.innerHeight-0.5);};
        window.addEventListener("pointermove",onMove,{passive:true});
        const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();knot.position.x=w<640?0.7:1.85;knot.position.y=w<640?1.15:0;ring.position.copy(knot.position);};
        resize(); window.addEventListener("resize",resize);
        const io=new IntersectionObserver(([e])=>visible=e.isIntersecting); io.observe(canvas);
        const clock=new THREE.Clock();
        const draw=()=>{const t=clock.getElapsedTime();mx+=(tx-mx)*0.045;my+=(ty-my)*0.045;const s=window.scrollY*0.0012;
          knot.rotation.set(t*0.22+my*0.7+s, t*0.32+mx*0.9+s*1.4, t*0.08);
          knot.position.y=(canvas.clientWidth<640?1.15:0)+Math.sin(t*0.8)*0.12-window.scrollY*0.0006;
          ring.rotation.z=t*0.12; ring.position.y=knot.position.y; pts.rotation.y=t*0.02;
          lights[0].position.x=-4+Math.sin(t*0.6)*1.5; lights[1].position.y=-2+Math.cos(t*0.5)*1.5;
          renderer.render(scene,camera);};
        const loop=()=>{if(visible)draw();raf=requestAnimationFrame(loop);};
        if(reduced)draw();else loop();
        cleanup=()=>{cancelAnimationFrame(raf);io.disconnect();window.removeEventListener("resize",resize);window.removeEventListener("pointermove",onMove);geo.dispose();mat.dispose();renderer.dispose();};
      } catch { canvas.style.background="radial-gradient(circle at 78% 42%,rgba(99,102,241,.35),transparent 34%),radial-gradient(circle at 70% 60%,rgba(232,121,249,.25),transparent 30%)"; }
    };
    load();
    return ()=>{disposed=true;cleanup();};
  },[]);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
