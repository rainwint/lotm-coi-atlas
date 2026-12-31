// ============================================================
// 诡秘之主 × 宿命之环 — WebGL 源堡圣殿 3D 封面 & 8 大镇馆封印物 3D 展柜 (palace3d.js)
// 纯客户端零依赖 WebGL 1.0 引擎：斑驳青铜长桌 / 22 张高背椅 / 16 根巨柱拱顶 /
// FBM 体积灰雾云海 / 18 颗深红祈祷星辰 / 光之门与 7 只光茧 / 4 机位预设 / 轻敲长桌涟漪
// ============================================================
(function () {
  function sfx(name) {
    if (window.GothicAudio && typeof window.GothicAudio[name] === 'function') {
      window.GothicAudio[name]();
    }
  }

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getThemeColors() {
    const t = document.documentElement.getAttribute('data-theme') || 'book1';
    if (t === 'book2') {
      return {
        fog: [0.16, 0.09, 0.11],
        sky: [0.11, 0.05, 0.07],
        accent: [0.95, 0.54, 0.59],
        stone: [0.36, 0.28, 0.27],
        mistTint: [0.32, 0.19, 0.21],
        rayColor: [0.95, 0.58, 0.56],
        hudGold: '#f3a4ae'
      };
    }
    if (t === 'sefirah') {
      return {
        fog: [0.22, 0.25, 0.30],
        sky: [0.14, 0.17, 0.22],
        accent: [0.94, 0.96, 1.0],
        stone: [0.44, 0.46, 0.51],
        mistTint: [0.48, 0.51, 0.56],
        rayColor: [0.92, 0.95, 1.0],
        hudGold: '#f8fafc'
      };
    }
    if (t === 'forsaken') {
      return {
        fog: [0.07, 0.13, 0.22],
        sky: [0.04, 0.08, 0.16],
        accent: [0.35, 0.78, 0.98],
        stone: [0.26, 0.33, 0.44],
        mistTint: [0.16, 0.28, 0.42],
        rayColor: [0.45, 0.80, 1.0],
        hudGold: '#7dd3fc'
      };
    }
    // 默认：雾都黑金 / 源堡灰雾（更明亮通透的史诗神殿光影）
    return {
      fog: [0.22, 0.24, 0.28],
      sky: [0.13, 0.15, 0.19],
      accent: [0.95, 0.81, 0.45],
      stone: [0.46, 0.44, 0.40],
      mistTint: [0.42, 0.45, 0.50],
      rayColor: [0.98, 0.85, 0.55],
      hudGold: '#f4d57c'
    };
  }

  // 纯 JS 4x4 矩阵工具（列主序，匹配 WebGL）
  function mat4Identity() {
    return new Float32Array([
      1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1
    ]);
  }

  function mat4Multiply(a, b) {
    const out = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        out[c * 4 + r] =
          a[0 * 4 + r] * b[c * 4 + 0] +
          a[1 * 4 + r] * b[c * 4 + 1] +
          a[2 * 4 + r] * b[c * 4 + 2] +
          a[3 * 4 + r] * b[c * 4 + 3];
      }
    }
    return out;
  }

  function mat4Perspective(fovRad, aspect, near, far) {
    const f = 1.0 / Math.tan(fovRad * 0.5);
    const nf = 1.0 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0
    ]);
  }

  function mat4LookAt(eye, target, up) {
    let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
    let len = Math.hypot(zx, zy, zz) || 1;
    zx /= len; zy /= len; zz /= len;
    let xx = up[1] * zz - up[2] * zy;
    let xy = up[2] * zx - up[0] * zz;
    let xz = up[0] * zy - up[1] * zx;
    len = Math.hypot(xx, xy, xz) || 1;
    xx /= len; xy /= len; xz /= len;
    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;
    return new Float32Array([
      xx, yx, zx, 0,
      xy, yy, zy, 0,
      xz, yz, zz, 0,
      -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
      -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
      -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
      1
    ]);
  }

  function mat4TranslateRotY(tx, ty, tz, rad, px, pz) {
    const c = Math.cos(rad), s = Math.sin(rad);
    const dx = -px, dz = -pz;
    const rx = dx * c + dz * s + px + tx;
    const rz = -dx * s + dz * c + pz + tz;
    return new Float32Array([
      c, 0, -s, 0,
      0, 1, 0, 0,
      s, 0, c, 0,
      rx, ty, rz, 1
    ]);
  }

  function projectWorldToScreen(wx, wy, wz, vp, w, h) {
    const cx = vp[0] * wx + vp[4] * wy + vp[8] * wz + vp[12];
    const cy = vp[1] * wx + vp[5] * wy + vp[9] * wz + vp[13];
    const cz = vp[2] * wx + vp[6] * wy + vp[10] * wz + vp[14];
    const cw = vp[3] * wx + vp[7] * wy + vp[11] * wz + vp[15];
    if (cw <= 0.1) return null;
    const ndcX = cx / cw, ndcY = cy / cw, ndcZ = cz / cw;
    if (ndcZ < -1 || ndcZ > 1) return null;
    return { x: (ndcX * 0.5 + 0.5) * w, y: (1 - (ndcY * 0.5 + 0.5)) * h, w: cw };
  }

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('WebGL shader error:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function createProgram(gl, vsSrc, fsSrc) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('WebGL program link error:', gl.getProgramInfoLog(prog));
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  // ============================================================
  // 网格构建器 (position[3], normal[3], color[3], mat[1]) => stride 10 floats
  // ============================================================
  function createMeshBuilder() {
    const data = [];
    const pushVert = (x, y, z, nx, ny, nz, col, mat) => {
      data.push(x, y, z, nx, ny, nz, col[0], col[1], col[2], mat);
    };
    const pushTri = (a, b, c, nx, ny, nz, col, mat) => {
      pushVert(a[0], a[1], a[2], nx, ny, nz, col, mat);
      pushVert(b[0], b[1], b[2], nx, ny, nz, col, mat);
      pushVert(c[0], c[1], c[2], nx, ny, nz, col, mat);
    };
    const pushQuad = (a, b, c, d, col, mat, fixedNorm) => {
      let nx, ny, nz;
      if (fixedNorm) {
        [nx, ny, nz] = fixedNorm;
      } else {
        const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
        const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
        nx = uy * vz - uz * vy;
        ny = uz * vx - ux * vz;
        nz = ux * vy - uy * vx;
        const l = Math.hypot(nx, ny, nz) || 1;
        nx /= l; ny /= l; nz /= l;
      }
      pushTri(a, b, c, nx, ny, nz, col, mat);
      pushTri(a, c, d, nx, ny, nz, col, mat);
    };
    const addBox = (x0, y0, z0, x1, y1, z1, col, mat) => {
      // Top (+Y), Bottom (-Y), Front (+Z), Back (-Z), Right (+X), Left (-X)
      pushQuad([x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1], col, mat, [0,1,0]);
      pushQuad([x0,y0,z1],[x1,y0,z1],[x1,y0,z0],[x0,y0,z0], col, mat, [0,-1,0]);
      pushQuad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1], col, mat, [0,0,1]);
      pushQuad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0], col, mat, [0,0,-1]);
      pushQuad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1], col, mat, [1,0,0]);
      pushQuad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0], col, mat, [-1,0,0]);
    };
    const addBoxRot = (cx, cy, cz, yaw, hw, h, hd, yOff, col, mat) => {
      const c = Math.cos(yaw), s = Math.sin(yaw);
      const tf = (lx, ly, lz) => [
        cx + lx * c + lz * s,
        cy + ly + yOff,
        cz - lx * s + lz * c
      ];
      const rf = (nx, ny, nz) => [nx * c + nz * s, ny, -nx * s + nz * c];
      const p000 = tf(-hw, 0, -hd), p100 = tf(hw, 0, -hd), p101 = tf(hw, 0, hd), p001 = tf(-hw, 0, hd);
      const p010 = tf(-hw, h, -hd), p110 = tf(hw, h, -hd), p111 = tf(hw, h, hd), p011 = tf(-hw, h, hd);
      pushQuad(p010, p110, p111, p011, col, mat, rf(0, 1, 0));
      pushQuad(p001, p101, p100, p000, col, mat, rf(0, -1, 0));
      pushQuad(p001, p101, p111, p011, col, mat, rf(0, 0, 1));
      pushQuad(p100, p000, p010, p110, col, mat, rf(0, 0, -1));
      pushQuad(p101, p100, p110, p111, col, mat, rf(1, 0, 0));
      pushQuad(p000, p001, p011, p010, col, mat, rf(-1, 0, 0));
    };
    const addCylinder = (cx, cz, y0, y1, r0, r1, segs, col, mat) => {
      for (let i = 0; i < segs; i++) {
        const a0 = (i / segs) * Math.PI * 2;
        const a1 = ((i + 1) / segs) * Math.PI * 2;
        const c0 = Math.cos(a0), s0 = Math.sin(a0);
        const c1 = Math.cos(a1), s1 = Math.sin(a1);
        const b0 = [cx + c0 * r0, y0, cz + s0 * r0];
        const b1 = [cx + c1 * r0, y0, cz + s1 * r0];
        const t1 = [cx + c1 * r1, y1, cz + s1 * r1];
        const t0 = [cx + c0 * r1, y1, cz + s0 * r1];
        // 凹槽感：交替法线微调营造古希腊/哥特式凹槽柱面
        const flute = (i % 2 === 0) ? 1.0 : 0.72;
        const fc = [col[0] * flute, col[1] * flute, col[2] * flute];
        pushVert(b0[0], b0[1], b0[2], c0, 0, s0, fc, mat);
        pushVert(b1[0], b1[1], b1[2], c1, 0, s1, fc, mat);
        pushVert(t1[0], t1[1], t1[2], c1, 0, s1, fc, mat);
        pushVert(b0[0], b0[1], b0[2], c0, 0, s0, fc, mat);
        pushVert(t1[0], t1[1], t1[2], c1, 0, s1, fc, mat);
        pushVert(t0[0], t0[1], t0[2], c0, 0, s0, fc, mat);
      }
    };
    const addArchRib = (z, xSpan, baseY, peakY, thick, segs, col, mat) => {
      for (let i = 0; i < segs; i++) {
        const t0 = i / segs, t1 = (i + 1) / segs;
        const a0 = t0 * Math.PI, a1 = t1 * Math.PI;
        const x0 = -Math.cos(a0) * xSpan, y0 = baseY + Math.sin(a0) * (peakY - baseY);
        const x1 = -Math.cos(a1) * xSpan, y1 = baseY + Math.sin(a1) * (peakY - baseY);
        const nx0 = Math.cos(a0), ny0 = Math.sin(a0);
        const nx1 = Math.cos(a1), ny1 = Math.sin(a1);
        const hz = thick * 0.55;
        const o0 = [x0 + nx0 * thick, y0 + ny0 * thick, z];
        const o1 = [x1 + nx1 * thick, y1 + ny1 * thick, z];
        const i0 = [x0, y0, z];
        const i1 = [x1, y1, z];
        // 前后侧面
        pushQuad([i0[0],i0[1],z+hz],[i1[0],i1[1],z+hz],[o1[0],o1[1],z+hz],[o0[0],o0[1],z+hz], col, mat, [0,0,1]);
        pushQuad([i1[0],i1[1],z-hz],[i0[0],i0[1],z-hz],[o0[0],o0[1],z-hz],[o1[0],o1[1],z-hz], col, mat, [0,0,-1]);
        // 内腹面
        pushQuad([i0[0],i0[1],z-hz],[i1[0],i1[1],z-hz],[i1[0],i1[1],z+hz],[i0[0],i0[1],z+hz], col, mat, [-nx0,-ny0,0]);
        // 外背脊
        pushQuad([o0[0],o0[1],z+hz],[o1[0],o1[1],z+hz],[o1[0],o1[1],z-hz],[o0[0],o0[1],z-hz], col, mat, [nx0,ny0,0]);
      }
    };
    const addTorusRingXZ = (y, rad, tubeW, tubeH, segs, col, mat) => {
      for (let i = 0; i < segs; i++) {
        const a0 = (i / segs) * Math.PI * 2;
        const a1 = ((i + 1) / segs) * Math.PI * 2;
        const c0 = Math.cos(a0), s0 = Math.sin(a0);
        const c1 = Math.cos(a1), s1 = Math.sin(a1);
        const ir = rad - tubeW * 0.5, or = rad + tubeW * 0.5;
        const yb = y - tubeH * 0.5, yt = y + tubeH * 0.5;
        pushQuad([c0*ir,yb,s0*ir],[c1*ir,yb,s1*ir],[c1*ir,yt,s1*ir],[c0*ir,yt,s0*ir], col, mat, [-c0,0,-s0]);
        pushQuad([c0*or,yt,s0*or],[c1*or,yt,s1*or],[c1*or,yb,s1*or],[c0*or,yb,s0*or], col, mat, [c0,0,s0]);
        pushQuad([c0*ir,yb,s0*ir],[c0*or,yb,s0*or],[c1*or,yb,s1*or],[c1*ir,yb,s1*ir], col, mat, [0,-1,0]);
        pushQuad([c0*ir,yt,s0*ir],[c1*ir,yt,s1*ir],[c1*or,yt,s1*or],[c0*or,yt,s0*or], col, mat, [0,1,0]);
      }
    };
    // 雕花高背椅（局部 +Z 为面向方向）
    const addThrone = (cx, cy, cz, yaw, scale, isFool, isOccupied) => {
      const darkBronze = isFool ? [0.22, 0.17, 0.11] : (isOccupied ? [0.20, 0.16, 0.12] : [0.14, 0.13, 0.12]);
      const goldTrim = isFool ? [0.85, 0.68, 0.28] : (isOccupied ? [0.68, 0.54, 0.24] : [0.34, 0.30, 0.24]);
      const w = 6.2 * scale;
      const d = 5.4 * scale;
      const seatH = 8.4 * scale;
      const backH = (isFool ? 29.0 : 21.5) * scale;
      // 底座 & 坐垫
      addBoxRot(cx, cy, cz, yaw, w * 0.92, seatH * 0.92, d * 0.88, 0, darkBronze, 3.0);
      addBoxRot(cx, cy, cz, yaw, w, 1.35 * scale, d, seatH * 0.9, goldTrim, 3.0);
      // 两侧扶手
      addBoxRot(cx, cy, cz, yaw, 1.0 * scale, 5.2 * scale, d * 0.82, seatH * 0.95, darkBronze, 3.0);
      // 左扶手与右扶手（使用平移偏置）
      const c = Math.cos(yaw), s = Math.sin(yaw);
      [-1, 1].forEach(side => {
        const lx = side * (w - 0.85 * scale);
        const ax = cx + lx * c;
        const az = cz - lx * s;
        addBoxRot(ax, cy, az, yaw, 0.95 * scale, 4.6 * scale, d * 0.84, seatH, goldTrim, 3.0);
      });
      // 高背靠板（处于 -d*0.78 后侧）
      const backOff = -d * 0.72;
      const bx = cx + backOff * s;
      const bz = cz + backOff * c;
      addBoxRot(bx, cy, bz, yaw, w * 0.94, backH, 1.35 * scale, seatH * 0.4, darkBronze, 3.0);
      // 两侧立柱与尖顶饰
      [-1, 1].forEach(side => {
        const fx = bx + side * (w * 0.92) * c;
        const fz = bz - side * (w * 0.92) * s;
        addBoxRot(fx, cy, fz, yaw, 0.9 * scale, backH + 2.8 * scale, 1.6 * scale, seatH * 0.4, goldTrim, 3.0);
      });
      // 冠顶三角/皇冠横梁
      addBoxRot(bx, cy, bz, yaw, w * (isFool ? 1.12 : 0.78), (isFool ? 3.2 : 2.1) * scale, 1.8 * scale, seatH * 0.4 + backH - 0.4, goldTrim, 3.0);
      if (isFool) {
        addBoxRot(bx, cy, bz, yaw, 2.8 * scale, 5.2 * scale, 1.9 * scale, seatH * 0.4 + backH + 2.0, goldTrim, 3.0);
      }
      // 返回椅背徽章世界坐标（供星座徽章与 2D 罗马数字投影）
      const emblemZ = backOff + 1.65;
      return {
        x: cx + emblemZ * s,
        y: cy + seatH * 0.4 + backH * 0.76,
        z: cz + emblemZ * c,
        topY: cy + seatH * 0.4 + backH + 3.2
      };
    };

    return {
      data,
      pushQuad,
      addBox,
      addBoxRot,
      addCylinder,
      addArchRib,
      addTorusRingXZ,
      addThrone,
      build: () => new Float32Array(data)
    };
  }

  // 简化 2D 备胎（仅在浏览器完全不支持 WebGL 时启用）
  function initPalace2DFallback(cover, canvas, enterBtn, skipBtn, openBtn, app) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return { openCover: () => {}, closeCover: () => {} };
    const close = () => { cover.classList.remove('open'); sessionStorage.setItem('lotm_palace_entered', '1'); };
    const open = () => {
      cover.classList.add('open');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.fillStyle = '#101319';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#e5c158';
      ctx.font = '24px serif';
      ctx.textAlign = 'center';
      ctx.fillText('源堡 · 灰雾神殿（当前环境未开启 WebGL）', canvas.width / 2, canvas.height / 2);
    };
    enterBtn?.addEventListener('click', () => { close(); app.switchView('graph'); });
    skipBtn?.addEventListener('click', close);
    openBtn?.addEventListener('click', open);
    return { openCover: open, closeCover: close };
  }

  // ============================================================
  // 1. 「源堡 · 灰雾神殿」WebGL 3D 圣殿封面 & 交互引擎
  // ============================================================
  function initPalaceCover() {
    const app = window.LOTMApp;
    const cover = document.getElementById('palaceCover');
    const canvas = document.getElementById('palace3dCanvas');
    const hudCanvas = document.getElementById('palaceHudCanvas');
    const flash = document.getElementById('palaceMistFlash');
    const hotspotsEl = document.getElementById('palaceHotspots');
    const toastEl = document.getElementById('palacePrayerToast');
    const enterBtn = document.getElementById('palaceEnterBtn');
    const skipBtn = document.getElementById('palaceSkipBtn');
    const openBtn = document.getElementById('palaceOpenBtn');
    const knockBtn = document.getElementById('palaceKnockBtn');
    if (!app || !cover || !canvas) return null;

    const gl = canvas.getContext('webgl', { antialias: true, alpha: false }) ||
               canvas.getContext('experimental-webgl');
    if (!gl) return initPalace2DFallback(cover, canvas, enterBtn, skipBtn, openBtn, app);
    const hudCtx = hudCanvas ? hudCanvas.getContext('2d') : null;

    // ------------------------------------------------------------
    // GLSL Shader 1：建筑石材 / 斑驳青铜长桌 / 雕花高背椅 / 光之门漩涡
    // ------------------------------------------------------------
    const solidVS = `
      attribute vec3 aPos;
      attribute vec3 aNorm;
      attribute vec3 aColor;
      attribute float aMat;
      uniform mat4 uModel;
      uniform mat4 uVP;
      varying vec3 vWorldPos;
      varying vec3 vNorm;
      varying vec3 vColor;
      varying float vMat;
      void main() {
        vec4 wp = uModel * vec4(aPos, 1.0);
        vWorldPos = wp.xyz;
        vNorm = normalize((uModel * vec4(aNorm, 0.0)).xyz);
        vColor = aColor;
        vMat = aMat;
        gl_Position = uVP * wp;
      }
    `;

    const solidFS = `
      precision mediump float;
      varying vec3 vWorldPos;
      varying vec3 vNorm;
      varying vec3 vColor;
      varying float vMat;
      uniform float uTime;
      uniform vec3 uCamPos;
      uniform vec3 uFogColor;
      uniform vec3 uAccent;
      uniform float uKnockAge;
      uniform float uDoorOpen;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec3 N = normalize(vNorm);
        vec3 V = normalize(uCamPos - vWorldPos);
        vec3 baseCol = vColor;
        float specPow = 24.0;
        float specInt = 0.25;
        vec3 emit = vec3(0.0);

        if (vMat > 3.5) {
          // 光之门：青黑漩涡 + 堆叠光球辉光
          vec2 uv = vec2(vWorldPos.x * 0.03, (vWorldPos.y - 64.0) * 0.024);
          float r = length(uv);
          float a = atan(uv.y, uv.x);
          float swirl = sin(r * 11.0 - uTime * 2.2 + a * 3.0) * 0.5 + 0.5;
          float n = vnoise(uv * 4.5 + vec2(uTime * 0.25, -uTime * 0.18));
          vec3 darkCyan = vec3(0.04, 0.11, 0.15);
          vec3 brightCyan = vec3(0.28, 0.78, 0.92);
          vec3 goldLight = vec3(1.0, 0.92, 0.72);
          float core = exp(-r * r * 2.6);
          baseCol = mix(darkCyan, brightCyan, swirl * 0.55 + n * 0.35);
          baseCol = mix(baseCol, goldLight, core * (0.45 + uDoorOpen * 0.55));
          emit = baseCol * (0.85 + uDoorOpen * 0.9);
          float fogT = 1.0 - exp(-length(uCamPos - vWorldPos) * 0.0014);
          gl_FragColor = vec4(mix(baseCol + emit * 0.5, uFogColor, fogT * 0.35), 1.0);
          return;
        }

        if (vMat > 1.5 && vMat < 2.5) {
          // 斑驳青铜长桌：氧化铜绿 + 古铜磨损 + 黄铜反光
          float n1 = vnoise(vWorldPos.xz * 0.16);
          float n2 = vnoise(vWorldPos.xz * 0.58 + 7.1);
          float patina = smoothstep(0.46, 0.76, n1 * 0.65 + n2 * 0.35);
          vec3 agedBronze = vec3(0.24, 0.18, 0.11);
          vec3 verdigris = vec3(0.16, 0.30, 0.26);
          vec3 burnished = vec3(0.68, 0.53, 0.26);
          baseCol = mix(agedBronze, verdigris, patina * 0.58);
          float edgeTrim = smoothstep(18.5, 22.8, abs(vWorldPos.x)) + smoothstep(114.0, 119.5, abs(vWorldPos.z));
          float centerInlay = (1.0 - smoothstep(1.2, 2.5, abs(vWorldPos.x))) * 0.65;
          baseCol = mix(baseCol, burnished, clamp(edgeTrim + centerInlay * 0.75, 0.0, 1.0));
          specPow = 42.0;
          specInt = 0.78;
          // 轻敲青铜长桌：自愚者主位 z = -118 向对面蔓延的金色灵性冲击波
          if (uKnockAge >= 0.0 && uKnockAge < 2.6) {
            float waveZ = -118.0 + uKnockAge * 135.0;
            float ring = exp(-pow((vWorldPos.z - waveZ) * 0.085, 2.0)) * (1.0 - uKnockAge / 2.6);
            emit += uAccent * ring * 1.45;
          }
        } else if (vMat > 2.5 && vMat < 3.5) {
          // 雕花青铜高背椅
          float g = vnoise(vWorldPos.xy * 0.32 + vWorldPos.z * 0.2);
          baseCol *= 0.86 + g * 0.28;
          specPow = 36.0;
          specInt = 0.58;
          if (uKnockAge >= 0.0 && uKnockAge < 2.4) {
            float dist = abs(vWorldPos.z + 120.0);
            float wave = exp(-pow((dist - uKnockAge * 135.0) * 0.06, 2.0)) * (1.0 - uKnockAge / 2.4);
            emit += uAccent * wave * 0.55;
          }
        } else {
          // 远古灰白巨石与地砖接缝
          float g = vnoise(vWorldPos.xz * 0.09 + vWorldPos.y * 0.08);
          float seamX = 1.0 - smoothstep(0.0, 0.55, abs(fract(vWorldPos.x / 24.0) - 0.5) * 24.0);
          float seamZ = 1.0 - smoothstep(0.0, 0.55, abs(fract(vWorldPos.z / 24.0) - 0.5) * 24.0);
          float joint = (N.y > 0.7) ? max(seamX, seamZ) * 0.22 : 0.0;
          baseCol = baseCol * (0.85 + g * 0.28) - vec3(joint);
        }

        // 光照：顶部穹顶冷银天光 + 长桌中央暖金辉光 + 光之门青白逆光
        float hemi = N.y * 0.5 + 0.5;
        vec3 ambient = mix(uFogColor * 0.65, vec3(0.72, 0.75, 0.82), hemi) * 0.82;

        vec3 L1pos = vec3(0.0, 145.0, -10.0);
        vec3 L1dir = normalize(L1pos - vWorldPos);
        float d1 = length(L1pos - vWorldPos);
        float att1 = 1.0 / (1.0 + d1 * d1 * 0.000018);
        float diff1 = max(dot(N, L1dir), 0.0);
        vec3 H1 = normalize(L1dir + V);
        float sp1 = pow(max(dot(N, H1), 0.0), specPow) * specInt;
        vec3 lit1 = (baseCol * diff1 * uAccent * 1.15 + uAccent * sp1) * att1;

        // 愚者主位与光之门背光
        vec3 L2pos = vec3(0.0, 62.0, -210.0);
        vec3 L2dir = normalize(L2pos - vWorldPos);
        float d2 = length(L2pos - vWorldPos);
        float att2 = 1.0 / (1.0 + d2 * d2 * 0.000028);
        vec3 gateCol = mix(vec3(0.32, 0.75, 0.90), vec3(1.0, 0.9, 0.68), uDoorOpen);
        vec3 lit2 = (baseCol * max(dot(N, L2dir), 0.0) * gateCol * (0.75 + uDoorOpen * 0.85)) * att2;

        // 掠射边缘光（增强石柱与座椅剪影立体感）
        float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.24;
        vec3 color = baseCol * ambient + lit1 + lit2 + uAccent * rim + emit;

        // 指数级灰雾距离融合
        float camDist = length(uCamPos - vWorldPos);
        float fogAmt = clamp(1.0 - exp(-pow(camDist * 0.00195, 1.35)), 0.0, 0.96);
        color = mix(color, uFogColor, fogAmt);

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    // ------------------------------------------------------------
    // GLSL Shader 2：无垠 FBM 体积灰雾云海
    // ------------------------------------------------------------
    const fogVS = `
      attribute vec3 aPos;
      uniform mat4 uVP;
      varying vec3 vWorldPos;
      void main() {
        vWorldPos = aPos;
        gl_Position = uVP * vec4(aPos, 1.0);
      }
    `;
    const fogFS = `
      precision mediump float;
      varying vec3 vWorldPos;
      uniform float uTime;
      uniform vec3 uFogColor;
      uniform vec3 uMistTint;
      uniform vec3 uCamPos;
      uniform float uAlphaScale;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p = p * 2.03 + vec2(17.1, 31.7);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = vWorldPos.xz * 0.0046;
        float q = fbm(uv + vec2(uTime * 0.028, -uTime * 0.019));
        float f = fbm(uv * 1.4 + q * 1.5 + vec2(-uTime * 0.018, uTime * 0.024));
        float dist = length(vWorldPos.xz);
        float edgeFade = 1.0 - smoothstep(650.0, 1550.0, dist);
        // 上层薄雾避开长桌中央主殿
        float centerMask = (vWorldPos.y > -8.0) ? smoothstep(95.0, 195.0, max(abs(vWorldPos.x), abs(vWorldPos.z + 10.0) * 0.62)) : 1.0;
        vec3 col = mix(uFogColor * 0.72, uMistTint * 1.28, smoothstep(0.28, 0.78, f));
        float alpha = (0.35 + f * 0.58) * edgeFade * centerMask * uAlphaScale;
        gl_FragColor = vec4(col, alpha);
      }
    `;

    // ------------------------------------------------------------
    // GLSL Shader 3：叠加发光体（圣光束 / 深红星辰 / 历史光茧 / 星座徽章）
    // ------------------------------------------------------------
    const glowVS = `
      attribute vec3 aPos;
      attribute vec4 aColor;
      uniform mat4 uVP;
      void main() {
        gl_Position = uVP * vec4(aPos, 1.0);
        gl_PointSize = 18.0;
      }
    `;
    const glowColorVS = `
      attribute vec3 aPos;
      attribute vec4 aColor;
      uniform mat4 uVP;
      varying vec4 vCol;
      void main() {
        vCol = aColor;
        gl_Position = uVP * vec4(aPos, 1.0);
      }
    `;
    const glowFS = `
      precision mediump float;
      varying vec4 vCol;
      void main() {
        gl_FragColor = vCol;
      }
    `;
    const starVS = `
      attribute vec3 aPos;
      attribute float aSize;
      attribute vec4 aColor;
      uniform mat4 uVP;
      uniform float uScalePx;
      varying vec4 vCol;
      void main() {
        vCol = aColor;
        vec4 p = uVP * vec4(aPos, 1.0);
        gl_Position = p;
        gl_PointSize = clamp(aSize * uScalePx / max(10.0, p.w), 3.0, 110.0);
      }
    `;
    const starFS = `
      precision mediump float;
      varying vec4 vCol;
      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv) * 2.0;
        if (d > 1.0) discard;
        float core = exp(-d * d * 8.5);
        float halo = pow(max(0.0, 1.0 - d), 2.3);
        vec3 col = mix(vCol.rgb, vec3(1.0, 0.96, 0.92), core * 0.72);
        gl_FragColor = vec4(col, (core * 0.95 + halo * 0.65) * vCol.a);
      }
    `;

    const solidProg = createProgram(gl, solidVS, solidFS);
    const fogProg = createProgram(gl, fogVS, fogFS);
    const glowProg = createProgram(gl, glowColorVS, glowFS);
    const starProg = createProgram(gl, starVS, starFS);
    if (!solidProg || !fogProg || !glowProg || !starProg) {
      return initPalace2DFallback(cover, canvas, enterBtn, skipBtn, openBtn, app);
    }

    // ------------------------------------------------------------
    // 构建源堡神殿完整 3D 几何体
    // ------------------------------------------------------------
    const mb = createMeshBuilder();
    const stoneCol = [0.46, 0.44, 0.40];
    const stoneDark = [0.28, 0.27, 0.26];
    const stoneTrim = [0.58, 0.53, 0.42];
    const bronze = [0.34, 0.26, 0.16];

    // 主殿巨石基座 & 下阶
    mb.addBox(-155, -4, -260, 155, 0, 240, stoneCol, 1.0);
    mb.addBox(-172, -16, -276, 172, -4, 256, stoneDark, 1.0);
    // 入口 7 级石阶
    for (let i = 0; i < 7; i++) {
      mb.addBox(-66, -16 + i * 2.2, 240 + i * 9, 66, -14 + i * 2.2, 249 + i * 9, stoneTrim, 1.0);
    }
    // 愚者主位 3 级高台
    mb.addBox(-56, 0, -185, 56, 3.0, -124, stoneDark, 1.0);
    mb.addBox(-42, 3.0, -176, 42, 5.6, -129, stoneCol, 1.0);
    mb.addBox(-28, 5.6, -168, 28, 8.0, -133, stoneTrim, 1.0);
    // 光之门祭坛台阶
    for (let i = 0; i < 5; i++) {
      mb.addBox(-74 + i * 5, i * 3.2, -258, 74 - i * 5, (i + 1) * 3.2, -185 - i * 8, stoneCol, 1.0);
    }

    // 斑驳青铜长桌（核心视觉主角！）
    mb.addBox(-23, 13.5, -120, 23, 15.6, 120, bronze, 2.0);
    mb.addBox(-24.5, 12.6, -121.5, 24.5, 13.5, 121.5, [0.22, 0.17, 0.11], 3.0);
    // 6 根厚重青铜雕花桌腿
    [-92, 0, 92].forEach(z => {
      [-14.5, 14.5].forEach(x => {
        mb.addBox(x - 4.2, 0, z - 4.2, x + 4.2, 12.6, z + 4.2, [0.20, 0.15, 0.10], 3.0);
        mb.addBox(x - 6.0, 0, z - 6.0, x + 6.0, 2.2, z + 6.0, [0.46, 0.36, 0.18], 3.0);
      });
    });

    // 桌面 4 件可交互 3D 神秘学圣物（置于斑驳青铜桌面 y = 15.6）
    // 1. 《罗塞尔日记》羊皮卷 + 绯红火漆
    mb.addBox(-14.2, 15.6, -96.5, -5.8, 17.1, -87.5, [0.88, 0.78, 0.56], 1.0);
    mb.addBox(-13.4, 17.1, -95.2, -6.6, 18.0, -88.8, [0.94, 0.86, 0.68], 1.0);
    mb.addBox(-10.8, 18.0, -91.2, -8.8, 18.5, -89.2, [0.78, 0.18, 0.22], 3.0);
    // 2. 《魔镜阿罗德斯》古银桌镜
    mb.addBox(8.2, 15.6, -77.0, 13.8, 16.5, -71.0, [0.70, 0.74, 0.80], 3.0);
    mb.addBox(10.4, 16.5, -75.0, 11.6, 23.8, -73.0, [0.74, 0.78, 0.84], 3.0);
    mb.addBox(7.2, 18.2, -73.6, 14.8, 26.8, -72.6, [0.78, 0.82, 0.88], 3.0);
    mb.pushQuad([7.8, 18.9, -72.5], [14.2, 18.9, -72.5], [14.2, 26.1, -72.5], [7.8, 26.1, -72.5], [0.42, 0.86, 0.96], 4.0, [0, 0, 1]);
    // 3. 阿兹克古铜哨
    mb.addBox(-13.8, 15.6, -48.6, -8.2, 17.4, -43.4, [0.68, 0.48, 0.22], 3.0);
    mb.addBox(-12.2, 17.4, -47.0, -9.8, 19.6, -45.0, [0.24, 0.68, 0.62], 3.0);
    mb.addCylinder(-11.0, -46.0, 19.6, 22.4, 1.1, 1.1, 10, [0.76, 0.56, 0.28], 3.0);
    // 4. 《亵渎之牌》烫金牌叠
    mb.addBox(6.8, 15.6, -28.0, 13.2, 16.8, -20.0, [0.16, 0.12, 0.22], 3.0);
    mb.addBox(7.2, 16.8, -27.4, 13.6, 17.5, -19.6, [0.88, 0.72, 0.28], 3.0);
    mb.addBox(7.8, 17.5, -26.8, 12.6, 18.1, -20.2, [0.26, 0.16, 0.36], 3.0);

    const tableRelics = [
      {
        kind: 'relic', id: 'relic_diary',
        x: -10, y: 19.8, z: -92, color: [0.98, 0.86, 0.52],
        label: '📜 桌面圣物 · 《罗塞尔日记》',
        prayer: '“6 月 18 日：不要直视月亮！还有，这个世界居然有那么多值得吐槽的神秘学规则。”',
        sfx: 'playPageTurn', actionLabel: '翻阅 18 篇日记全辑',
        onAction: () => { closeCover(true); app.switchView('career'); setTimeout(() => document.getElementById('diaryArchiveGrid')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 180); }
      },
      {
        kind: 'relic', id: 'relic_mirror',
        x: 11, y: 24.5, z: -73, color: [0.45, 0.90, 1.0],
        label: '🪞 桌面圣物 · 魔镜阿罗德斯',
        prayer: '“伟大的主人！您谦卑的仆人阿罗德斯恭候您的提问！O(∩_∩)O”',
        sfx: 'playMirrorRipple', actionLabel: '唤醒魔镜精灵',
        onAction: () => { closeCover(true); document.getElementById('arrodesFab')?.click(); }
      },
      {
        kind: 'relic', id: 'relic_whistle',
        x: -11, y: 21.8, z: -46, color: [0.36, 0.86, 0.76],
        label: '🗝 桌面圣物 · 阿兹克古铜哨',
        prayer: '“从一开始，你就是我的朋友，永远都是。”——吹响它，召来骑白马的白骨信使。',
        sfx: 'playCopperWhistle', actionLabel: '前往信使图鉴',
        onAction: () => { closeCover(true); app.switchView('atlas'); setTimeout(() => document.getElementById('messengersGrid')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 180); }
      },
      {
        kind: 'relic', id: 'relic_cards',
        x: 10, y: 19.8, z: -24, color: [0.95, 0.74, 0.36],
        label: '🃏 桌面圣物 · 《亵渎之牌》',
        prayer: '22 张凝聚神之途径奥秘的烫金塔罗牌正静静躺卧在青铜长桌上，随时开启一场灰雾牌局。',
        sfx: 'playCardFlip', actionLabel: '开启灰雾 3v3 牌局',
        onAction: () => { closeCover(true); app.switchView('games'); setTimeout(() => document.getElementById('battleCard')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 180); }
      }
    ];

    // 映射全部 22 张塔罗高背椅（严格按 data.js TAROT_SEATS 原著座位：0 愚者 ↔ XXI 世界，左女右男！）
    const seats = window.TAROT_SEATS || [];
    const chairHotspots = [];
    const FALLBACK_PRAYERS = {
      klein: '“不属于这个时代的愚者；灰雾之上的神秘主宰……”',
      audrey: '“尊敬的愚者先生，正义小姐已准备好聆听您的教诲。”',
      alger: '“在狂暴的海上，盲目崇拜神灵与轻视风暴一样愚蠢。”',
      derrick: '“愚者先生，白银城需要真正的太阳！”',
      fors: '“求求了，别再给我派超纲的危险任务啦……”',
      cattleya: '“星辰的低语指引着神秘女王的航迹。”',
      xio: '“此地禁止一切违背秩序的邪祟！”',
      emlyn: '“我可是高贵的血族！才不是什么药师呢。”',
      leonard: '“老头，今天灰雾上好像格外的安静啊。”',
      lumian: '“凡成环者，终将由我亲手撕碎！”',
      franca: '“哟，愚者老大，特里尔小队准时报到！”',
      sharron: '“需要帮忙，就敲三下桌面。”',
      will: '“我的双份焦糖冰淇淋准备好了吗？”',
      azik: '“从一开始，你就是我的朋友，永远都是。”',
      roselle: '“魔女的滋味真不错！——等等，别直视月球！”'
    };

    seats.forEach(s => {
      let cx = 0, cy = 0, cz = 0, yaw = 0, scale = 1.0, isFool = false;
      if (s.pos === 'head') {
        cx = 0; cy = 8; cz = -139; yaw = 0; scale = 1.24; isFool = true;
      } else if (s.pos === 'foot') {
        cx = 0; cy = 0; cz = 135; yaw = Math.PI; scale = 1.06;
      } else if (s.side === 'left') {
        // 愚者面向 +Z，其左手边为 +X
        cx = 34; cy = 0; cz = -104 + s.slot * 23; yaw = -Math.PI * 0.5;
      } else {
        cx = -34; cy = 0; cz = -104 + s.slot * 23; yaw = Math.PI * 0.5;
      }
      const em = mb.addThrone(cx, cy, cz, yaw, scale, isFool, Boolean(s.charId));
      const ch = s.charId ? app.CHAR_MAP[s.charId] : null;
      chairHotspots.push({
        kind: 'chair',
        seat: s,
        char: ch,
        x: em.x, y: em.y, z: em.z, topY: em.topY,
        color: ch ? (s.pos === 'head' ? [1.0, 0.86, 0.44] : [0.95, 0.78, 0.40]) : [0.55, 0.52, 0.48],
        label: `${s.num} · ${s.name}${ch ? ` (${ch.name.split('（')[0]})` : '（虚位）'}`,
        prayer: (s.charId && FALLBACK_PRAYERS[s.charId]) || s.note || '虚位以待 · 灰雾深处静候新客'
      });
    });

    // 16 根擎天凹槽巨柱（左右各 8 根）+ 纵梁 + 8 道尖拱肋骨 + 中央穹顶圆环
    const colZs = [-210, -150, -90, -30, 30, 90, 150, 210];
    colZs.forEach(z => {
      [-124, 124].forEach(x => {
        mb.addBox(x - 14.5, 0, z - 14.5, x + 14.5, 11, z + 14.5, stoneDark, 1.0);
        mb.addBox(x - 12.2, 11, z - 12.2, x + 12.2, 17, z + 12.2, stoneTrim, 1.0);
        mb.addCylinder(x, z, 17, 150, 9.6, 8.6, 16, stoneCol, 1.0);
        mb.addBox(x - 13.0, 150, z - 13.0, x + 13.0, 158, z + 13.0, stoneTrim, 1.0);
        mb.addBox(x - 15.5, 158, z - 15.5, x + 15.5, 166, z + 15.5, stoneCol, 1.0);
      });
      mb.addArchRib(z, 124, 164, 224, 8.5, 18, stoneCol, 1.0);
    });
    // 纵向檐口石梁
    mb.addBox(-136, 158, -225, -112, 170, 225, stoneCol, 1.0);
    mb.addBox(112, 158, -225, 136, 170, 225, stoneCol, 1.0);
    // 穹顶中央天眼圆环
    mb.addTorusRingXZ(224, 78, 12, 10, 32, stoneTrim, 1.0);

    // 光之门宏伟石框 & 漩涡内芯（固定几何体）
    mb.addBox(-52, 16, -236, -40, 118, -220, stoneTrim, 1.0);
    mb.addBox(40, 16, -236, 52, 118, -220, stoneTrim, 1.0);
    mb.addBox(-58, 118, -240, 58, 134, -216, stoneTrim, 1.0);
    // 漩涡平面 (mat = 4.0)
    mb.pushQuad([-40, 16, -230],[40, 16, -230],[40, 118, -230],[-40, 118, -230], [0.2, 0.7, 0.85], 4.0, [0, 0, 1]);

    const mainVerts = mb.build();
    const mainBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, mainBuf);
    gl.bufferData(gl.ARRAY_BUFFER, mainVerts, gl.STATIC_DRAW);
    const mainCount = mainVerts.length / 10;

    // 左/右双开青铜光之门（独立缓冲，便于绕门轴平滑旋转）
    const dLeftMb = createMeshBuilder();
    dLeftMb.addBox(-40, 16, -226, -0.3, 118, -222, [0.14, 0.24, 0.26], 3.0);
    dLeftMb.addBox(-34, 24, -222, -6, 110, -220.6, [0.58, 0.48, 0.24], 3.0);
    const doorLeftVerts = dLeftMb.build();
    const doorLeftBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, doorLeftBuf);
    gl.bufferData(gl.ARRAY_BUFFER, doorLeftVerts, gl.STATIC_DRAW);

    const dRightMb = createMeshBuilder();
    dRightMb.addBox(0.3, 16, -226, 40, 118, -222, [0.14, 0.24, 0.26], 3.0);
    dRightMb.addBox(6, 24, -222, 34, 110, -220.6, [0.58, 0.48, 0.24], 3.0);
    const doorRightVerts = dRightMb.build();
    const doorRightBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, doorRightBuf);
    gl.bufferData(gl.ARRAY_BUFFER, doorRightVerts, gl.STATIC_DRAW);

    // 灰雾云海双层平面缓冲
    const fogVerts = new Float32Array([
      -1800, -16, -1800,  1800, -16, -1800,  1800, -16, 1800,
      -1800, -16, -1800,  1800, -16, 1800,  -1800, -16, 1800,
      -1600, -2.5, -1600, 1600, -2.5, -1600, 1600, -2.5, 1600,
      -1600, -2.5, -1600, 1600, -2.5, 1600, -1600, -2.5, 1600
    ]);
    const fogBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, fogBuf);
    gl.bufferData(gl.ARRAY_BUFFER, fogVerts, gl.STATIC_DRAW);

    // 体积圣光束（God Rays）几何体
    const rayData = [];
    const addRay = (tx, ty, tz, bx, by, bz, tw, bw, r, g, b, aTop) => {
      const push = (x, y, z, a) => rayData.push(x, y, z, r, g, b, a);
      push(tx - tw, ty, tz, aTop); push(tx + tw, ty, tz, aTop); push(bx + bw, by, bz, 0);
      push(tx - tw, ty, tz, aTop); push(bx + bw, by, bz, 0); push(bx - bw, by, bz, 0);
      push(tx, ty, tz - tw, aTop); push(tx, ty, tz + tw, aTop); push(bx, by, bz + bw, 0);
      push(tx, ty, tz - tw, aTop); push(bx, by, bz + bw, 0); push(bx, by, bz - bw, 0);
    };
    addRay(0, 224, -10, 0, 12, -10, 24, 92, 0.96, 0.84, 0.52, 0.085);
    addRay(-22, 222, -120, -30, 6, -135, 16, 62, 0.96, 0.84, 0.52, 0.075);
    addRay(22, 222, -120, 30, 6, -135, 16, 62, 0.96, 0.84, 0.52, 0.075);
    addRay(0, 218, 65, 0, 12, 85, 18, 72, 0.88, 0.86, 0.78, 0.055);
    // 光之门前青白逆光束
    addRay(0, 92, -225, 0, 14, -95, 32, 95, 0.36, 0.78, 0.92, 0.075);
    const rayBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, rayBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(rayData), gl.STATIC_DRAW);
    const rayCount = rayData.length / 7;

    // 18 颗脉冲深红祈祷星辰（殿外漂浮）
    const crimsonChars = ['audrey','alger','derrick','fors','xio','emlyn','cattleya','leonard','lumian','franca','jenna','sharron','will','azik','bernadette','danitz','edwina','melissa'];
    const crimsonStars = crimsonChars.map((cid, i) => {
      const ang = (i / crimsonChars.length) * Math.PI * 2 + 0.18;
      const rad = 185 + (i % 3) * 58;
      const ch = app.CHAR_MAP[cid];
      return {
        kind: 'star',
        char: ch,
        x: Math.cos(ang) * rad,
        y: 36 + (i % 5) * 20,
        z: Math.sin(ang) * rad - 20,
        phase: i * 1.13,
        size: 155 + (i % 3) * 42,
        label: ch ? `深红星辰 · ${ch.name.split('（')[0]}` : '深红星辰',
        prayer: FALLBACK_PRAYERS[cid] || `“愚者先生，${ch ? ch.name.split('（')[0] : '旅人'}正在星光彼端向您祈祷……”`
      };
    });

    // 7 只悬浮历史光茧（光之门上方）
    const cocoons = [
      { x: -34, y: 156, z: -212, awakened: true,  phase: 0.4 },
      { x: -16, y: 142, z: -218, awakened: true,  phase: 1.5 },
      { x:   2, y: 164, z: -206, awakened: true,  phase: 2.3 },
      { x:  22, y: 148, z: -216, awakened: false, phase: 3.1 },
      { x:  38, y: 160, z: -210, awakened: false, phase: 4.0 },
      { x: -24, y: 174, z: -224, awakened: false, phase: 4.9 },
      { x:  14, y: 176, z: -222, awakened: false, phase: 5.7 }
    ];

    // 动态星点缓冲
    const starBuf = gl.createBuffer();
    const identMat = mat4Identity();

    // ------------------------------------------------------------
    // 4 机位预设 & 状态机（全景机位位于柱廊内轴线上，无前景柱子遮挡！）
    // ------------------------------------------------------------
    const PRESETS = {
      overview: { tx: 0, ty: 38, tz: -48,  yaw: 0.17,   pitch: 0.19, dist: 272 },
      fool:     { tx: 0, ty: 18, tz: 45,   yaw: Math.PI, pitch: 0.08, dist: 172 },
      table:    { tx: 0, ty: 17, tz: -18,  yaw: 0.26,   pitch: 0.18, dist: 118 },
      gate:     { tx: 0, ty: 78, tz: -220, yaw: 0.06,   pitch: -0.14, dist: 152 }
    };

    let activePreset = 'overview';
    let userOrbited = false;
    let open = false;
    let rafId = null;
    let tx = 0, ty = 38, tz = -48, yaw = 0.17, pitch = 0.19, dist = 272;
    let tgtTx = tx, tgtTy = ty, tgtTz = tz, tgtYaw = yaw, tgtPitch = pitch, tgtDist = dist;
    let walkPos = { x: 0, y: 26, z: 162 };
    let walkYaw = 0;
    let walkPitch = 0.02;
    let walkDistAccum = 0;
    let lastFootstepAt = 0;
    let lastFrameTs = 0;
    const keysPressed = new Set();
    let doorOpen = 0, hoverDoor = 0, targetHoverDoor = 0;
    let flying = false, flyStart = 0, flyTarget = 'graph', flyOpen3D = false;
    let knockTime = -99999;
    let lastVP = identMat;
    let dragging = false, dragMoved = false, lastX = 0, lastY = 0;
    let pointerX = -999, pointerY = -999;
    let hoveredItem = null;
    let toastTimer = null;

    // 自由漫步提示 HUD
    let walkHud = document.getElementById('palaceWalkHud');
    if (!walkHud) {
      walkHud = document.createElement('div');
      walkHud.id = 'palaceWalkHud';
      walkHud.className = 'palace-walk-hud';
      walkHud.textContent = '🚶 漫步模式：WASD / 方向键移动 · 拖拽环顾四周 · 点击桌面圣物/座椅互动';
      cover.appendChild(walkHud);
    }

    // 建筑导览热点（锚点在长桌/门旁中低处，远离顶部控制栏）
    const HOTSPOTS = [
      { id: 'hs_gate',  label: '光之门 · 步入星图',  x: 0,    y: 84,  z: -222, view: 'graph', open3D: false },
      { id: 'hs_dome',  label: '愚者主位 · 3D 星穹', x: 0,    y: 48,  z: -139, view: 'graph', open3D: true  },
      { id: 'hs_hall',  label: '青铜长桌 · 22 席位', x: -64,  y: 34,  z: -35,  view: 'table', open3D: false },
      { id: 'hs_vault', label: '巨柱秘廊 · 封印物',  x: 84,   y: 46,  z: -80,  view: 'atlas', open3D: false }
    ];
    if (hotspotsEl) {
      hotspotsEl.innerHTML = HOTSPOTS.map(h =>
        `<button class="palace-hs-btn" id="${h.id}" type="button">${escHtml(h.label)}</button>`
      ).join('');
      HOTSPOTS.forEach(h => {
        document.getElementById(h.id)?.addEventListener('click', () => enterArchive(h.view, h.open3D));
      });
    }

    // 3D 源堡 3.0：预加载塔罗席位成员与穹顶星灵画廊的古典油画
    const portraitCache = new Map();
    function getPortraitImg(charId) {
      if (!charId) return null;
      if (portraitCache.has(charId)) return portraitCache.get(charId);
      const img = new Image();
      img.decoding = 'async';
      img.src = `portraits/${charId}.jpg`;
      portraitCache.set(charId, img);
      return img;
    }
    const DOME_GALLERY_IDS = [
      'klein', 'evernight', 'adam', 'amon', 'roselle', 'lumian',
      'mgod', 'mtod', 'coi', 'cw', 'ga', 'bethel'
    ];
    const domeGallery = DOME_GALLERY_IDS.map((id, idx) => {
      const ang = (idx / DOME_GALLERY_IDS.length) * Math.PI * 2;
      const c = app.CHAR_MAP ? (typeof app.CHAR_MAP.get === 'function' ? app.CHAR_MAP.get(id) : app.CHAR_MAP[id]) : null;
      getPortraitImg(id);
      return {
        id,
        char: c,
        angle: ang,
        radius: 174,
        y: 118 + (idx % 2) * 14,
        phase: idx * 0.65,
        kind: 'gallery',
        label: c ? `✦ 星灵画廊 · ${c.name.split('（')[0]}` : id,
        prayer: c ? (c.quote || c.bio || '') : ''
      };
    });

    function showPrayerToast(item) {
      if (!toastEl || !item) return;
      clearTimeout(toastTimer);
      const portraitThumb = item.char
        ? `<img src="portraits/${escHtml(item.char.id)}.jpg" alt="" style="width:48px;height:64px;object-fit:cover;border-radius:6px;border:1px solid rgba(245,200,118,0.55);flex-shrink:0;box-shadow:0 4px 14px rgba(0,0,0,0.65);">`
        : '';
      const btnHtml = item.onAction
        ? `<button class="btn-primary pp-btn" id="ppJumpRelicBtn">${escHtml(item.actionLabel || '前往')}</button>`
        : (item.char
          ? `<div style="display:flex;gap:6px;flex-shrink:0;">
               <button class="btn-primary pp-btn" id="ppJumpCharBtn">查阅档案</button>
               <button class="btn-ghost pp-btn" id="ppJumpMuseumBtn" style="border-color:rgba(245,200,118,0.45);color:#fef08a;">🏛 鉴赏</button>
             </div>`
          : '');
      toastEl.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
          ${portraitThumb}
          <div>
            <strong>${escHtml(item.label)}</strong>
            <span>${escHtml(item.prayer)}</span>
          </div>
        </div>
        ${btnHtml}`;
      toastEl.classList.add('show');
      document.getElementById('ppJumpCharBtn')?.addEventListener('click', () => {
        closeCover(true);
        app.openDrawer(item.char.id);
      });
      document.getElementById('ppJumpMuseumBtn')?.addEventListener('click', () => {
        closeCover(true);
        if (window.LOTMEpic && window.LOTMEpic.openMuseum) {
          window.LOTMEpic.openMuseum(item.char.id);
        } else {
          app.switchView('gallery');
        }
      });
      document.getElementById('ppJumpRelicBtn')?.addEventListener('click', () => {
        item.onAction();
      });
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 7500);
    }

    function setCameraPreset(name) {
      activePreset = name;
      userOrbited = false;
      if (name === 'walk') {
        walkPos = { x: 0, y: 26, z: 162 };
        walkYaw = 0;
        walkPitch = 0.02;
        if (walkHud) walkHud.classList.add('show');
      } else {
        const p = PRESETS[name] || PRESETS.overview;
        tgtTx = p.tx; tgtTy = p.ty; tgtTz = p.tz;
        tgtYaw = p.yaw; tgtPitch = p.pitch; tgtDist = p.dist;
        if (walkHud) walkHud.classList.remove('show');
      }
      cover.querySelectorAll('[data-pcam]').forEach(b => b.classList.toggle('active', b.dataset.pcam === name));
      sfx('playUiClick');
    }

    function knockTable() {
      knockTime = performance.now();
      sfx('playTableKnock');
      showPrayerToast({
        label: '🔔 咚——青铜长桌灵性涟漪荡开',
        prayer: '二十二张雕花高背椅与十八颗深红星辰同时泛起回应微光——“欢迎来到灰雾之上。”',
        char: null
      });
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, window.innerWidth);
      const h = Math.max(320, window.innerHeight);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (hudCanvas && hudCtx) {
        hudCanvas.width = Math.round(w * dpr);
        hudCanvas.height = Math.round(h * dpr);
        hudCanvas.style.width = `${w}px`;
        hudCanvas.style.height = `${h}px`;
        hudCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      return { w, h };
    }

    function bindSolidAttribs(buf) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      const stride = 40;
      const aPos = gl.getAttribLocation(solidProg, 'aPos');
      const aNorm = gl.getAttribLocation(solidProg, 'aNorm');
      const aColor = gl.getAttribLocation(solidProg, 'aColor');
      const aMat = gl.getAttribLocation(solidProg, 'aMat');
      gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(aNorm); gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, stride, 12);
      gl.enableVertexAttribArray(aColor); gl.vertexAttribPointer(aColor, 3, gl.FLOAT, false, stride, 24);
      gl.enableVertexAttribArray(aMat); gl.vertexAttribPointer(aMat, 1, gl.FLOAT, false, stride, 36);
    }

    function render(ts) {
      if (!open) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (Math.abs(canvas.clientWidth - w) > 2 || Math.abs(canvas.clientHeight - h) > 2) resize();
      const tSec = ts * 0.001;
      const dt = Math.min(0.06, Math.max(0.008, lastFrameTs ? (ts - lastFrameTs) * 0.001 : 0.016));
      lastFrameTs = ts;
      const pal = getThemeColors();
      const knockAge = (ts - knockTime) * 0.001;

      let eye, lookTarget;
      if (flying) {
        const t = Math.min(1, (ts - flyStart) / 1150);
        const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        doorOpen = Math.min(1, ease * 1.35);
        tx += (0 - tx) * 0.14;
        ty += (56 - ty) * 0.14;
        tz += (-232 - tz) * 0.14;
        yaw += (0 - yaw) * 0.12;
        pitch += (0.04 - pitch) * 0.12;
        dist = Math.max(14, dist * (1 - ease * 0.14));
        if (flash) flash.style.opacity = String(Math.max(0, (t - 0.58) / 0.42));
        if (t >= 1) {
          flying = false;
          closeCover(true);
          app.switchView(flyTarget);
          if (flyOpen3D) {
            setTimeout(() => { if (window.LOTM3D && !window.LOTM3D.isActive()) window.LOTM3D.set3DMode(true); }, 90);
          }
          return;
        }
        eye = [
          tx + Math.sin(yaw) * Math.cos(pitch) * dist,
          ty + Math.sin(pitch) * dist,
          tz + Math.cos(yaw) * Math.cos(pitch) * dist
        ];
        lookTarget = [tx, ty, tz];
      } else if (activePreset === 'walk') {
        const fwdX = -Math.sin(walkYaw);
        const fwdZ = -Math.cos(walkYaw);
        const rgtX = Math.cos(walkYaw);
        const rgtZ = -Math.sin(walkYaw);
        let mvF = 0, mvR = 0;
        if (keysPressed.has('w') || keysPressed.has('arrowup')) mvF += 1;
        if (keysPressed.has('s') || keysPressed.has('arrowdown')) mvF -= 1;
        if (keysPressed.has('d') || keysPressed.has('arrowright')) mvR += 1;
        if (keysPressed.has('a') || keysPressed.has('arrowleft')) mvR -= 1;
        const speed = 88;
        let moving = 0;
        if (mvF || mvR) {
          const len = Math.hypot(mvF, mvR) || 1;
          const dx = (fwdX * mvF + rgtX * mvR) / len * speed * dt;
          const dz = (fwdZ * mvF + rgtZ * mvR) / len * speed * dt;
          walkPos.x = Math.max(-106, Math.min(106, walkPos.x + dx));
          walkPos.z = Math.max(-204, Math.min(198, walkPos.z + dz));
          // 青铜长桌柔顺 AABB 绕行碰撞体
          if (Math.abs(walkPos.x) < 27 && Math.abs(walkPos.z) < 125) {
            const penX = 27 - Math.abs(walkPos.x);
            const penZ = 125 - Math.abs(walkPos.z);
            if (penX < penZ) walkPos.x = walkPos.x >= 0 ? 27 : -27;
            else walkPos.z = walkPos.z >= 0 ? 125 : -125;
          }
          moving = Math.hypot(dx, dz);
          walkDistAccum += moving;
          if (ts - lastFootstepAt > 360 && walkDistAccum > 38) {
            walkDistAccum = 0;
            lastFootstepAt = ts;
            sfx('playFootstep');
          }
        }
        const bob = moving > 0.05 ? Math.sin(ts * 0.011) * 0.9 : 0;
        eye = [walkPos.x, walkPos.y + bob, walkPos.z];
        lookTarget = [
          walkPos.x + fwdX * Math.cos(walkPitch) * 60,
          walkPos.y + bob + Math.sin(walkPitch) * 60,
          walkPos.z + fwdZ * Math.cos(walkPitch) * 60
        ];
        hoverDoor += (targetHoverDoor - hoverDoor) * 0.09;
        doorOpen = hoverDoor;
      } else {
        if (!dragging && activePreset === 'overview' && !userOrbited) {
          tgtYaw = PRESETS.overview.yaw + Math.sin(tSec * 0.22) * 0.11;
        }
        tx += (tgtTx - tx) * 0.09;
        ty += (tgtTy - ty) * 0.09;
        tz += (tgtTz - tz) * 0.09;
        yaw += (tgtYaw - yaw) * 0.09;
        pitch += (tgtPitch - pitch) * 0.09;
        dist += (tgtDist - dist) * 0.09;
        hoverDoor += (targetHoverDoor - hoverDoor) * 0.09;
        doorOpen = hoverDoor;
        eye = [
          tx + Math.sin(yaw) * Math.cos(pitch) * dist,
          ty + Math.sin(pitch) * dist,
          tz + Math.cos(yaw) * Math.cos(pitch) * dist
        ];
        lookTarget = [tx, ty, tz];
      }

      const proj = mat4Perspective(Math.PI * 0.28, w / Math.max(1, h), 2.0, 2600.0);
      const view = mat4LookAt(eye, lookTarget, [0, 1, 0]);
      const vp = mat4Multiply(proj, view);
      lastVP = vp;

      gl.clearColor(pal.sky[0], pal.sky[1], pal.sky[2], 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(true);
      gl.disable(gl.CULL_FACE);
      gl.disable(gl.BLEND);

      // PASS 1：神殿石材 / 斑驳青铜长桌 / 22 张高背椅 / 光之门漩涡
      gl.useProgram(solidProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(solidProg, 'uVP'), false, vp);
      gl.uniform1f(gl.getUniformLocation(solidProg, 'uTime'), tSec);
      gl.uniform3fv(gl.getUniformLocation(solidProg, 'uCamPos'), eye);
      gl.uniform3fv(gl.getUniformLocation(solidProg, 'uFogColor'), pal.fog);
      gl.uniform3fv(gl.getUniformLocation(solidProg, 'uAccent'), pal.accent);
      gl.uniform1f(gl.getUniformLocation(solidProg, 'uKnockAge'), knockAge >= 0 ? knockAge : -1.0);
      gl.uniform1f(gl.getUniformLocation(solidProg, 'uDoorOpen'), doorOpen);

      gl.uniformMatrix4fv(gl.getUniformLocation(solidProg, 'uModel'), false, identMat);
      bindSolidAttribs(mainBuf);
      gl.drawArrays(gl.TRIANGLES, 0, mainCount);

      // 左/右双开青铜门（绕各自门轴旋转向内开启）
      const swing = doorOpen * (Math.PI * 0.44);
      gl.uniformMatrix4fv(gl.getUniformLocation(solidProg, 'uModel'), false, mat4TranslateRotY(0, 0, 0, -swing, -40, -224));
      bindSolidAttribs(doorLeftBuf);
      gl.drawArrays(gl.TRIANGLES, 0, doorLeftVerts.length / 10);

      gl.uniformMatrix4fv(gl.getUniformLocation(solidProg, 'uModel'), false, mat4TranslateRotY(0, 0, 0, swing, 40, -224));
      bindSolidAttribs(doorRightBuf);
      gl.drawArrays(gl.TRIANGLES, 0, doorRightVerts.length / 10);

      // PASS 2：无垠 FBM 体积灰雾云海
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      gl.useProgram(fogProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(fogProg, 'uVP'), false, vp);
      gl.uniform1f(gl.getUniformLocation(fogProg, 'uTime'), tSec);
      gl.uniform3fv(gl.getUniformLocation(fogProg, 'uFogColor'), pal.fog);
      gl.uniform3fv(gl.getUniformLocation(fogProg, 'uMistTint'), pal.mistTint);
      gl.uniform3fv(gl.getUniformLocation(fogProg, 'uCamPos'), eye);
      gl.uniform1f(gl.getUniformLocation(fogProg, 'uAlphaScale'), 0.92);
      gl.bindBuffer(gl.ARRAY_BUFFER, fogBuf);
      const fPos = gl.getAttribLocation(fogProg, 'aPos');
      gl.enableVertexAttribArray(fPos);
      gl.vertexAttribPointer(fPos, 3, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.uniform1f(gl.getUniformLocation(fogProg, 'uAlphaScale'), 0.42);
      gl.drawArrays(gl.TRIANGLES, 6, 6);

      // PASS 3：体积圣光束（God Rays，叠加混合）
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.useProgram(glowProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(glowProg, 'uVP'), false, vp);
      gl.bindBuffer(gl.ARRAY_BUFFER, rayBuf);
      const gPos = gl.getAttribLocation(glowProg, 'aPos');
      const gCol = gl.getAttribLocation(glowProg, 'aColor');
      gl.enableVertexAttribArray(gPos); gl.vertexAttribPointer(gPos, 3, gl.FLOAT, false, 28, 0);
      gl.enableVertexAttribArray(gCol); gl.vertexAttribPointer(gCol, 4, gl.FLOAT, false, 28, 12);
      gl.drawArrays(gl.TRIANGLES, 0, rayCount);

      // PASS 4：脉冲深红星辰 + 7 只历史光茧 + 22 座椅星座徽光点
      const starData = [];
      const pushStar = (x, y, z, sz, r, g, b, a) => starData.push(x, y, z, sz, r, g, b, a);
      const knockBoost = (knockAge >= 0 && knockAge < 2.2) ? (1.0 - knockAge / 2.2) : 0;

      crimsonStars.forEach(s => {
        const pulse = 0.78 + Math.sin(tSec * 2.1 + s.phase) * 0.22 + knockBoost * 0.45;
        pushStar(s.x, s.y + Math.sin(tSec * 0.9 + s.phase) * 3.0, s.z, s.size * pulse, 0.96, 0.16, 0.24, 0.95);
      });
      cocoons.forEach(c => {
        const bob = Math.sin(tSec * 0.95 + c.phase) * 3.2;
        if (c.awakened) pushStar(c.x, c.y + bob, c.z, 195, 1.0, 0.90, 0.58, 0.88);
        else pushStar(c.x, c.y + bob, c.z, 165, 0.55, 0.78, 0.92, 0.65);
      });
      chairHotspots.forEach((ch, idx) => {
        const flare = ch.char ? (0.65 + Math.sin(tSec * 1.6 + idx * 0.7) * 0.18 + knockBoost * 0.65) : 0.28;
        pushStar(ch.x, ch.y, ch.z, ch.seat.pos === 'head' ? 92 : 52, ch.color[0], ch.color[1], ch.color[2], flare);
      });
      tableRelics.forEach((rl, idx) => {
        const pulse = 0.78 + Math.sin(tSec * 2.5 + idx * 1.4) * 0.22;
        pushStar(rl.x, rl.y + 1.5, rl.z, 76 * pulse, rl.color[0], rl.color[1], rl.color[2], 0.92);
      });

      gl.useProgram(starProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(starProg, 'uVP'), false, vp);
      gl.uniform1f(gl.getUniformLocation(starProg, 'uScalePx'), Math.min(canvas.width, canvas.height) * 0.14);
      gl.bindBuffer(gl.ARRAY_BUFFER, starBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(starData), gl.DYNAMIC_DRAW);
      const sPos = gl.getAttribLocation(starProg, 'aPos');
      const sSize = gl.getAttribLocation(starProg, 'aSize');
      const sCol = gl.getAttribLocation(starProg, 'aColor');
      gl.enableVertexAttribArray(sPos); gl.vertexAttribPointer(sPos, 3, gl.FLOAT, false, 32, 0);
      gl.enableVertexAttribArray(sSize); gl.vertexAttribPointer(sSize, 1, gl.FLOAT, false, 32, 12);
      gl.enableVertexAttribArray(sCol); gl.vertexAttribPointer(sCol, 4, gl.FLOAT, false, 32, 16);
      gl.drawArrays(gl.POINTS, 0, starData.length / 8);

      gl.depthMask(true);
      gl.disable(gl.BLEND);

      // ------------------------------------------------------------
      // PASS 5：2D HUD Canvas 投影光茧悬丝、罗马数字座椅标识与悬停选中框
      // ------------------------------------------------------------
      if (hudCtx) {
        hudCtx.clearRect(0, 0, w, h);

        // 光茧垂吊银丝
        hudCtx.save();
        hudCtx.strokeStyle = 'rgba(226, 232, 240, 0.26)';
        hudCtx.lineWidth = 1;
        cocoons.forEach(c => {
          const bob = Math.sin(tSec * 0.95 + c.phase) * 3.2;
          const pBot = projectWorldToScreen(c.x, c.y + bob, c.z, vp, w, h);
          const pTop = projectWorldToScreen(c.x, 224, c.z, vp, w, h);
          if (pBot && pTop) {
            hudCtx.beginPath();
            hudCtx.moveTo(pTop.x, pTop.y);
            hudCtx.lineTo(pBot.x, pBot.y);
            hudCtx.stroke();
          }
        });
        hudCtx.restore();

        // 3D 源堡 3.0：穹顶环绕星灵油画画廊（12 幅神明与主角油画浮空巡航）
        let best = null;
        let bestD = 26;
        hudCtx.save();
        domeGallery.forEach(dg => {
          const a = dg.angle + tSec * 0.045;
          const gx = Math.cos(a) * dg.radius;
          const gz = -48 + Math.sin(a) * dg.radius * 0.85;
          const gy = dg.y + Math.sin(tSec * 0.75 + dg.phase) * 3.5;
          const p = projectWorldToScreen(gx, gy, gz, vp, w, h);
          if (!p || p.w < 40 || p.w > 540) return;
          const cardH = Math.max(22, Math.min(54, 8200 / p.w));
          const cardW = cardH * 0.75;
          const alpha = Math.max(0.14, Math.min(0.68, 1.0 - (p.w - 110) / 420));
          const img = getPortraitImg(dg.id);
          hudCtx.save();
          hudCtx.globalAlpha = alpha;
          hudCtx.fillStyle = 'rgba(10, 13, 22, 0.72)';
          hudCtx.strokeStyle = 'rgba(245, 200, 118, 0.65)';
          hudCtx.lineWidth = 1.2;
          hudCtx.fillRect(p.x - cardW / 2, p.y - cardH / 2, cardW, cardH);
          if (img && img.complete && img.naturalWidth > 0) {
            hudCtx.drawImage(img, p.x - cardW / 2 + 1.5, p.y - cardH / 2 + 1.5, cardW - 3, cardH - 3);
          }
          hudCtx.strokeRect(p.x - cardW / 2, p.y - cardH / 2, cardW, cardH);
          hudCtx.restore();
          if (!dragging && pointerX >= 0) {
            const d = Math.hypot(p.x - pointerX, p.y - pointerY);
            if (d < Math.max(20, cardW * 0.65) && d < bestD + 6) {
              bestD = d;
              best = { item: dg, p };
            }
          }
        });
        hudCtx.restore();

        // 座椅罗马数字标签 + 塔罗成员全息星影徽章 + 悬停拾取
        hudCtx.save();
        hudCtx.textAlign = 'center';
        hudCtx.textBaseline = 'middle';

        chairHotspots.forEach(ch => {
          const p = projectWorldToScreen(ch.x, ch.topY, ch.z, vp, w, h);
          if (!p) return;
          const pHalo = ch.char ? projectWorldToScreen(ch.x, ch.topY + 13 + Math.sin(tSec * 1.4 + ch.x) * 1.6, ch.z, vp, w, h) : null;
          if (!dragging && pointerX >= 0) {
            const d1 = Math.hypot(p.x - pointerX, p.y - pointerY);
            const d2 = pHalo ? Math.hypot(pHalo.x - pointerX, pHalo.y - pointerY) : 9999;
            const d = Math.min(d1, d2);
            if (d < bestD) { bestD = d; best = { item: ch, p: d2 < d1 ? pHalo : p }; }
          }
          if (ch.char && pHalo && pHalo.w > 30 && pHalo.w < 430) {
            const rad = Math.max(9, Math.min(20, 2900 / pHalo.w));
            const alpha = Math.max(0.28, Math.min(0.92, 1.0 - (pHalo.w - 85) / 360));
            const isFool = ch.seat.pos === 'head';
            hudCtx.save();
            // 深红星辰光柱
            const beam = hudCtx.createLinearGradient(p.x, p.y, pHalo.x, pHalo.y);
            beam.addColorStop(0, isFool ? 'rgba(245, 200, 118, 0.55)' : 'rgba(224, 82, 99, 0.45)');
            beam.addColorStop(1, 'rgba(245, 200, 118, 0.05)');
            hudCtx.globalAlpha = alpha * 0.8;
            hudCtx.strokeStyle = beam;
            hudCtx.lineWidth = isFool ? 2.4 : 1.5;
            hudCtx.beginPath();
            hudCtx.moveTo(p.x, p.y);
            hudCtx.lineTo(pHalo.x, pHalo.y + rad);
            hudCtx.stroke();

            // 圆形油画全息徽章
            const img = getPortraitImg(ch.char.id);
            hudCtx.globalAlpha = alpha;
            hudCtx.beginPath();
            hudCtx.arc(pHalo.x, pHalo.y, rad, 0, Math.PI * 2);
            hudCtx.fillStyle = '#0c101a';
            hudCtx.fill();
            if (img && img.complete && img.naturalWidth > 0) {
              hudCtx.save();
              hudCtx.beginPath();
              hudCtx.arc(pHalo.x, pHalo.y, rad - 1.5, 0, Math.PI * 2);
              hudCtx.clip();
              hudCtx.drawImage(img, pHalo.x - rad, pHalo.y - rad, rad * 2, rad * 2);
              hudCtx.restore();
            }
            hudCtx.strokeStyle = isFool ? '#fef08a' : '#f5c876';
            hudCtx.lineWidth = isFool ? 2.0 : 1.35;
            hudCtx.beginPath();
            hudCtx.arc(pHalo.x, pHalo.y, rad, 0, Math.PI * 2);
            hudCtx.stroke();
            hudCtx.restore();
          }
          if (ch.char || ch.seat.pos === 'head' || ch.seat.pos === 'foot' || p.w < 230) {
            const alpha = Math.max(0.2, Math.min(0.95, 1.0 - (p.w - 90) / 360));
            hudCtx.globalAlpha = ch.char ? alpha : alpha * 0.52;
            hudCtx.font = `700 ${ch.seat.pos === 'head' ? 14 : 11}px "Cinzel", serif`;
            hudCtx.fillStyle = ch.seat.pos === 'head' ? '#fef08a' : (ch.char ? pal.hudGold : '#94a3b8');
            hudCtx.shadowColor = 'rgba(0,0,0,0.92)';
            hudCtx.shadowBlur = 5;
            hudCtx.fillText(ch.seat.num, p.x, p.y);
          }
        });

        crimsonStars.forEach(s => {
          const p = projectWorldToScreen(s.x, s.y + Math.sin(tSec * 0.9 + s.phase) * 3.0, s.z, vp, w, h);
          if (!p || dragging || pointerX < 0) return;
          const d = Math.hypot(p.x - pointerX, p.y - pointerY);
          if (d < bestD) { bestD = d; best = { item: s, p }; }
        });

        tableRelics.forEach(rl => {
          const p = projectWorldToScreen(rl.x, rl.y + 2.5, rl.z, vp, w, h);
          if (!p) return;
          // 菱形桌面圣物标识
          hudCtx.globalAlpha = Math.max(0.45, Math.min(0.95, 1.0 - (p.w - 80) / 360));
          hudCtx.strokeStyle = `rgb(${Math.round(rl.color[0]*255)}, ${Math.round(rl.color[1]*255)}, ${Math.round(rl.color[2]*255)})`;
          hudCtx.fillStyle = 'rgba(10, 14, 22, 0.7)';
          hudCtx.lineWidth = 1.4;
          hudCtx.beginPath();
          hudCtx.moveTo(p.x, p.y - 6);
          hudCtx.lineTo(p.x + 6, p.y);
          hudCtx.lineTo(p.x, p.y + 6);
          hudCtx.lineTo(p.x - 6, p.y);
          hudCtx.closePath();
          hudCtx.fill();
          hudCtx.stroke();
          if (activePreset === 'table' || activePreset === 'walk' || p.w < 175) {
            hudCtx.font = '600 10px "Noto Serif SC", serif';
            hudCtx.fillStyle = '#fef3c7';
            hudCtx.fillText(rl.label.split(' · ')[1] || rl.label, p.x, p.y - 13);
          }
          if (!dragging && pointerX >= 0) {
            const d = Math.hypot(p.x - pointerX, p.y - pointerY);
            if (d < Math.max(bestD, 28)) { bestD = d; best = { item: rl, p }; }
          }
        });

        hoveredItem = best ? best.item : null;
        canvas.style.cursor = dragging ? 'grabbing' : (hoveredItem ? 'pointer' : 'grab');

        if (best) {
          hudCtx.globalAlpha = 1;
          hudCtx.strokeStyle = best.item.kind === 'star' ? '#fb7185' : '#fde68a';
          hudCtx.lineWidth = 1.5;
          hudCtx.beginPath();
          hudCtx.arc(best.p.x, best.p.y, 16, 0, Math.PI * 2);
          hudCtx.stroke();
          hudCtx.font = '600 12px "Noto Serif SC", serif';
          const lbl = best.item.label;
          const tw = hudCtx.measureText(lbl).width + 16;
          const bx = Math.min(w - tw / 2 - 12, Math.max(tw / 2 + 12, best.p.x));
          const by = Math.max(120, best.p.y - 30);
          hudCtx.fillStyle = 'rgba(10, 14, 22, 0.88)';
          hudCtx.fillRect(bx - tw / 2, by - 12, tw, 24);
          hudCtx.strokeRect(bx - tw / 2, by - 12, tw, 24);
          hudCtx.fillStyle = '#fef3c7';
          hudCtx.fillText(lbl, bx, by);
        }
        hudCtx.restore();
      }

      // 更新建筑热点按钮位置（仅全景模式显示，避免遮挡近景长桌）
      HOTSPOTS.forEach(hs => {
        const el = document.getElementById(hs.id);
        if (!el) return;
        if (flying || activePreset !== 'overview') {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          return;
        }
        const p = projectWorldToScreen(hs.x, hs.y, hs.z, vp, w, h);
        if (!p || p.x < 70 || p.x > w - 70 || p.y < 218 || p.y > h - 145) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          return;
        }
        el.style.opacity = '0.9';
        el.style.pointerEvents = 'auto';
        el.style.left = `${Math.round(p.x)}px`;
        el.style.top = `${Math.round(p.y)}px`;
      });

      rafId = requestAnimationFrame(render);
    }

    function openCover() {
      open = true;
      flying = false;
      doorOpen = 0;
      hoverDoor = 0;
      targetHoverDoor = 0;
      setCameraPreset('overview');
      if (flash) flash.style.opacity = '0';
      cover.classList.add('open');
      cover.setAttribute('aria-hidden', 'false');
      resize();
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(render);
    }

    function closeCover(markEntered = true) {
      open = false;
      flying = false;
      keysPressed.clear();
      if (walkHud) walkHud.classList.remove('show');
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      cover.classList.remove('open');
      cover.setAttribute('aria-hidden', 'true');
      if (flash) flash.style.opacity = '0';
      if (toastEl) toastEl.classList.remove('show');
      if (markEntered) sessionStorage.setItem('lotm_palace_entered', '1');
    }

    function enterArchive(targetView = 'graph', open3D = false) {
      if (flying || !open) return;
      flying = true;
      keysPressed.clear();
      flyStart = performance.now();
      flyTarget = targetView;
      flyOpen3D = Boolean(open3D);
      sfx('playDoorOpen');
      sfx('playCosmicBell');
    }

    window.addEventListener('keydown', e => {
      if (!open || flying) return;
      if (/input|textarea|select/i.test((e.target && e.target.tagName) || '')) return;
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        if (activePreset !== 'walk') setCameraPreset('walk');
        keysPressed.add(k);
        e.preventDefault();
      }
    });
    window.addEventListener('keyup', e => {
      keysPressed.delete(e.key.toLowerCase());
    });
    window.addEventListener('blur', () => keysPressed.clear());

    canvas.addEventListener('pointerdown', e => {
      if (flying) return;
      dragging = true;
      dragMoved = false;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', e => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!dragging || flying) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 3) { dragMoved = true; userOrbited = true; }
      if (activePreset === 'walk') {
        walkYaw -= dx * 0.0055;
        walkPitch = Math.max(-0.55, Math.min(0.55, walkPitch - dy * 0.0045));
      } else {
        tgtYaw -= dx * 0.0068;
        tgtPitch = Math.max(-0.26, Math.min(0.85, tgtPitch + dy * 0.0055));
      }
      lastX = e.clientX;
      lastY = e.clientY;
    });
    canvas.addEventListener('pointerup', e => {
      dragging = false;
      if (!dragMoved && hoveredItem) {
        if (hoveredItem.sfx) sfx(hoveredItem.sfx);
        else if (hoveredItem.kind === 'chair') {
          sfx(hoveredItem.seat && hoveredItem.seat.pos === 'head' ? 'playCosmicBell' : 'playStarChime');
          if (activePreset !== 'walk') {
            tgtTx = hoveredItem.x * 0.72;
            tgtTy = Math.max(18, hoveredItem.topY * 0.75);
            tgtTz = hoveredItem.z * 0.72;
            tgtDist = Math.min(tgtDist, 145);
            userOrbited = true;
          }
        } else {
          sfx('playStarChime');
        }
        showPrayerToast(hoveredItem);
      }
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    });
    canvas.addEventListener('pointerleave', () => { pointerX = -999; pointerY = -999; hoveredItem = null; });
    canvas.addEventListener('wheel', e => {
      if (!open || flying) return;
      e.preventDefault();
      tgtDist = Math.max(78, Math.min(540, tgtDist + e.deltaY * 0.36));
    }, { passive: false });
    window.addEventListener('resize', () => { if (open) resize(); });

    cover.querySelectorAll('[data-pcam]').forEach(btn => {
      btn.addEventListener('click', () => setCameraPreset(btn.dataset.pcam));
    });
    knockBtn?.addEventListener('click', knockTable);
    enterBtn?.addEventListener('click', () => enterArchive('graph', false));
    enterBtn?.addEventListener('pointerenter', () => { targetHoverDoor = 0.28; });
    enterBtn?.addEventListener('pointerleave', () => { targetHoverDoor = 0; });
    skipBtn?.addEventListener('click', () => closeCover(true));
    openBtn?.addEventListener('click', () => openCover());
    cover.querySelectorAll('[data-pjump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.pjump;
        if (target === 'graph3d') enterArchive('graph', true);
        else enterArchive(target, false);
      });
    });

    if (localStorage.getItem('lotm_entered') === '1' && sessionStorage.getItem('lotm_palace_entered') !== '1') {
      openCover();
    }

    return {
      openCover,
      closeCover,
      setCameraPreset,
      knockTable,
      getStats: () => ({
        webgl: true,
        seats: chairHotspots.length,
        crimsonStars: crimsonStars.length,
        cocoons: cocoons.length,
        columns: colZs.length * 2,
        triangles: Math.round(mainCount / 3)
      })
    };
  }

  // ============================================================
  // 2. 8 大镇馆封印物 · 3D 立体展柜检视台（原样保留）
  // ============================================================
  function rotProject(x, y, z, yaw, pitch, camDist, fov, cx, cy) {
    const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
    const rx = x * cosY - z * sinY;
    const rz1 = x * sinY + z * cosY;
    const ry = y * cosP - rz1 * sinP;
    const rz = y * sinP + rz1 * cosP;
    const depth = camDist + rz;
    if (depth <= 20) return null;
    const scale = fov / depth;
    return { x: cx + rx * scale, y: cy + ry * scale, z: rz, scale };
  }

  const ART3D_SPECS = [
    { id: 'sa_008', label: '0-08 羽毛笔', kind: 'quill', color: '#e05263' },
    { id: 'sa_002', label: '0-02 黄铜书', kind: 'book', color: '#d4af37' },
    { id: 'sa_005', label: '0-05 许愿神灯', kind: 'lamp', color: '#fbbf24' },
    { id: 'sa_061', label: '0-61 旧日之盒', kind: 'box', color: '#a78bfa' },
    { id: 'sa_dice', label: '概率之骰', kind: 'icosa', color: '#fde047' },
    { id: 'sa_amon_monocle', label: '阿蒙单片镜', kind: 'monocle', color: '#f8fafc' },
    { id: 'sa_arodes', label: '魔镜阿罗德斯', kind: 'mirror', color: '#93c5fd' },
    { id: 'sa_fallen_mercury', label: '堕落水银短刀', kind: 'dagger', color: '#fb7185' }
  ];

  function buildGeometry(kind) {
    const verts = [];
    const edges = [];
    const pushV = (x, y, z) => { verts.push([x, y, z]); return verts.length - 1; };
    const pushRing = (cx, cy, cz, r, n = 16, axis = 'xy') => {
      const idx = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        if (axis === 'xy') idx.push(pushV(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz));
        else if (axis === 'xz') idx.push(pushV(cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r));
        else idx.push(pushV(cx, cy + Math.cos(a) * r, cz + Math.sin(a) * r));
      }
      for (let i = 0; i < n; i++) edges.push([idx[i], idx[(i + 1) % n]]);
      return idx;
    };

    if (kind === 'icosa') {
      const t = (1 + Math.sqrt(5)) / 2;
      const raw = [
        [-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],
        [0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],
        [t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]
      ];
      const sc = 74;
      raw.forEach(p => pushV(p[0] * sc, p[1] * sc, p[2] * sc));
      for (let i = 0; i < 12; i++) {
        for (let j = i + 1; j < 12; j++) {
          const d = Math.hypot(raw[i][0]-raw[j][0], raw[i][1]-raw[j][1], raw[i][2]-raw[j][2]);
          if (Math.abs(d - 2) < 0.05) edges.push([i, j]);
        }
      }
    } else if (kind === 'box') {
      [115, 76, 40].forEach(s => {
        const base = verts.length;
        [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]
          .forEach(p => pushV(p[0]*s, p[1]*s, p[2]*s));
        [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]
          .forEach(([a,b]) => edges.push([base+a, base+b]));
      });
    } else if (kind === 'book') {
      const s0 = pushV(0, -78, 0), s1 = pushV(0, 78, 0);
      edges.push([s0, s1]);
      [-1, 1].forEach(side => {
        [0, 14, 28].forEach(ang => {
          const dx = side * (112 - ang * 0.6);
          const dz = 32 + ang * 1.1;
          const a = pushV(dx, -74, dz);
          const b = pushV(dx, 74, dz);
          edges.push([s0, a], [s1, b], [a, b]);
        });
      });
    } else if (kind === 'monocle') {
      pushRing(0, -10, 0, 82, 24, 'xy');
      pushRing(0, -10, 0, 68, 24, 'xy');
      let prev = pushV(82, -10, 0);
      for (let i = 1; i <= 10; i++) {
        const next = pushV(88 + Math.sin(i * 0.5) * 14, -10 + i * 16, Math.cos(i * 0.4) * 8);
        edges.push([prev, next]);
        prev = next;
      }
      const c = pushV(0, -10, 4);
      edges.push([c, pushV(0, -56, 4)], [c, pushV(0, 36, 4)], [c, pushV(-46, -10, 4)], [c, pushV(46, -10, 4)]);
    } else if (kind === 'mirror') {
      const r1 = pushRing(0, -12, 0, 78, 22, 'xy');
      verts.slice(r1[0]).forEach(v => { v[1] *= 1.32; });
      const r2 = pushRing(0, -12, 6, 56, 20, 'xy');
      for (let i = r2[0]; i < verts.length; i++) verts[i][1] *= 1.28;
      const h0 = pushV(-12, 92, 0), h1 = pushV(12, 92, 0), h2 = pushV(8, 165, 0), h3 = pushV(-8, 165, 0);
      edges.push([h0, h1], [h1, h2], [h2, h3], [h3, h0]);
    } else if (kind === 'quill') {
      let prev = pushV(-42, 130, 0);
      for (let i = 1; i <= 14; i++) {
        const t = i / 14;
        const px = -42 + t * 92;
        const py = 130 - t * 255;
        const pz = Math.sin(t * Math.PI) * 16;
        const cur = pushV(px, py, pz);
        edges.push([prev, cur]);
        if (i >= 4) {
          const w = Math.sin(((t - 0.25) / 0.75) * Math.PI) * 44;
          const fl = pushV(px - w, py - w * 0.25, pz + 6);
          const fr = pushV(px + w * 0.85, py + w * 0.15, pz - 6);
          edges.push([cur, fl], [cur, fr]);
        }
        prev = cur;
      }
    } else if (kind === 'lamp') {
      const rBot = pushRing(0, 62, 0, 48, 16, 'xz');
      const rMid = pushRing(0, 12, 0, 74, 16, 'xz');
      const rTop = pushRing(0, -32, 0, 32, 16, 'xz');
      for (let i = 0; i < 16; i += 2) {
        edges.push([rBot[i], rMid[i]], [rMid[i], rTop[i]]);
      }
      const sp0 = pushV(70, 10, 0), sp1 = pushV(132, -26, 0), sp2 = pushV(118, -42, 0);
      const hd0 = pushV(-70, 10, 0), hd1 = pushV(-118, -14, 0), hd2 = pushV(-96, -42, 0), hd3 = pushV(-32, -32, 0);
      edges.push([sp0, sp1], [sp1, sp2], [hd0, hd1], [hd1, hd2], [hd2, hd3]);
    } else {
      const tip = pushV(0, -148, 0);
      const bL = pushV(-20, 22, 0), bR = pushV(20, 22, 0), bF = pushV(0, -10, 14), bB = pushV(0, -10, -14);
      const gL = pushV(-58, 28, 0), gR = pushV(58, 28, 0);
      const p0 = pushV(-11, 32, 0), p1 = pushV(11, 32, 0), p2 = pushV(10, 118, 0), p3 = pushV(-10, 118, 0), pom = pushV(0, 140, 0);
      edges.push([tip,bL],[tip,bR],[tip,bF],[tip,bB],[bL,bF],[bF,bR],[bR,bB],[bB,bL]);
      edges.push([gL,gR],[bL,p0],[bR,p1],[p0,p1],[p1,p2],[p2,p3],[p3,p0],[p2,pom],[p3,pom]);
    }
    return { verts, edges };
  }

  function initArtifact3DVitrine() {
    const app = window.LOTMApp;
    const strip = document.getElementById('artifact3dShowcase');
    const modal = document.getElementById('artifact3dModal');
    const closeBtn = document.getElementById('artifact3dClose');
    const canvas = document.getElementById('artifact3dCanvas');
    const infoEl = document.getElementById('artifact3dInfo');
    const spinBtn = document.getElementById('art3dSpinBtn');
    const wireBtn = document.getElementById('art3dWireBtn');
    if (!app || !modal || !canvas || !infoEl) return null;

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let rafId = null;
    let currentSpec = null;
    let geo = null;
    let yaw = 0.5;
    let pitch = 0.25;
    let camDist = 420;
    let autoSpin = true;
    let showVerts = true;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    if (strip) {
      strip.innerHTML = `
        <span class="art3d-strip-label">💎 镇馆 3D 立体展柜：</span>
        ${ART3D_SPECS.map(s => `
          <button class="pill-btn art3d-chip" data-a3d="${s.id}" style="border-color:${s.color}">
            <span>${escHtml(s.label)}</span>
          </button>`).join('')}`;
      strip.querySelectorAll('[data-a3d]').forEach(btn => {
        btn.addEventListener('click', () => openArtifact3D(btn.dataset.a3d));
      });
    }

    function draw(ts) {
      if (!currentSpec || !geo) return;
      const w = canvas.width = Math.max(300, canvas.clientWidth || 420);
      const h = canvas.height = Math.max(280, canvas.clientHeight || 360);
      const cx = w / 2;
      const cy = h / 2;
      if (autoSpin && !dragging) yaw += 0.012;

      const bg = ctx.createRadialGradient(cx, cy, 12, cx, cy, Math.max(w, h) * 0.65);
      bg.addColorStop(0, '#1f2536');
      bg.addColorStop(0.6, '#0f131d');
      bg.addColorStop(1, '#07090e');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = currentSpec.color;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.ellipse(cx, cy + 128, 92, 22, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      const floatY = Math.sin(ts * 0.0024) * 6;
      const projected = geo.verts.map(v => rotProject(v[0], v[1] + floatY, v[2], yaw, pitch, camDist, 420, cx, cy));

      ctx.strokeStyle = currentSpec.color;
      ctx.shadowColor = currentSpec.color;
      ctx.shadowBlur = 10;
      geo.edges.forEach(([a, b]) => {
        const pa = projected[a], pb = projected[b];
        if (!pa || !pb) return;
        const depthA = Math.max(0.28, Math.min(1, 0.85 - (pa.z + pb.z) / 520));
        ctx.globalAlpha = depthA;
        ctx.lineWidth = showVerts ? 1.8 : 2.6;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      });

      if (showVerts) {
        ctx.shadowBlur = 6;
        ctx.fillStyle = '#fff';
        projected.forEach(p => {
          if (!p) return;
          ctx.globalAlpha = 0.8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(1.4, 2.2 * p.scale), 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(draw);
    }

    function openArtifact3D(artifactId) {
      const spec = ART3D_SPECS.find(s => s.id === artifactId) || ART3D_SPECS[0];
      const data = (window.SEALED_ARTIFACTS_ARCHIVE || []).find(a => a.id === spec.id);
      currentSpec = spec;
      geo = buildGeometry(spec.kind);
      yaw = 0.55;
      pitch = 0.25;
      camDist = 420;
      autoSpin = true;
      if (spinBtn) spinBtn.textContent = '⏸ 暂停自转';

      infoEl.innerHTML = data ? `
        <div class="mini-tag" style="border-color:${spec.color};color:${spec.color}">${escHtml(data.grade)} · 3D 镇馆展品</div>
        <h3 style="color:${spec.color};font-size:1.36rem;margin:8px 0 4px;">${data.code === '神奇物品' ? escHtml(data.name) : `${escHtml(data.code)} · ${escHtml(data.name)}`}</h3>
        <div style="font-size:0.78rem;color:var(--text-dim);margin-bottom:12px;">来源：${escHtml(data.origin || '神秘学秘库')}</div>
        <div class="artifact-meta-row"><strong>非凡能力：</strong>${escHtml(data.ability)}</div>
        <div class="artifact-meta-row"><strong>负面代价：</strong>${escHtml(data.downside)}</div>
        <div class="artifact-meta-row"><strong>收容守则：</strong>${escHtml(data.containment)}</div>
        <div class="atlas-chars" style="margin-top:14px;">
          ${(data.owners || []).map(oid => {
            const c = app.CHAR_MAP[oid];
            return c ? `<button class="rel-chip" data-a3d-char="${c.id}">${escHtml(c.name.split('（')[0])}</button>` : '';
          }).join('')}
        </div>` : `<h3>${escHtml(spec.label)}</h3>`;

      infoEl.querySelectorAll('[data-a3d-char]').forEach(btn => {
        btn.addEventListener('click', () => {
          closeModal();
          app.openDrawer(btn.dataset.a3dChar);
        });
      });

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      sfx('playMirrorRipple');
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    }

    function closeModal() {
      currentSpec = null;
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }

    closeBtn?.addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    spinBtn?.addEventListener('click', () => {
      autoSpin = !autoSpin;
      spinBtn.textContent = autoSpin ? '⏸ 暂停自转' : '▶ 恢复自转';
    });
    wireBtn?.addEventListener('click', () => { showVerts = !showVerts; });

    canvas.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => {
      if (!dragging) return;
      yaw += (e.clientX - lastX) * 0.011;
      pitch = Math.max(-1.2, Math.min(1.2, pitch + (e.clientY - lastY) * 0.01));
      lastX = e.clientX;
      lastY = e.clientY;
    });
    canvas.addEventListener('pointerup', e => { dragging = false; try { canvas.releasePointerCapture(e.pointerId); } catch (_) {} });
    canvas.addEventListener('wheel', e => {
      if (!currentSpec) return;
      e.preventDefault();
      camDist = Math.max(220, Math.min(720, camDist + e.deltaY * 0.5));
    }, { passive: false });

    return { openArtifact3D };
  }

  function boot() {
    const palace = initPalaceCover();
    const vitrine = initArtifact3DVitrine();
    window.LOTMPalace = {
      openCover: palace && palace.openCover,
      closeCover: palace && palace.closeCover,
      setCameraPreset: palace && palace.setCameraPreset,
      knockTable: palace && palace.knockTable,
      getStats: palace && palace.getStats,
      openArtifact3D: vitrine && vitrine.openArtifact3D
    };
  }

  if (window.LOTMApp) boot();
  else window.addEventListener('lotm:ready', boot);
})();
