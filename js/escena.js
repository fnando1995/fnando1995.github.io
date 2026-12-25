// Ilustración 3D: un anaquel de supermercado que una línea de escaneo recorre,
// marcando cada producto con un recuadro de detección.
{
  const stage = document.getElementById('stage');
  const count = document.getElementById('count');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const listo = () => {
    if (!window.THREE) return false;
    try {
      const c = document.createElement('canvas');
      return !!(c.getContext('webgl') || c.getContext('experimental-webgl'));
    } catch (e) { return false; }
  };

  if (stage && listo()) {
    const T = THREE;
    const BLANCO = 0xf1f1ee, GRIS = 0x6f6f6a, AMARILLO = 0xffe600;

    const renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 1);
    stage.appendChild(renderer.domElement);

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(30, 1, 0.1, 100);
    const mira = new T.Vector3(0, 1.75, 0);

    // Semilla fija: el anaquel se ve igual en cada visita
    let s = 7;
    const azar = () => (s = (s * 16807) % 2147483647) / 2147483647;

    const caras = new T.MeshBasicMaterial({ color: 0x000000, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
    const dibujar = (geo, color, opacidad = 1) => {
      const g = new T.Group();
      g.add(new T.Mesh(geo, caras));
      g.add(new T.LineSegments(new T.EdgesGeometry(geo, 25), new T.LineBasicMaterial({ color, transparent: opacidad < 1, opacity: opacidad })));
      return g;
    };
    const caja = (w, h, d, x, y, z, color, op) => {
      const m = dibujar(new T.BoxGeometry(w, h, d), color, op);
      m.position.set(x, y, z);
      scene.add(m);
      return m;
    };

    // Estructura del anaquel
    const ANCHO = 6, ALTO = 4.2, FONDO = 1.1;
    const niveles = [0.08, 1.45, 2.82];
    caja(0.08, ALTO, FONDO, -ANCHO / 2, ALTO / 2, 0, BLANCO);
    caja(0.08, ALTO, FONDO, ANCHO / 2, ALTO / 2, 0, BLANCO);
    caja(ANCHO, ALTO, 0.04, 0, ALTO / 2, -FONDO / 2, GRIS, 0.6);
    [...niveles, ALTO].forEach(y => caja(ANCHO - 0.08, 0.08, FONDO, 0, y - 0.04, 0, BLANCO));

    const piso = new T.GridHelper(14, 28, 0x2b2b29, 0x1c1c1b);
    piso.position.y = -0.001;
    scene.add(piso);

    // Productos y etiquetas de precio
    const productos = [];
    niveles.forEach((y, nivel) => {
      let x = -ANCHO / 2 + 0.22;
      const hueco = 1 + Math.floor(azar() * 4); // un espacio vacío por nivel
      let i = 0;
      while (true) {
        const lata = azar() < 0.3;
        const w = lata ? 0.38 + azar() * 0.12 : 0.42 + azar() * 0.4;
        const h = lata ? 0.55 + azar() * 0.25 : 0.6 + azar() * 0.55;
        const d = 0.5 + azar() * 0.3;
        if (x + w > ANCHO / 2 - 0.18) break;
        if (i++ === hueco) { x += w + 0.12; continue; }
        const cx = x + w / 2, cy = y + h / 2, cz = 0.1;
        const geo = lata ? new T.CylinderGeometry(w / 2, w / 2, h, 8) : new T.BoxGeometry(w, h, d);
        const m = dibujar(geo, BLANCO, 0.9);
        m.position.set(cx, cy, lata ? FONDO / 2 - w / 2 - 0.05 : cz);
        scene.add(m);
        if (azar() < 0.55) caja(0.26, 0.12, 0.02, cx, y - 0.02, FONDO / 2 + 0.02, GRIS);

        // Recuadro de detección, oculto hasta que pase el escáner
        const bw = w + 0.1, bh = h + 0.1, bd = (lata ? w : d) + 0.1;
        const marco = new T.Group();
        const borde = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(bw, bh, bd)), new T.LineBasicMaterial({ color: AMARILLO, transparent: true, opacity: 0 }));
        const velo = new T.Mesh(new T.PlaneGeometry(bw, bh), new T.MeshBasicMaterial({ color: AMARILLO, transparent: true, opacity: 0, depthWrite: false }));
        velo.position.z = bd / 2;
        marco.add(borde, velo);
        marco.position.copy(m.position);
        scene.add(marco);
        productos.push({ x: cx, marco, borde, velo, t: -1 });
        x += w + 0.08;
      }
    });

    // Plano de escaneo
    const escaner = new T.Group();
    const planoGeo = new T.PlaneGeometry(FONDO + 0.6, ALTO + 0.4);
    const plano = new T.Mesh(planoGeo, new T.MeshBasicMaterial({ color: AMARILLO, transparent: true, opacity: 0.1, side: T.DoubleSide, depthWrite: false }));
    const filo = new T.LineSegments(new T.EdgesGeometry(planoGeo), new T.LineBasicMaterial({ color: AMARILLO }));
    escaner.add(plano, filo);
    escaner.rotation.y = Math.PI / 2;
    escaner.position.y = ALTO / 2;
    scene.add(escaner);

    const total = productos.length;
    const contar = n => { count.textContent = `${n} de ${total} productos detectados`; };

    // Cámara: giro lento, y el visitante puede arrastrar para girar
    let giro = 0, giroMeta = 0, arrastre = null;
    stage.addEventListener('pointerdown', e => { arrastre = { x: e.clientX, g: giroMeta }; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener('pointermove', e => { if (arrastre) { giroMeta = Math.max(-0.9, Math.min(0.9, arrastre.g + (e.clientX - arrastre.x) * 0.006)); if (quieto) pintar(0); } });
    const soltar = () => { arrastre = null; };
    stage.addEventListener('pointerup', soltar);
    stage.addEventListener('pointercancel', soltar);

    const encuadrar = () => {
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(() => { encuadrar(); pintar(reloj); });
    ro.observe(stage);

    const CICLO = 9.5, BARRIDO = 6;
    let reloj = 0;

    function pintar(t) {
      // posición de cámara
      const vaiven = quieto ? 0 : Math.sin(t * 0.18) * 0.22;
      giro += (giroMeta - giro) * 0.08;
      const a = 0.55 + vaiven + giro;
      const dist = 10.8 * Math.max(1, 1.35 / camera.aspect);
      camera.position.set(Math.sin(a) * dist, 3.6 + dist * 0.12, Math.cos(a) * dist);
      camera.lookAt(mira);

      // escaneo
      const fase = quieto ? CICLO : t % CICLO;
      const avance = Math.min(1, fase / BARRIDO);
      const xs = -ANCHO / 2 - 0.3 + avance * (ANCHO + 0.6);
      escaner.position.x = xs;
      escaner.visible = !quieto && avance < 1;
      const desvanecer = fase > CICLO - 0.8 ? (CICLO - fase) / 0.8 : 1;

      let n = 0;
      for (const p of productos) {
        const visto = xs >= p.x || quieto;
        if (visto) {
          n++;
          const edad = quieto ? 1 : Math.min(1, (fase - ((p.x + ANCHO / 2 + 0.3) / (ANCHO + 0.6)) * BARRIDO) / 0.35);
          const e = Math.max(0, edad);
          p.marco.scale.setScalar(1 + (1 - e) * 0.18);
          p.borde.material.opacity = e * desvanecer;
          p.velo.material.opacity = e * 0.16 * desvanecer;
        } else {
          p.borde.material.opacity = 0;
          p.velo.material.opacity = 0;
        }
      }
      contar(n);
      renderer.render(scene, camera);
    }

    encuadrar();
    if (quieto) {
      pintar(0);
    } else {
      let visible = true, previo = performance.now();
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; previo = performance.now(); }).observe(stage);
      const bucle = ahora => {
        if (visible && !document.hidden) {
          reloj += Math.min(0.05, (ahora - previo) / 1000);
          pintar(reloj);
        }
        previo = ahora;
        requestAnimationFrame(bucle);
      };
      requestAnimationFrame(bucle);
    }
  } else if (stage) {
    stage.classList.add('sin-3d');
    if (count) count.textContent = '';
  }

  // Sección activa en la barra superior
  const enlaces = [...document.querySelectorAll('.top nav a')];
  const vigia = new IntersectionObserver(entradas => {
    for (const e of entradas) if (e.isIntersecting) {
      enlaces.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  enlaces.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) vigia.observe(s); });
}
