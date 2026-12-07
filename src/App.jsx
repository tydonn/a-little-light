import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Heart, Send, Moon, Home, Mail, Play } from 'lucide-react';
import { COPYRIGHT_TEXT, OPENING_DATA, SCENES, WHATSAPP_NUMBER } from './cardsData';
import SceneArt, { OpeningArt } from './SceneArt';

const LOVE_COLORS = ['#ff5d8f', '#ff8fa3', '#ffb3c1', '#ffd166', '#ff4d6d', '#fff0f3'];

const NO_TEASE_MESSAGES = [
  "Yakin nggak mau? Coba pikirin lagi deh 🥺",
  "Tombol 'Ya'-nya makin gede lho, tanda disuruh klik itu!",
  "Masa nggak mau peluk dulu sebelum berangkat?",
  "Udah gede banget tuh tombol 'Ya'-nya, tinggal pencet aja ✨",
  "Nggak bisa nolak lagi deh kayaknya 😆"
];

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [openingRevealed, setOpeningRevealed] = useState(false);
  const [index, setIndex] = useState(0);
  const [activated, setActivated] = useState({});
  const [noClickCount, setNoClickCount] = useState(0);
  const [burstHearts, setBurstHearts] = useState([]);
  const [burstKey, setBurstKey] = useState(0);
  const [isPulsing, setIsPulsing] = useState(false);
  const touchStartX = useRef(null);

  const scene = SCENES[index];
  const isActivated = Boolean(activated[scene.id]);
  const canGoNext = index < SCENES.length - 1 && isActivated;

  const triggerLoveBurst = () => {
    const count = 24;
    const hearts = Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.32 - 0.16);
      const distance = 85 + Math.random() * 140;
      return {
        id: `${Date.now()}-${i}`,
        tx: `${Math.round(Math.cos(angle) * distance)}px`,
        ty: `${Math.round(Math.sin(angle) * distance - 36)}px`,
        rot: `${Math.round(Math.random() * 44 - 22)}deg`,
        size: `${18 + Math.round(Math.random() * 14)}px`,
        color: LOVE_COLORS[i % LOVE_COLORS.length],
        delay: `${(i % 6) * 0.06}s`,
      };
    });

    setBurstHearts(hearts);
    setBurstKey((prev) => prev + 1);
    setIsPulsing(true);

    setTimeout(() => setIsPulsing(false), 850);
    setTimeout(() => setBurstHearts([]), 2800);
  };

  const handleRevealOpening = () => {
    setOpeningRevealed(true);
    triggerLoveBurst();
  };

  const handleStart = () => {
    triggerLoveBurst();
    setTimeout(() => {
      setIndex(0);
      setHasStarted(true);
    }, 360);
  };

  const goNext = () => {
    if (canGoNext) setIndex((prev) => prev + 1);
  };

  const goPrev = () => {
    if (index > 0) setIndex((prev) => prev - 1);
  };

  const handleProgressClick = (targetIdx) => {
    if (targetIdx <= index) {
      setIndex(targetIdx);
      return;
    }
    const allPreviousActivated = SCENES.slice(0, targetIdx).every((item) => activated[item.id]);
    if (allPreviousActivated) {
      setIndex(targetIdx);
    }
  };

  const triggerSceneAction = () => {
    setActivated((prev) => ({ ...prev, [scene.id]: true }));
    triggerLoveBurst();
  };

  const openWhatsApp = (message) => {
    triggerLoveBurst();
    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleOptionClick = (opt) => {
    if (opt.label === 'Tidak') {
      setNoClickCount((prev) => prev + 1);
      return;
    }
    openWhatsApp(opt.message);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (delta > 50 && canGoNext) goNext();
    if (delta < -50) goPrev();
    touchStartX.current = null;
  };

  const renderIcon = (type) => {
    if (type === 'pause') return <Moon size={15} />;
    if (type === 'dawn') return <Heart size={15} />;
    if (type === 'meetup') return <Mail size={15} />;
    return <Sparkles size={15} />;
  };

  const renderBurstEffects = () => {
    if (burstHearts.length === 0) return null;
    return (
      <>
        <div key={`flash-${burstKey}`} className="flash-overlay" aria-hidden="true" />
        <div key={`layer-${burstKey}`} className="burst-layer" aria-hidden="true">
          <div className="shockwave-ring" />
          {burstHearts.map((h) => (
            <svg
              key={h.id}
              viewBox="0 0 24 24"
              className="burst-heart"
              style={{
                '--tx': h.tx,
                '--ty': h.ty,
                '--rot': h.rot,
                '--size': h.size,
                '--color': h.color,
                animationDelay: h.delay,
              }}
            >
              <path
                fill="currentColor"
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          ))}
        </div>
      </>
    );
  };

  /* Kalkulasi ukuran tombol Ya berdasarkan jumlah klik tombol Tidak */
  const yesFontSize = Math.min(0.9 + noClickCount * 0.22, 2.1);
  const yesPadY = Math.min(11 + noClickCount * 4, 28);
  const yesPadX = Math.min(18 + noClickCount * 8, 52);
  const yesFullWidth = noClickCount >= 3;
  const noScale = Math.max(1 - noClickCount * 0.08, 0.65);

  if (!hasStarted) {
    return (
      <main className={`opening-shell ${isPulsing ? 'gentle-pulse' : ''}`}>
        {renderBurstEffects()}
        <section className="opening-card">
          <OpeningArt isRevealed={openingRevealed} />
          <div className="opening-content">
            <span className="opening-badge">{OPENING_DATA.badge}</span>
            <h1 className="opening-title">{OPENING_DATA.title}</h1>

            {!openingRevealed ? (
              <button
                type="button"
                className="action-btn"
                onClick={handleRevealOpening}
              >
                <Sparkles size={15} />
                <span>{OPENING_DATA.revealLabel}</span>
              </button>
            ) : (
              <>
                <div className="cloud-bubble-wrap" style={{ width: '100%' }}>
                  <div className="cloud-puffs">
                    <span className="puff-dot sm" />
                    <span className="puff-dot md" />
                  </div>
                  <div className="cloud-bubble">
                    <p className="cloud-text">{OPENING_DATA.subtitle}</p>
                  </div>
                </div>

                <button type="button" className="start-btn" onClick={handleStart}>
                  <Play size={14} />
                  <span>{OPENING_DATA.startLabel}</span>
                </button>
              </>
            )}

            <span className="opening-hint">{OPENING_DATA.hint}</span>
          </div>
        </section>
        <p className="copyright-tag">{COPYRIGHT_TEXT}</p>
      </main>
    );
  }

  return (
    <main className={`game-shell ${isPulsing ? 'gentle-pulse' : ''}`}>
      {renderBurstEffects()}

      <header className="hud-header">
        <div className="hud-top-row">
          <button
            type="button"
            className="hud-badge"
            onClick={() => setHasStarted(false)}
            title="Kembali ke Opening"
          >
            <Home size={13} />
            <span>A LITTLE LIGHT FOR CA</span>
          </button>
          <span className="hud-counter">
            {index + 1}/{SCENES.length}
          </span>
        </div>

        <div className="hud-progress" role="tablist">
          {SCENES.map((item, idx) => {
            const isUnlocked = idx <= index || SCENES.slice(0, idx).every((s) => activated[s.id]);
            return (
              <div
                key={item.id}
                className={`hud-bar ${idx === index ? 'active' : idx < index ? 'passed' : ''} ${!isUnlocked ? 'locked' : ''}`}
                onClick={() => handleProgressClick(idx)}
                role="tab"
                aria-selected={idx === index}
              />
            );
          })}
        </div>
      </header>

      <section
        className="stage-wrapper"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <article key={scene.id} className="game-card">
          {/* AREA VISUAL 2D UTAMA */}
          <SceneArt sceneId={scene.id} isActivated={isActivated} />

          {/* KOTAK DIALOG PENYEMANGAT (DIALOG AWAN MUNCUL SETELAH BUTTON DIKLIK) */}
          <div className="dialogue-box">
            <span className="location-chip">
              {scene.stageCode} · {scene.location}
            </span>
            <h1 className="dialogue-title">{scene.title}</h1>

            <button
              type="button"
              className={`action-btn ${isActivated ? 'done' : ''}`}
              onClick={triggerSceneAction}
            >
              {renderIcon(scene.actionType)}
              <span>{isActivated ? scene.actionDoneLabel : scene.actionLabel}</span>
            </button>

            {isActivated && (
              <div className="cloud-bubble-wrap">
                <div className="cloud-puffs">
                  <span className="puff-dot sm" />
                  <span className="puff-dot md" />
                </div>

                <div className="cloud-bubble">
                  <p className="cloud-text">{scene.dialogue}</p>

                  {scene.toast && <div className="cloud-subnote">{scene.toast}</div>}

                  {scene.actionType === 'meetup' && (
                    <>
                      {noClickCount > 0 && (
                        <p key={noClickCount} className="no-tease-text">
                          {NO_TEASE_MESSAGES[(noClickCount - 1) % NO_TEASE_MESSAGES.length]}
                        </p>
                      )}

                      <div className="quest-options">
                        {scene.options.map((opt) => {
                          const isYes = opt.label === 'Ya';
                          return (
                            <button
                              key={opt.label}
                              type="button"
                              className={`quest-btn ${isYes ? 'yes' : 'no'}`}
                              style={
                                isYes
                                  ? {
                                      fontSize: `${yesFontSize}rem`,
                                      padding: `${yesPadY}px ${yesPadX}px`,
                                      width: yesFullWidth ? '100%' : 'auto',
                                      flex: yesFullWidth ? '1 1 100%' : '1 1 auto',
                                    }
                                  : {
                                      transform: `scale(${noScale})`,
                                    }
                              }
                              onClick={() => handleOptionClick(opt)}
                            >
                              <span>{opt.label}</span>
                              {isYes && <Send size={Math.min(15 + noClickCount * 2, 24)} />}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </article>
      </section>

      <footer className="controller-wrap">
        <div className="controller-bar">
          <button
            type="button"
            className="ctrl-btn"
            onClick={goPrev}
            disabled={index === 0}
          >
            <ChevronLeft size={16} />
            <span>PREV</span>
          </button>

          <button
            type="button"
            className="ctrl-btn primary"
            onClick={goNext}
            disabled={!canGoNext}
          >
            <span>NEXT</span>
            <ChevronRight size={16} />
          </button>
        </div>
        <p className="copyright-tag">{COPYRIGHT_TEXT}</p>
      </footer>
    </main>
  );
}
