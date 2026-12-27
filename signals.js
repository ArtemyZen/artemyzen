(() => {
      const screen = document.getElementById('signalGameScreen');
      const canvas = document.getElementById('signalCanvas');
      const scoreEl = document.getElementById('signalScore');
      const signalCountEl = document.getElementById('signalCount');
      const infoEl = document.getElementById('waveInfo');
      const resetBtn = document.getElementById('signalReset');
      const messageEl = document.getElementById('signalMessage');
      const signalLogEl = document.getElementById('signalLog');
      const signalQualityScaleEl = document.getElementById('signalQualityScale');
      const signalQualityNeedleEl = document.getElementById('signalQualityNeedle');
      if (!screen || !canvas) return;

      const ctx = canvas.getContext('2d');

      // Prices are tuned as a small 30–40 minute idle/clicker arc.
      // Each next level grows geometrically; late automation and chains become the main income source.
      const upgradeConfig = {
        range: { label: 'Range', max: 3, base: 14, growth: 3.2 },
        spread: { label: 'Spread', max: 7, base: 15, growth: 2.18 },
        chain: { label: 'Echo Chain', max: 3, base: 85, growth: 3.2 },
        echo: { label: 'Signal Echo', max: 5, base: 32, growth: 2.6 },
        auto: { label: 'Auto Wave', max: 5, base: 50, growth: 2.55 }
      };

      const autoIntervals = [5, 3, 2, 1, 0.5];
      const upgradeOrder = ['range', 'spread', 'echo', 'chain', 'auto'];
      const brightWaveColors = ['#45dfff', '#ff3d5a', '#ffe45c', '#7dff6a', '#c735ff', '#ff8a3d', '#4d6eff', '#ff4fd8'];
      const signalFragments = [
        'Day 01. We crossed the white seam at 03:17, and every star behind us went out at once.',
        'The navigation room still shows our old course, but the windows show a black ocean moving upward.',
        'Something huge passed under the hull without touching us, and all metal surfaces rang like wet glass.',
        'Crewman Vale opened the airlock report and found it already signed by everyone who will die tomorrow.',
        'The engines are running in reverse, but the ship keeps moving forward into a place with no distance.',
        'We found frost inside the medical bay, shaped like handprints on the ceiling.',
        'The captain ordered silence after the intercom began speaking in the voices of sleeping crew members.',
        'Our clocks disagree by hours now, and one of them is counting down to a date that has never existed.',
        'A corridor appeared between decks three and four; it is longer than the entire ship and smells of rain.',
        'Engineer Sorin walked into that corridor with a flare, and his shadow came back alone.',
        'The food printers produced black sand this morning, warm enough to steam in the trays.',
        'We heard knocking from outside the observation dome, although there is nothing there for sound to travel through.',
        'The anomaly is not following us; I think we are becoming part of its interior.',
        'The children in the sleep pods are dreaming the same room, and something in that room is learning their names.',
        'Captain Ilyra has locked herself on the bridge and keeps apologizing to someone called the First Witness.',
        'The hull cameras now show our ship from above, below, and from inside our own bones.',
        'We tried to turn back, but the return vector pointed directly into the crew quarters.',
        'Vale is alive again, standing behind the glass in engineering, tapping the death report against the window.',
        'The black ocean has reached deck two; it does not flood rooms, it replaces them with memories we never had.',
        'I am sending this because the ship is still transmitting after every antenna melted into ash.',
        'There are only five of us left, and the corridor is singing our voices before we speak.',
        'If anyone receives this, do not follow our beacon; it is no longer calling for rescue.',
        'Final transmission. We see Earth ahead, but it is dark, upside down, and waiting with our lights already on.'
      ];

      let width = 0;
      let height = 0;
      let dpr = 1;
      let score = 0;
      let upgrades = { range: 0, spread: 0, chain: 0, echo: 0, auto: 0 };
      let signals = [];
      let waves = [];
      let particles = [];
      let lastTime = performance.now();
      let spawnTimer = 0;
      let autoTimer = 0;
      let audioCtx = null;
      let signalFragmentIndex = 0;
      let typingTimer = null;
      let hideMessageTimer = null;
      let foundSignalLog = [];
      let activeFragment = '';

      function resizeGame() {
        const rect = screen.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.max(320, rect.width);
        height = Math.max(260, rect.height);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function rand(min, max) {
        return Math.random() * (max - min) + min;
      }

      function ensureAudio() {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
      }

      function playTone(type) {
        if (!audioCtx) return;
        const now = audioCtx.currentTime;
        const master = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();
        master.connect(filter);
        filter.connect(audioCtx.destination);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1600, now);

        if (type === 'wave') {
          const osc = audioCtx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(180, now);
          osc.frequency.exponentialRampToValueAtTime(520, now + 0.14);
          master.gain.setValueAtTime(0.0001, now);
          master.gain.exponentialRampToValueAtTime(0.06, now + 0.012);
          master.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
          osc.connect(master);
          osc.start(now);
          osc.stop(now + 0.22);
          return;
        }

        if (type === 'hit') {
          const osc = audioCtx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(720, now);
          osc.frequency.exponentialRampToValueAtTime(1280, now + 0.06);
          master.gain.setValueAtTime(0.0001, now);
          master.gain.exponentialRampToValueAtTime(0.052, now + 0.008);
          master.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
          osc.connect(master);
          osc.start(now);
          osc.stop(now + 0.16);
          return;
        }

        if (type === 'type') {
          const osc = audioCtx.createOscillator();
          osc.type = 'square';
          osc.frequency.setValueAtTime(rand(620, 980), now);
          filter.frequency.setValueAtTime(1100, now);
          master.gain.setValueAtTime(0.0001, now);
          master.gain.exponentialRampToValueAtTime(0.012, now + 0.004);
          master.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
          osc.connect(master);
          osc.start(now);
          osc.stop(now + 0.04);
          return;
        }

        if (type === 'upgrade') {
          [0, 0.07, 0.14].forEach((offset, index) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime([440, 660, 990][index], now + offset);
            gain.gain.setValueAtTime(0.0001, now + offset);
            gain.gain.exponentialRampToValueAtTime(0.048, now + offset + 0.012);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.18);
            osc.connect(gain);
            gain.connect(filter);
            osc.start(now + offset);
            osc.stop(now + offset + 0.2);
          });
        }
      }

      function upgradeCost(name) {
        const config = upgradeConfig[name];
        const level = upgrades[name];
        if (level >= config.max) return null;
        return Math.round(config.base * Math.pow(config.growth, level));
      }

      function allUpgradesMaxed() {
        return upgradeOrder.every((name) => upgrades[name] >= upgradeConfig[name].max);
      }

      function randomBrightColor() {
        return brightWaveColors[Math.floor(Math.random() * brightWaveColors.length)];
      }

      function buyUpgrade(name) {
        ensureAudio();
        if (name === 'chain' && upgrades.echo <= 0) return;
        const cost = upgradeCost(name);
        if (cost === null || score < cost) return;
        score -= cost;
        upgrades[name] += 1;
        playTone('upgrade');
        showSignalFragment();
        updateUI();
      }

      function showSignalFragment() {
        if (!messageEl) return;
        const sourceFragment = signalFragments[signalFragmentIndex] || 'Further transmission data is damaged and repeats itself.';
        activeFragment = sourceFragment;
        const fragment = window.siteI18n?.t(sourceFragment) || sourceFragment;
        signalFragmentIndex += 1;
        const prefix = window.siteI18n?.t('Transmission received: ') || 'Transmission received: ';
        addSignalLogEntry(sourceFragment);
        let index = 0;
        clearTimeout(typingTimer);
        clearTimeout(hideMessageTimer);
        messageEl.textContent = prefix;
        messageEl.classList.add('active');

        const typeNext = () => {
          if (index < fragment.length) {
            const char = fragment[index];
            messageEl.textContent += char;
            if (char.trim()) playTone('type');
            index += 1;
            typingTimer = setTimeout(typeNext, 34);
          } else {
            hideMessageTimer = setTimeout(() => {
              messageEl.classList.remove('active');
            }, 5000);
          }
        };

        typingTimer = setTimeout(typeNext, 220);
      }

      function addSignalLogEntry(fragment) {
        if (!signalLogEl) return;
        foundSignalLog.push(fragment);
        renderSignalLog();
      }

      function renderSignalLog() {
        if (!signalLogEl) return;
        signalLogEl.innerHTML = '';

        foundSignalLog.forEach((item, index) => {
          const entry = document.createElement('div');
          entry.className = 'signal-log-entry';

          const label = document.createElement('span');
          label.textContent = `Message ${String(index + 1).padStart(2, '0')}: `;

          entry.appendChild(label);
          entry.appendChild(document.createTextNode(window.siteI18n?.t(item) || item));
          signalLogEl.appendChild(entry);
        });

        signalLogEl.parentElement.scrollTop = signalLogEl.parentElement.scrollHeight;
      }

      function resetSignalLog() {
        foundSignalLog = [];
        activeFragment = '';
        if (!signalLogEl) return;
        signalLogEl.innerHTML = '<div class="signal-log-empty">No transmissions received yet.</div>';
      }

      function totalUpgradeLevels() {
        return upgradeOrder.reduce((sum, name) => sum + upgrades[name], 0);
      }

      window.addEventListener('site-language-change', () => {
        updateUI();
        if (foundSignalLog.length) renderSignalLog();
        if (activeFragment && messageEl.classList.contains('active')) {
          clearTimeout(typingTimer);
          clearTimeout(hideMessageTimer);
          const translate = window.siteI18n?.t || (text => text);
          messageEl.textContent = translate('Transmission received: ') + translate(activeFragment);
          hideMessageTimer = setTimeout(() => messageEl.classList.remove('active'), 5000);
        }
      });

      function upgradeProgressRatio() {
        const total = totalUpgradeLevels();
        const maxTotal = upgradeOrder.reduce((sum, name) => sum + upgradeConfig[name].max, 0);
        return maxTotal ? total / maxTotal : 0;
      }

      function currentSpawnInterval() {
        const ratio = upgradeProgressRatio();
        return Math.max(0.12, 0.55 - ratio * 0.43);
      }

      function currentSpawnBatch() {
        const total = totalUpgradeLevels();
        return Math.min(12, 1 + Math.floor(total / 4));
      }

      function maxSignals() {
        const ratio = upgradeProgressRatio();
        return Math.min(300, Math.round(50 + 250 * Math.pow(ratio, 1.15)));
      }

      function initQualityScale() {
        if (!signalQualityScaleEl || signalQualityScaleEl.children.length) return;
        const tickCount = 21;
        for (let i = 0; i < tickCount; i += 1) {
          const tick = document.createElement('span');
          tick.className = 'quality-tick' + (i % 5 === 0 ? ' major' : '');
          tick.style.left = `${(i / (tickCount - 1)) * 100}%`;
          signalQualityScaleEl.appendChild(tick);
        }
      }

      function updateQualityMeter() {
        initQualityScale();
        if (!signalQualityNeedleEl) return;
        const currentMax = maxSignals();
        const percent = Math.max(0, Math.min(100, (currentMax / 300) * 100));
        signalQualityNeedleEl.style.left = `${percent}%`;
      }

      function updateUI() {
        updateQualityMeter();
        scoreEl.textContent = score;
        signalCountEl.textContent = signals.length;

        const autoText = upgrades.auto > 0 ? `Auto wave every ${autoIntervals[upgrades.auto - 1]}s.` : 'Auto wave is locked until you buy it.';
        infoEl.textContent = autoText;

        document.querySelectorAll('.upgrade-row').forEach((row) => {
          const name = row.getAttribute('data-upgrade');
          const config = upgradeConfig[name];
          const level = upgrades[name];
          const cost = upgradeCost(name);
          const costEl = row.querySelector('.upgrade-cost');
          const progress = row.querySelector('.upgrade-progress');
          if (progress) {
            progress.innerHTML = '';
            progress.setAttribute('aria-label', `${config.label} level ${level} of ${config.max}`);
            for (let i = 0; i < config.max; i += 1) {
              const pip = document.createElement('span');
              pip.className = 'upgrade-pip' + (i < level ? ' filled' : '');
              progress.appendChild(pip);
            }
          }
          if (name === 'chain' && upgrades.echo <= 0) {
            if (costEl) costEl.textContent = 'Locked';
            row.disabled = true;
            row.classList.remove('active', 'max', 'auto-new', 'auto-locked');
          } else if (cost === null) {
            if (costEl) costEl.textContent = 'MAX';
            row.disabled = true;
            row.classList.add('max');
            row.classList.remove('active', 'auto-new', 'auto-locked');
          } else {
            if (costEl) costEl.textContent = `Cost ${cost}`;
            row.disabled = false;
            row.classList.toggle('active', score >= cost);
            row.classList.remove('max');
            row.classList.toggle('auto-new', name === 'auto' && level === 0 && score >= cost);
            row.classList.toggle('auto-locked', name === 'auto' && level === 0 && score < cost);
          }
        });
      }

      function addSignal(count = 1) {
        const limit = maxSignals();
        for (let i = 0; i < count && signals.length < limit; i += 1) {
          signals.push({
            x: rand(24, width - 24),
            y: rand(24, height - 24),
            r: rand(3.2, 5.6),
            pulse: rand(0, Math.PI * 2),
            caught: false
          });
        }
        updateUI();
      }

      function getDirections(forcedAngle = null, useSpread = true) {
        const base = forcedAngle !== null ? forcedAngle : -Math.PI / 2;

        // Base click shoots only upward. Spread applies only to manual and auto waves, not signal echo.
        // Manual final pattern: north, south, east, west, northeast, northwest, southeast, southwest.
        if (!useSpread || upgrades.spread === 0) return [base];

        const directions = [base, base + Math.PI];
        if (upgrades.spread >= 2) directions.push(base + Math.PI / 2);
        if (upgrades.spread >= 3) directions.push(base - Math.PI / 2);
        if (upgrades.spread >= 4) directions.push(base + Math.PI / 4);
        if (upgrades.spread >= 5) directions.push(base - Math.PI / 4);
        if (upgrades.spread >= 6) directions.push(base + Math.PI * 0.75);
        if (upgrades.spread >= 7) directions.push(base - Math.PI * 0.75);
        return directions;
      }

      function nearestSignalAngle(x, y) {
        let nearest = null;
        let best = Infinity;
        for (const signal of signals) {
          const dist = Math.hypot(signal.x - x, signal.y - y);
          if (dist < best) {
            best = dist;
            nearest = signal;
          }
        }
        return nearest ? Math.atan2(nearest.y - y, nearest.x - x) : -Math.PI / 2;
      }

      function spawnWave(x, y, chainDepth = 0, forcedAngle = null, silent = false, useSpread = true, waveType = 'manual', sourceColor = null) {
        const dirs = getDirections(forcedAngle, useSpread);
        const range = [150, 245, 350, 470][upgrades.range];
        const speed = [285, 345, 405, 470][upgrades.range];
        const waveWidth = 10;
        const baseSourceColor = sourceColor || (waveType === 'auto' ? '#7dff6a' : '#45dfff');

        if (!silent && chainDepth === 0) playTone('wave');

        dirs.forEach((angle) => {
          waves.push({
            x,
            y,
            angle,
            dist: 0,
            range,
            speed,
            width: waveWidth,
            chainDepth,
            life: 1,
            waveType,
            sourceColor: baseSourceColor,
            color: allUpgradesMaxed() ? randomBrightColor() : waveType === 'manual' ? null : baseSourceColor
          });
        });
      }

      function burst(x, y) {
        for (let i = 0; i < 10; i += 1) {
          particles.push({
            x,
            y,
            vx: Math.cos(rand(0, Math.PI * 2)) * rand(24, 86),
            vy: Math.sin(rand(0, Math.PI * 2)) * rand(24, 86),
            life: rand(0.35, 0.75),
            maxLife: 0.75
          });
        }
      }

      function captureSignal(signal, chainDepth, sourceType = 'manual', sourceColor = '#45dfff') {
        if (signal.caught) return;
        signal.caught = true;
        score += 1;
        playTone('hit');
        burst(signal.x, signal.y);

        const maxChainDepth = upgrades.chain + 1;
        const echoCount = upgrades.echo;
        if (echoCount > 0 && chainDepth < maxChainDepth) {
          const base = rand(0, Math.PI * 2);
          for (let i = 0; i < echoCount; i += 1) {
            const angle = base + (Math.PI * 2 * i) / echoCount;
            spawnWave(signal.x, signal.y, chainDepth + 1, angle, true, false, 'echo', sourceColor);
          }
        }

        signals = signals.filter((s) => !s.caught);
        updateUI();
      }

      function update(dt) {
        const hitPriority = { manual: 3, auto: 2, echo: 1 };
        const pendingHits = new Map();

        for (const wave of waves) {
          wave.dist += wave.speed * dt;
          wave.life = 1 - wave.dist / wave.range;

          const headX = wave.x + Math.cos(wave.angle) * wave.dist;
          const headY = wave.y + Math.sin(wave.angle) * wave.dist;
          const tailDist = Math.max(0, wave.dist - 76);
          const tailX = wave.x + Math.cos(wave.angle) * tailDist;
          const tailY = wave.y + Math.sin(wave.angle) * tailDist;

          for (const signal of signals) {
            if (signal.caught) continue;
            const lineDist = distanceToSegment(signal.x, signal.y, tailX, tailY, headX, headY);
            if (lineDist < wave.width + signal.r) {
              const current = pendingHits.get(signal);
              const nextPriority = hitPriority[wave.waveType] || 0;
              const currentPriority = current ? hitPriority[current.wave.waveType] || 0 : -1;
              if (!current || nextPriority > currentPriority) pendingHits.set(signal, { wave });
            }
          }
        }

        pendingHits.forEach(({ wave }, signal) => {
          captureSignal(signal, wave.chainDepth, wave.waveType, wave.sourceColor || '#45dfff');
        });

        waves = waves.filter((wave) => wave.dist < wave.range);

        for (const particle of particles) {
          particle.x += particle.vx * dt;
          particle.y += particle.vy * dt;
          particle.life -= dt;
        }
        particles = particles.filter((p) => p.life > 0);

        spawnTimer += dt;
        if (spawnTimer >= currentSpawnInterval() && signals.length < maxSignals()) {
          spawnTimer = 0;
          addSignal(currentSpawnBatch());
        }

        if (upgrades.auto > 0) {
          autoTimer += dt;
          const interval = autoIntervals[upgrades.auto - 1];
          if (autoTimer >= interval) {
            autoTimer = 0;
            const autoX = rand(26, width - 26);
            const autoY = rand(26, height - 26);
            spawnWave(autoX, autoY, 0, nearestSignalAngle(autoX, autoY), false, true, 'auto', '#7dff6a');
          }
        }

        signalCountEl.textContent = signals.length;
      }

      function distanceToSegment(px, py, x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const lenSq = dx * dx + dy * dy || 1;
        let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
        t = Math.max(0, Math.min(1, t));
        const x = x1 + t * dx;
        const y = y1 + t * dy;
        return Math.hypot(px - x, y - py);
      }

      function hexToRgba(hex, alpha) {
        const raw = hex.replace('#', '');
        const r = parseInt(raw.slice(0, 2), 16);
        const g = parseInt(raw.slice(2, 4), 16);
        const b = parseInt(raw.slice(4, 6), 16);
        return `rgba(${r},${g},${b},${alpha})`;
      }

      function draw() {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = 'rgba(8, 18, 16, 0.94)';
        ctx.fillRect(0, 0, width, height);

        ctx.save();
        ctx.globalAlpha = 0.12;
        ctx.strokeStyle = '#86ffd7';
        ctx.lineWidth = 1;
        for (let x = 0; x < width; x += 32) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += 32) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
        ctx.restore();

        for (const signal of signals) {
          signal.pulse += 0.035;
          const pulse = Math.sin(signal.pulse) * 1.8;
          ctx.beginPath();
          ctx.fillStyle = '#d8ffec';
          ctx.shadowColor = '#86ffd7';
          ctx.shadowBlur = 12;
          ctx.arc(signal.x, signal.y, signal.r + pulse * 0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          ctx.beginPath();
          ctx.strokeStyle = 'rgba(134,255,215,0.16)';
          ctx.lineWidth = 1;
          ctx.arc(signal.x, signal.y, signal.r * 3 + Math.max(0, pulse), 0, Math.PI * 2);
          ctx.stroke();
        }

        for (const wave of waves) {
          const headX = wave.x + Math.cos(wave.angle) * wave.dist;
          const headY = wave.y + Math.sin(wave.angle) * wave.dist;
          const tailDist = Math.max(0, wave.dist - 76);
          const tailX = wave.x + Math.cos(wave.angle) * tailDist;
          const tailY = wave.y + Math.sin(wave.angle) * tailDist;

          const alpha = Math.max(0, wave.life);
          const waveColor = wave.color || '#45dfff';
          ctx.beginPath();
          ctx.strokeStyle = wave.color ? hexToRgba(waveColor, 0.18 + alpha * 0.66) : `rgba(69,223,255,${0.18 + alpha * 0.58})`;
          ctx.lineWidth = wave.width;
          ctx.lineCap = 'round';
          ctx.shadowColor = waveColor;
          ctx.shadowBlur = wave.color ? 22 : 16;
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(headX, headY);
          ctx.stroke();
          ctx.shadowBlur = 0;

          ctx.beginPath();
          ctx.strokeStyle = wave.color ? hexToRgba(waveColor, 0.16 + alpha * 0.34) : `rgba(255,61,90,${0.12 + alpha * 0.28})`;
          ctx.lineWidth = 2;
          ctx.arc(headX, headY, wave.width * 1.35, 0, Math.PI * 2);
          ctx.stroke();
        }

        for (const particle of particles) {
          const alpha = Math.max(0, particle.life / particle.maxLife);
          ctx.beginPath();
          ctx.fillStyle = `rgba(255,228,92,${alpha})`;
          ctx.shadowColor = '#ffe45c';
          ctx.shadowBlur = 10;
          ctx.arc(particle.x, particle.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      function loop(now) {
        const dt = Math.min(0.033, (now - lastTime) / 1000);
        lastTime = now;
        const bounds = screen.getBoundingClientRect();
        if (document.hidden || !screen.offsetWidth || bounds.bottom < 0 || bounds.top > window.innerHeight) {
          requestAnimationFrame(loop);
          return;
        }
        update(dt);
        draw();
        requestAnimationFrame(loop);
      }

      function tap(event) {
        event.preventDefault();
        ensureAudio();
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        spawnWave(x, y, 0);
      }

      function resetGame() {
        ensureAudio();
        score = 0;
        upgrades = { range: 0, spread: 0, chain: 0, echo: 0, auto: 0 };
        waves = [];
        particles = [];
        signals = [];
        spawnTimer = 0;
        autoTimer = 0;
        signalFragmentIndex = 0;
        resetSignalLog();
        clearTimeout(typingTimer);
        clearTimeout(hideMessageTimer);
        if (messageEl) {
          messageEl.textContent = '';
          messageEl.classList.remove('active');
        }
        addSignal(50);
        updateUI();
      }

      window.addEventListener('resize', resizeGame);
      screen.addEventListener('pointerdown', tap);
      resetBtn.addEventListener('click', resetGame);
      upgradeOrder.forEach((name) => {
        const button = document.querySelector(`[data-upgrade="${name}"]`);
        if (button) button.addEventListener('click', () => buyUpgrade(name));
      });
      resizeGame();
      signals = [];
      addSignal(50);
      updateUI();
      requestAnimationFrame(loop);
    })();
