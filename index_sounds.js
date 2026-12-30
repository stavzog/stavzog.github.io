(() => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    let audioContext;

    const getAudioContext = () => {
        if (!audioContext) audioContext = new AudioContext();
        return audioContext;
    };

    const resumeAudio = () => {
        const context = getAudioContext();
        if (context.state === "suspended") return context.resume();
        return Promise.resolve();
    };

    const playTone = (context, { frequency, endFrequency, type, volume, at, duration }) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const end = at + duration;

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, at);
        oscillator.frequency.exponentialRampToValueAtTime(endFrequency, end);
        gain.gain.setValueAtTime(0.0001, at);
        gain.gain.exponentialRampToValueAtTime(volume, at + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, end);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(at);
        oscillator.stop(end);
    };

    const playHoverSound = () => {
        const context = audioContext;
        if (!context || context.state !== "running") return;

        playTone(context, {
            frequency: 1050,
            endFrequency: 850,
            type: "sine",
            volume: 0.055,
            at: context.currentTime,
            duration: 0.045,
        });
    };

    const playTailorSound = async () => {
        await resumeAudio();
        const context = audioContext;
        const at = context.currentTime;

        playTone(context, {
            frequency: 230,
            endFrequency: 82,
            type: "triangle",
            volume: 0.16,
            at,
            duration: 0.13,
        });
        playTone(context, {
            frequency: 780,
            endFrequency: 520,
            type: "sine",
            volume: 0.055,
            at: at + 0.025,
            duration: 0.085,
        });
        playTone(context, {
            frequency: 1120,
            endFrequency: 880,
            type: "sine",
            volume: 0.035,
            at: at + 0.075,
            duration: 0.07,
        });
    };

    document.querySelectorAll("a").forEach((link) => {
        link.addEventListener("pointerenter", (event) => {
            if (event.pointerType !== "touch") playHoverSound();
        });
    });

    document.querySelector(".tailors")?.addEventListener("click", playTailorSound);
})();
