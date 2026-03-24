import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import chroma from 'chroma-js';
import { useTheme } from '../contexts/ThemeContext';

const dawnColors = ['#FFB5A7', '#FCD5CE', '#F8EDEB', '#E8C4C4', '#D4A5A5', '#F9DCC4'];
const nightColors = ['#2D3047', '#4A5568', '#6B7C93', '#8896AB', '#1A1B2E', '#3D4663'];

class Polyline {
  points: THREE.Vector3[];
  count: number;
  geometry: THREE.BufferGeometry;
  position: Float32Array;
  prev: Float32Array;
  next: Float32Array;

  constructor(params: { points: THREE.Vector3[] }) {
    this.points = params.points;
    this.count = params.points.length;
    this.geometry = new THREE.BufferGeometry();
    this.position = new Float32Array(this.count * 3 * 2);
    this.prev = new Float32Array(this.count * 3 * 2);
    this.next = new Float32Array(this.count * 3 * 2);
    this.init();
    this.updateGeometry();
  }

  init() {
    const side = new Float32Array(this.count * 1 * 2);
    const uv = new Float32Array(this.count * 2 * 2);
    const index = new Uint16Array((this.count - 1) * 3 * 2);

    for (let i = 0; i < this.count; i++) {
      const i2 = i * 2;
      side.set([-1, 1], i2);
      const v = i / (this.count - 1);
      uv.set([0, v, 1, v], i * 4);

      if (i === this.count - 1) continue;
      index.set([i2 + 0, i2 + 1, i2 + 2], (i2 + 0) * 3);
      index.set([i2 + 2, i2 + 1, i2 + 3], (i2 + 1) * 3);
    }

    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.position, 3));
    this.geometry.setAttribute('prev', new THREE.BufferAttribute(this.prev, 3));
    this.geometry.setAttribute('next', new THREE.BufferAttribute(this.next, 3));
    this.geometry.setAttribute('side', new THREE.BufferAttribute(side, 1));
    this.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    this.geometry.setIndex(new THREE.BufferAttribute(index, 1));
  }

  updateGeometry() {
    const tmp = new THREE.Vector3();

    this.points.forEach((p, i) => {
      p.toArray(this.position, i * 3 * 2);
      p.toArray(this.position, i * 3 * 2 + 3);

      if (!i) {
        tmp.copy(p).sub(this.points[i + 1]).add(p);
        tmp.toArray(this.prev, i * 3 * 2);
        tmp.toArray(this.prev, i * 3 * 2 + 3);
      } else {
        p.toArray(this.next, (i - 1) * 3 * 2);
        p.toArray(this.next, (i - 1) * 3 * 2 + 3);
      }

      if (i === this.points.length - 1) {
        tmp.copy(p).sub(this.points[i - 1]).add(p);
        tmp.toArray(this.next, i * 3 * 2);
        tmp.toArray(this.next, i * 3 * 2 + 3);
      } else {
        p.toArray(this.prev, (i + 1) * 3 * 2);
        p.toArray(this.prev, (i + 1) * 3 * 2 + 3);
      }
    });

    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.prev.needsUpdate = true;
    this.geometry.attributes.next.needsUpdate = true;
  }
}

