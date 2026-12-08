// =========================================================================
// 02-audio.js — Hệ thống Âm Thanh Tác Chiến Đa Lớp (SoundEngine v2: nén động, vang trường bắn, súng/pháo/nổ)
// =========================================================================
'use strict';

// --- NEXT-GEN MULTI-LAYER TACTICAL COMBAT ACOUSTICS ENGINE (Web Audio API) ---
// Features: Master Dynamics Compressor, Outdoor Valley Tail Reverb (Convolver), Soft-Clip Saturation,
// Cached Zero-GC Noise Buffers (White/Pink/Crackle), & Per-Shot Randomized Ballistic Signatures!
class SoundEngine {
    constructor() {
        this.enabled = true;
        this.ctx = null;
        this.master = null;
        this.reverbSend = null;
        this.satCurve = null;
        this.whiteBuf = null;
        this.pinkBuf = null;
        this.crackleBuf = null;
    }
    init() {
        if (!this.ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            this.ctx = new AC();
            const sr = this.ctx.sampleRate;

            // 1) Master Dynamics Compressor -> prevents clipping during Grad salvos & keeps shots punchy
            const comp = this.ctx.createDynamicsCompressor();
            comp.threshold.value = -13;
            comp.knee.value = 18;
            comp.ratio.value = 6.5;
            comp.attack.value = 0.003;
            comp.release.value = 0.18;

            this.master = this.ctx.createGain();
            this.master.gain.value = 0.92;
            this.master.connect(comp);
            comp.connect(this.ctx.destination);

            // 2) Outdoor Firing-Range / Valley Tail Reverb (1.35s procedural stereo IR)
            try {
                const irLen = Math.floor(sr * 1.35);
                const irBuf = this.ctx.createBuffer(2, irLen, sr);
                for (let ch = 0; ch < 2; ch++) {
                    const d = irBuf.getChannelData(ch);
                    let lp = 0;
                    for (let i = 0; i < irLen; i++) {
                        const t = i / irLen;
                        const early = (i === Math.floor(sr * 0.032) || i === Math.floor(sr * 0.071) || i === Math.floor(sr * 0.125)) ? 0.45 : 0;
                        const raw = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.75);
                        lp = lp * 0.72 + raw * 0.28;
                        d[i] = lp * 0.48 + early * (ch === 0 ? 1 : 0.85);
                    }
                }
                const conv = this.ctx.createConvolver();
                conv.buffer = irBuf;
                const revFilter = this.ctx.createBiquadFilter();
                revFilter.type = 'lowpass';
                revFilter.frequency.value = 1650;
                this.reverbSend = this.ctx.createGain();
                this.reverbSend.gain.value = 0.44;
                this.reverbSend.connect(conv);
                conv.connect(revFilter);
                revFilter.connect(this.master);
            } catch (e) {
                this.reverbSend = null;
            }

            // 3) Soft-clip ballistic saturation curve for authentic gunpowder bark
            const nCurve = 512;
            this.satCurve = new Float32Array(nCurve);
            for (let i = 0; i < nCurve; i++) {
                const x = (i * 2) / nCurve - 1;
                this.satCurve[i] = Math.tanh(x * 2.6);
            }

            // 4) Pre-generate reusable 2.0s noise buffers (zero GC allocation per shot!)
            const bufLen = Math.floor(sr * 2.0);
            this.whiteBuf = this.ctx.createBuffer(1, bufLen, sr);
            this.pinkBuf = this.ctx.createBuffer(1, bufLen, sr);
            this.crackleBuf = this.ctx.createBuffer(1, bufLen, sr);
            const wd = this.whiteBuf.getChannelData(0);
            const pd = this.pinkBuf.getChannelData(0);
            const cd = this.crackleBuf.getChannelData(0);
            let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
            for (let i = 0; i < bufLen; i++) {
                const w = Math.random() * 2 - 1;
                wd[i] = w;
                b0 = 0.99886 * b0 + w * 0.0555179;
                b1 = 0.99332 * b1 + w * 0.0750759;
                b2 = 0.96900 * b2 + w * 0.1538520;
                b3 = 0.86650 * b3 + w * 0.3104856;
                b4 = 0.55000 * b4 + w * 0.5329522;
                b5 = -0.7616 * b5 - w * 0.0168980;
                pd[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.14));
                b6 = w * 0.115926;
                // Sparse gritty shrapnel/debris crackle pops
                cd[i] = (Math.random() < 0.045) ? (Math.random() * 2 - 1) : (w * 0.16);
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    }
    _jitter(spread = 0.08) { return 1 + (Math.random() * 2 - 1) * spread; }
    _makeShaper() {
        const ws = this.ctx.createWaveShaper();
        ws.curve = this.satCurve;
        return ws;
    }
    _playBuf(buf, startTime, dur, { filterType = 'lowpass', freq1 = 1200, freq2 = null, q = 1.0, vol = 0.2, attack = 0.002, sat = false, rev = 0 } = {}) {
        if (!this.ctx || !buf) return;
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const maxOff = Math.max(0, buf.duration - dur - 0.05);
        const off = Math.random() * maxOff;

        const flt = this.ctx.createBiquadFilter();
        flt.type = filterType;
        flt.Q.value = q;
        flt.frequency.setValueAtTime(Math.max(25, freq1), startTime);
        if (freq2 != null) {
            flt.frequency.exponentialRampToValueAtTime(Math.max(25, freq2), startTime + dur);
        }

        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, startTime);
        g.gain.linearRampToValueAtTime(vol, startTime + attack);
        g.gain.exponentialRampToValueAtTime(0.0008, startTime + dur);