export function WebGLBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();
  const sceneRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    animationId: number;
    uTime: { value: number };
  } | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const colors = isDark ? nightColors : dawnColors;
    const conf = {
      nx: 40,
      ny: 100,
      cscale: chroma.scale(colors).mode('lch'),
      darken: isDark ? 0.5 : -1,
      angle: Math.PI / 3,
      timeCoef: 0.1,
    };

    const rnd = (min: number, max: number) => Math.random() * (max - min) + min;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    const camera = new THREE.PerspectiveCamera();
    const scene = new THREE.Scene();
    const uTime = { value: 0 };
    const uTimeCoef = { value: conf.timeCoef };

    const updateSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    updateSize();
    window.addEventListener('resize', updateSize);

    const vertexShader = `
      uniform float uTime, uTimeCoef;
      uniform float uSize;
      uniform mat2 uMat2;
      uniform vec3 uRnd1;
      uniform vec3 uRnd2;
      uniform vec3 uRnd3;
      uniform vec3 uRnd4;
      uniform vec3 uRnd5;
      attribute vec3 next, prev;
      attribute float side;
      varying vec2 vUv;

      vec2 dp(vec2 sv) {
        return (1.5 * sv * uMat2);
      }

      void main() {
        vUv = uv;
        vec2 pos = dp(position.xy);
        vec2 normal = dp(vec2(1, 0));
        normal *= uSize;

        float time = uTime * uTimeCoef;
        vec3 rnd1 = vec3(cos(time * uRnd1.x + uRnd3.x), cos(time * uRnd1.y + uRnd3.y), cos(time * uRnd1.z + uRnd3.z));
        vec3 rnd2 = vec3(cos(time * uRnd2.x + uRnd4.x), cos(time * uRnd2.y + uRnd4.y), cos(time * uRnd2.z + uRnd4.z));
        normal *= 1.0
          + uRnd5.x * (cos((position.y + rnd1.x) * 20.0 * rnd1.y) + 1.0)
          + uRnd5.y * (sin((position.y + rnd2.x) * 20.0 * rnd2.y) + 1.0)
          + uRnd5.z * (cos((position.y + rnd1.z) * 20.0 * rnd2.z) + 1.0);
        pos.xy -= normal * side;

        gl_Position = vec4(pos, 0.0, 1.0);
      }
    `;

    const fragmentShader = `
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      varying vec2 vUv;
      void main() {
        gl_FragColor = vec4(mix(uColor1, uColor2, vUv.x), 1.0);
      }
    `;

    const dx = 2 / conf.nx;
    const dy = -2 / (conf.ny - 1);
    const ox = -1 + dx / 2;
    const oy = 1;
    const mat2 = Float32Array.from([
      Math.cos(conf.angle),
      -Math.sin(conf.angle),
      Math.sin(conf.angle),
      Math.cos(conf.angle),
    ]);

    for (let i = 0; i < conf.nx; i++) {
      const points: THREE.Vector3[] = [];
      for (let j = 0; j < conf.ny; j++) {
        const x = ox + i * dx;
        const y = oy + j * dy;
        points.push(new THREE.Vector3(x, y, 0));
      }
      const polyline = new Polyline({ points });

      const material = new THREE.ShaderMaterial({
        uniforms: {
          uTime,
          uTimeCoef,
          uMat2: { value: mat2 },
          uSize: { value: 1.5 / conf.nx },
          uRnd1: { value: new THREE.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)) },
          uRnd2: { value: new THREE.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)) },
          uRnd3: { value: new THREE.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)) },
          uRnd4: { value: new THREE.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)) },
          uRnd5: { value: new THREE.Vector3(rnd(0.2, 0.5), rnd(0.3, 0.6), rnd(0.4, 0.7)) },
          uColor1: { value: new THREE.Color(conf.cscale(i / conf.nx).hex()) },
          uColor2: { value: new THREE.Color(conf.cscale(i / conf.nx).darken(conf.darken).hex()) },
        },
        vertexShader,
        fragmentShader,
        transparent: true,
      });

      const mesh = new THREE.Mesh(polyline.geometry, material);
      scene.add(mesh);
    }

    let animationId: number;
    const animate = (t: number) => {
      uTime.value = t * 0.001;
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    sceneRef.current = { renderer, scene, camera, animationId, uTime };

    return () => {
      window.removeEventListener('resize', updateSize);
      cancelAnimationFrame(animationId);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (object.material instanceof THREE.Material) {
            object.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{
        background: isDark
          ? 'linear-gradient(135deg, #1A1B2E 0%, #2D3047 50%, #1A1B2E 100%)'
          : 'linear-gradient(135deg, #FFF5F3 0%, #FFF0EB 50%, #F8EDEB 100%)',
      }}
    />
  );
}