        let tail = flt;
        src.connect(flt);
        if (sat && this.satCurve) {
            const ws = this._makeShaper();
            tail.connect(ws);
            tail = ws;
        }
        tail.connect(g);
        g.connect(this.master || this.ctx.destination);
        if (rev > 0 && this.reverbSend) {
            const rg = this.ctx.createGain();
            rg.gain.value = rev;
            g.connect(rg);
            rg.connect(this.reverbSend);
        }
        src.start(startTime, off, dur + 0.02);
    }
    _playPitchBody(startTime, f1, f2, dur, type = 'sine', vol = 0.18, { sat = false, rev = 0, attack = 0.002 } = {}) {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(18, f1), startTime);
        osc.frequency.exponentialRampToValueAtTime(Math.max(16, f2), startTime + dur);
        g.gain.setValueAtTime(0.0001, startTime);
        g.gain.linearRampToValueAtTime(vol, startTime + attack);
        g.gain.exponentialRampToValueAtTime(0.0008, startTime + dur);
        if (sat && this.satCurve) {
            const ws = this._makeShaper();
            osc.connect(ws); ws.connect(g);
        } else {
            osc.connect(g);
        }
        g.connect(this.master || this.ctx.destination);
        if (rev > 0 && this.reverbSend) {
            const rg = this.ctx.createGain();
            rg.gain.value = rev;
            g.connect(rg);
            rg.connect(this.reverbSend);
        }
        osc.start(startTime);
        osc.stop(startTime + dur + 0.02);
    }
    playTone(f1, f2, dur, type = 'sine', vol = 0.1) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        this._playPitchBody(this.ctx.currentTime, f1, f2, dur, type, vol);
    }
    playNoise(dur, freq = 1000, vol = 0.14) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        this._playBuf(this.whiteBuf, this.ctx.currentTime, dur, { filterType: 'lowpass', freq1: freq, vol });
    }

    // === TACTICAL UI & FOLEY ===
    click() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playPitchBody(t, 1180, 680, 0.028, 'triangle', 0.055);
        this._playBuf(this.whiteBuf, t, 0.016, { filterType: 'bandpass', freq1: 3200, q: 2.2, vol: 0.04 });
    }
    buy() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playPitchBody(t, 660, 990, 0.08, 'triangle', 0.09);
        this._playPitchBody(t + 0.075, 990, 1340, 0.11, 'triangle', 0.085);
    }
    waypoint() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playPitchBody(t, 760, 1080, 0.042, 'sine', 0.045);
    }

    // === REALISTIC BALLISTIC WEAPONS ===
    // 1) Suppressed rifle / SMG / tactical pistol: tight pneumatic baffle thump + metallic bolt click
    silencedShot() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const j = this._jitter(0.08);
        this._playBuf(this.pinkBuf, t, 0.055, { filterType: 'bandpass', freq1: 1650 * j, freq2: 520, q: 1.4, vol: 0.16, attack: 0.001, rev: 0.12 });
        this._playPitchBody(t, 195 * j, 58, 0.052, 'triangle', 0.13);
        this._playBuf(this.whiteBuf, t + 0.012, 0.022, { filterType: 'highpass', freq1: 3600 * j, vol: 0.065 });
    }
    // 2) Unsuppressed Assault Rifle / RPK (AK-47, AK-74, M4A1, SCAR-H): supersonic crack + gas thump + bolt clack + range echo
    rifleShot() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const j = this._jitter(0.09);
        // Sharp supersonic muzzle crack
        this._playBuf(this.whiteBuf, t, 0.036, { filterType: 'highpass', freq1: 1700 * j, vol: 0.24, attack: 0.001, sat: true, rev: 0.28 });
        // Mid-range powder bark
        this._playBuf(this.pinkBuf, t, 0.13, { filterType: 'bandpass', freq1: 1250 * j, freq2: 340, q: 0.85, vol: 0.26, attack: 0.002, sat: true, rev: 0.34 });
        // Chest-punch chamber thump
        this._playPitchBody(t, 185 * j, 46, 0.085, 'triangle', 0.22, { sat: true });
        // Metallic bolt carrier clack
        this._playBuf(this.whiteBuf, t + 0.018, 0.025, { filterType: 'bandpass', freq1: 3100 * j, q: 3.0, vol: 0.07 });
    }
    // 3) Hostile Enemy Rifle / PKM: harsher deeper bark so player distinguishes enemy gunfire immediately
    enemyShot() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const j = this._jitter(0.1);
        this._playBuf(this.whiteBuf, t, 0.042, { filterType: 'bandpass', freq1: 1380 * j, freq2: 460, q: 1.0, vol: 0.22, attack: 0.001, sat: true, rev: 0.28 });
        this._playBuf(this.pinkBuf, t, 0.14, { filterType: 'lowpass', freq1: 1100 * j, freq2: 260, vol: 0.23, sat: true, rev: 0.3 });
        this._playPitchBody(t, 150 * j, 40, 0.095, 'sawtooth', 0.13, { sat: true });
    }
    // 4) Heavy Machine Gun (12.7mm NSV / Kord / DShK / 30mm autocannon): booming bass hammer + heavy receiver slam
    heavyMgShot() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const j = this._jitter(0.07);
        this._playPitchBody(t, 132 * j, 34, 0.13, 'triangle', 0.32, { sat: true, rev: 0.38 });
        this._playBuf(this.whiteBuf, t, 0.055, { filterType: 'highpass', freq1: 1200 * j, vol: 0.26, sat: true, rev: 0.36 });
        this._playBuf(this.pinkBuf, t, 0.18, { filterType: 'lowpass', freq1: 980 * j, freq2: 220, vol: 0.3, sat: true, rev: 0.42 });
    }
    // 5) High-Caliber Sniper Rifle (SVD / M24 / Barrett): razor supersonic whip-crack + heavy boom + canyon echo
    sniperShot() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const j = this._jitter(0.06);
        this._playBuf(this.whiteBuf, t, 0.052, { filterType: 'highpass', freq1: 2100 * j, vol: 0.32, attack: 0.001, sat: true, rev: 0.52 });
        this._playBuf(this.pinkBuf, t, 0.24, { filterType: 'bandpass', freq1: 1150 * j, freq2: 220, q: 0.7, vol: 0.30, sat: true, rev: 0.62 });
        this._playPitchBody(t, 165 * j, 34, 0.16, 'triangle', 0.28, { sat: true, rev: 0.48 });
    }
    // 6) Anti-Tank Rocket / B41 / RPG-7 / LAW / Tandem ATGM: ignition pop + signature backblast WHOOSH + rocket motor hiss!
    antiTankFire() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const j = this._jitter(0.07);
        // Booster ignition thump
        this._playPitchBody(t, 210 * j, 48, 0.11, 'triangle', 0.30, { sat: true, rev: 0.35 });
        this._playBuf(this.whiteBuf, t, 0.05, { filterType: 'highpass', freq1: 1500 * j, vol: 0.22, sat: true });
        // Signature tube backblast WHOOSH (sweeping pressurized flame)
        this._playBuf(this.pinkBuf, t + 0.01, 0.44, { filterType: 'bandpass', freq1: 420 * j, freq2: 1850 * j, q: 1.1, vol: 0.36, attack: 0.035, sat: true, rev: 0.42 });
        // Streaking rocket motor tail hiss
        this._playBuf(this.whiteBuf, t + 0.08, 0.56, { filterType: 'bandpass', freq1: 2400 * j, freq2: 720, q: 1.4, vol: 0.18, attack: 0.06, rev: 0.30 });
    }
    // 7) 155mm Howitzer & 125mm T-90S Tank Cannon Firing: massive chest-rattling breech boom + valley thunder
    artilleryFire() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const j = this._jitter(0.06);
        // Massive sub-bass pressure wave
        this._playPitchBody(t, 102 * j, 22, 0.38, 'sine', 0.48, { sat: true, rev: 0.65 });
        this._playPitchBody(t, 165 * j, 36, 0.22, 'triangle', 0.34, { sat: true });
        // Sharp muzzle-brake blast crack
        this._playBuf(this.whiteBuf, t, 0.085, { filterType: 'highpass', freq1: 1150 * j, vol: 0.32, attack: 0.001, sat: true, rev: 0.68 });
        // Deep roaring gunpowder tail across the shooting range
        this._playBuf(this.pinkBuf, t + 0.015, 0.72, { filterType: 'lowpass', freq1: 1100 * j, freq2: 140, vol: 0.38, attack: 0.008, sat: true, rev: 0.75 });
    }
    // 8) MLRS / BM-21 Grad / TOS-1A / HIMARS Rocket Rail Launch: roaring jet-flame ignition + tearing crackle
    mlrsLaunch() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const j = this._jitter(0.08);
        this._playPitchBody(t, 145 * j, 42, 0.18, 'triangle', 0.24, { sat: true });
        this._playBuf(this.pinkBuf, t, 0.58, { filterType: 'bandpass', freq1: 320 * j, freq2: 1650 * j, q: 0.9, vol: 0.38, attack: 0.04, sat: true, rev: 0.48 });
        this._playBuf(this.crackleBuf, t + 0.03, 0.48, { filterType: 'bandpass', freq1: 2200 * j, freq2: 680, q: 1.2, vol: 0.24, attack: 0.04, sat: true, rev: 0.36 });
    }
    // 9) Layered Realistic Combat Explosions (3 organic variations + sub-bass + fireball + falling shrapnel/dirt crackle)
    explosion(scale = 1.0) {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const s = Math.max(0.45, Math.min(1.45, scale || 1.0));
        const j = this._jitter(0.11);
        // Layer 1: Sub-bass shockwave thump
        this._playPitchBody(t, 82 * j, 18, 0.52 * s, 'sine', 0.44 * s, { sat: true, rev: 0.55 });
        this._playPitchBody(t, 140 * j, 28, 0.28 * s, 'triangle', 0.30 * s, { sat: true });
        // Layer 2: Instantaneous high-energy detonation crack
        this._playBuf(this.whiteBuf, t, 0.055 * s, { filterType: 'highpass', freq1: 1450 * j, vol: 0.30 * s, attack: 0.001, sat: true, rev: 0.5 });
        // Layer 3: Expanding fireball roar (sweeping lowpass pink noise)
        this._playBuf(this.pinkBuf, t + 0.01, 0.95 * s, { filterType: 'lowpass', freq1: 1480 * j, freq2: 135, vol: 0.42 * s, attack: 0.012, sat: true, rev: 0.70 });
        // Layer 4: Flying shrapnel, gravel & earth debris raining down
        this._playBuf(this.crackleBuf, t + 0.09, 0.82 * s, { filterType: 'bandpass', freq1: 1900 * j, freq2: 420, q: 0.8, vol: 0.22 * s, attack: 0.06, rev: 0.45 });
    }
    // 10) Incoming Artillery / Mortar Shell Whistle (Doppler wind whistle)
    shellWhistle() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const j = this._jitter(0.08);
        this._playPitchBody(t, 1280 * j, 310 * j, 0.58, 'sine', 0.075, { attack: 0.06, rev: 0.35 });
        this._playBuf(this.pinkBuf, t, 0.55, { filterType: 'bandpass', freq1: 1450 * j, freq2: 380 * j, q: 3.5, vol: 0.09, attack: 0.08, rev: 0.3 });
    }
    // 11) Jet CAS Flyby (Doppler turbine roar + afterburner wash)
    jetPass() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playBuf(this.pinkBuf, t, 1.55, { filterType: 'bandpass', freq1: 1350, freq2: 240, q: 0.75, vol: 0.34, attack: 0.22, sat: true, rev: 0.55 });
        this._playBuf(this.whiteBuf, t + 0.08, 1.35, { filterType: 'highpass', freq1: 1800, freq2: 450, vol: 0.14, attack: 0.28, rev: 0.4 });
        this._playPitchBody(t, 240, 72, 1.35, 'sawtooth', 0.085, { attack: 0.18, rev: 0.35 });
    }
    // 12) 30mm Rotary Cannon BRRRT (A-10 / Su-30 strafe)
    brrrt() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playPitchBody(t, 76, 56, 0.52, 'sawtooth', 0.26, { sat: true, rev: 0.58 });
        this._playPitchBody(t, 152, 112, 0.50, 'square', 0.12, { sat: true });
        this._playBuf(this.pinkBuf, t, 0.54, { filterType: 'bandpass', freq1: 1450, freq2: 520, q: 0.9, vol: 0.28, sat: true, rev: 0.55 });
    }
    // 13) Metallic Armor Ricochet PING
    armorClink() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const j = this._jitter(0.12);
        this._playPitchBody(t, 2650 * j, 1420 * j, 0.12, 'triangle', 0.11, { rev: 0.25 });
        this._playPitchBody(t, 4120 * j, 2980 * j, 0.09, 'sine', 0.075);
    }
    stealthKill() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playBuf(this.pinkBuf, t, 0.09, { filterType: 'lowpass', freq1: 680, vol: 0.18 });
        this._playPitchBody(t, 145, 48, 0.09, 'sine', 0.14);
    }
    tunnel() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playPitchBody(t, 190, 420, 0.18, 'sine', 0.09, { rev: 0.3 });
        this._playBuf(this.pinkBuf, t, 0.14, { filterType: 'lowpass', freq1: 620, vol: 0.1 });
    }
    decoy() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playBuf(this.whiteBuf, t, 0.035, { filterType: 'bandpass', freq1: 1800, q: 2.0, vol: 0.1 });
        this._playPitchBody(t, 480, 210, 0.06, 'triangle', 0.075);
        this._playPitchBody(t + 0.07, 360, 180, 0.05, 'triangle', 0.05);
    }
    c4Beep() { this.playTone(1580, 1560, 0.065, 'square', 0.065); }
    powerDown() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playPitchBody(t, 520, 52, 0.48, 'sawtooth', 0.12, { rev: 0.25 });
        this._playBuf(this.pinkBuf, t, 0.35, { filterType: 'lowpass', freq1: 900, freq2: 180, vol: 0.11 });
    }
    hackDone() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playPitchBody(t, 720, 1060, 0.11, 'triangle', 0.085);
        this._playPitchBody(t + 0.09, 1060, 1420, 0.15, 'triangle', 0.085);
    }
    uavPing() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playPitchBody(t, 1220, 1560, 0.13, 'sine', 0.075, { rev: 0.3 });
        this._playPitchBody(t + 0.14, 1560, 1220, 0.13, 'sine', 0.055, { rev: 0.3 });
    }
    heal() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playPitchBody(t, 520, 780, 0.15, 'sine', 0.085);
        this._playPitchBody(t + 0.11, 780, 1060, 0.19, 'sine', 0.085);
    }
    alarm() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playPitchBody(t, 780, 540, 0.16, 'sawtooth', 0.095, { rev: 0.25 });
    }
    // Authentic military radio squelch + Roger beep
    radioCall() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        this._playBuf(this.whiteBuf, t, 0.055, { filterType: 'bandpass', freq1: 2400, q: 1.8, vol: 0.085 });
        this._playPitchBody(t + 0.045, 1180, 1180, 0.075, 'sine', 0.07);
        this._playPitchBody(t + 0.13, 880, 880, 0.085, 'sine', 0.065);
        this._playBuf(this.whiteBuf, t + 0.22, 0.045, { filterType: 'bandpass', freq1: 2200, q: 1.8, vol: 0.065 });
    }
    victory() {
        if (!this.enabled) return; this.init(); if (!this.ctx) return;
        const t = this.ctx.currentTime;
        [523, 659, 784, 1046].forEach((f, i) => this._playPitchBody(t + i * 0.115, f, f * 1.01, 0.26, 'triangle', 0.10, { rev: 0.35 }));
    }
    tinnitus(intensity = 0.7, duration = 3.2) {
        if (!this.enabled || this.muted) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const dur = Math.max(1.2, Math.min(6.5, duration));
            const vol = Math.min(0.11, 0.025 + intensity * 0.085);
            [3820, 4095].forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now);
                osc.frequency.linearRampToValueAtTime(freq - 95, now + dur);
                gain.gain.setValueAtTime(0.0001, now);
                gain.gain.linearRampToValueAtTime(idx === 0 ? vol : vol * 0.42, now + 0.06);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
                osc.connect(gain); gain.connect(this.master || this.ctx.destination);
                osc.start(now); osc.stop(now + dur + 0.05);
            });
        } catch (e) {}
    }
}
const sfx = new SoundEngine();

const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * t;
const normAngle = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };

function segIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
    const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    if (Math.abs(denom) < 1e-6) return null;
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / denom;
    const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / denom;
    if (t >= 0 && t <= 1 && u >= 0 && u <= 1) return { x: x1 + t * (x2 - x1), y: y1 + t * (y2 - y1), t };
    return null;
}

function pointToSegDist(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return dist(px, py, x1, y1);
    const t = clamp(((px - x1) * dx + (py - y1) * dy) / lenSq, 0, 1);
    return dist(px, py, x1 + t * dx, y1 + t * dy);
}

function drawRoundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
}

