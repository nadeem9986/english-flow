import { useCallback, useEffect, useRef, useState } from 'react';
import type { Topic, TopicCategory } from './topics';
import { CATEGORY_HINTS, CATEGORY_LABELS, TOPICS, randomTopic } from './topics';
import { useRecorder } from './useRecorder';

type CategoryFilter = TopicCategory | 'all';

const CATEGORY_ORDER: TopicCategory[] = ['impromptu', 'interview', 'vocabulary', 'deep'];
const DURATIONS = [60, 120, 180];

function fmtClock(totalSeconds: number): string {
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`;
}

export function Topics() {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [topic, setTopic] = useState<Topic>(() => randomTopic(TOPICS));
  const [duration, setDuration] = useState(120);
  const [remaining, setRemaining] = useState(120);
  const [running, setRunning] = useState(false);
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);
  const recorder = useRecorder();

  const pool = filter === 'all' ? TOPICS : TOPICS.filter((t) => t.category === filter);

  const newTopic = () => {
    setTopic(randomTopic(pool, topic.id));
    setRunning(false);
    setRemaining(duration);
  };

  const pickFilter = (next: CategoryFilter) => {
    setFilter(next);
    const nextPool = next === 'all' ? TOPICS : TOPICS.filter((t) => t.category === next);
    if (!nextPool.some((t) => t.id === topic.id)) {
      setTopic(randomTopic(nextPool));
    }
  };

  const pickDuration = (seconds: number) => {
    setDuration(seconds);
    setRemaining(seconds);
    setRunning(false);
  };

  // Countdown driven by wall-clock time so throttled timers cannot drift it.
  useEffect(() => {
    if (!running) return;
    const endsAt = Date.now() + remaining * 1000;
    const t = window.setInterval(() => {
      const left = Math.max(0, Math.round((endsAt - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0) {
        window.clearInterval(t);
        setRunning(false);
      }
    }, 250);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  // Keep the screen awake while the speaking timer runs, like the reader does.
  useEffect(() => {
    if (!running) return;
    const nav = navigator as Navigator & {
      wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> };
    };
    nav.wakeLock
      ?.request('screen')
      .then((lock) => {
        wakeLockRef.current = lock;
      })
      .catch(() => undefined);
    return () => {
      wakeLockRef.current?.release().catch(() => undefined);
      wakeLockRef.current = null;
    };
  }, [running]);

  const fmt = (ms: number) => {
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };

  const timeUp = !running && remaining === 0;

  const startTimer = useCallback(() => {
    setRemaining((r) => (r === 0 ? duration : r));
    setRunning(true);
  }, [duration]);

  return (
    <div className="topics">
      <section>
        <h2 className="section-title">Random speaking topics</h2>
        <p className="section-hint">
          No script this time. Draw a topic, start the timer, and speak until it ends.
        </p>

        <div className="chip-row" role="group" aria-label="Topic category">
          <button
            type="button"
            className={filter === 'all' ? 'chip active' : 'chip'}
            onClick={() => pickFilter('all')}
          >
            All
          </button>
          {CATEGORY_ORDER.map((c) => (
            <button
              key={c}
              type="button"
              className={filter === c ? 'chip active' : 'chip'}
              onClick={() => pickFilter(c)}
            >
              {CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>

        <div className="topic-card">
          <span className="badge topic">{CATEGORY_LABELS[topic.category]}</span>
          <p className="topic-text">{topic.text}</p>
          <p className="section-hint">{CATEGORY_HINTS[topic.category]}</p>
          <div className="controls topic-card-controls">
            <button type="button" className="primary" onClick={newTopic}>
              New topic
            </button>
          </div>
        </div>

        <div className="topic-timer">
          <div className="chip-row timer-durations" role="group" aria-label="Timer length">
            {DURATIONS.map((s) => (
              <button
                key={s}
                type="button"
                className={duration === s ? 'chip active' : 'chip'}
                disabled={running}
                onClick={() => pickDuration(s)}
              >
                {fmtClock(s)}
              </button>
            ))}
          </div>
          <p className={timeUp ? 'timer-display timer-done' : 'timer-display'} role="status">
            {timeUp ? 'Time' : fmtClock(remaining)}
          </p>
          {timeUp && <p className="section-hint">Time is up. Wrap up your last sentence.</p>}
          <div className="controls topic-timer-controls">
            {running ? (
              <button type="button" className="primary" onClick={() => setRunning(false)}>
                Pause
              </button>
            ) : (
              <button type="button" className="primary" onClick={startTimer}>
                {remaining < duration && remaining > 0 ? 'Resume' : 'Start timer'}
              </button>
            )}
            <button
              type="button"
              className="ghost"
              disabled={running}
              onClick={() => setRemaining(duration)}
            >
              Reset
            </button>
          </div>
        </div>

        <div className="record-bar">
          {recorder.state === 'recording' ? (
            <>
              <span className="rec-dot" aria-hidden="true" /> Recording {fmt(recorder.elapsedMs)}
              <button type="button" className="primary" onClick={recorder.stop}>
                Stop
              </button>
            </>
          ) : (
            <button
              type="button"
              className="ghost"
              disabled={recorder.state === 'requesting' || recorder.state === 'saving'}
              onClick={() => recorder.start(null, topic.text, 'topic')}
            >
              {recorder.state === 'requesting' ? 'Asking for mic…' : 'Record this attempt'}
            </button>
          )}
          {recorder.state === 'saving' && <span>Saving&hellip;</span>}
        </div>
        {recorder.error && <p className="error">{recorder.error}</p>}
      </section>

      <details className="frameworks">
        <summary>Ways to shape your answer</summary>
        <ul>
          <li>
            <strong>PREP:</strong> Point, Reason, Example, Point. Say your main point, give a reason,
            add one example, then restate the point.
          </li>
          <li>
            <strong>STAR:</strong> Situation, Task, Action, Result. For interview stories: set the
            scene, name your job in it, explain what you did, end with the result.
          </li>
          <li>
            <strong>Past &rarr; Present &rarr; Future:</strong> start from where things were, say
            where they are now, finish with where they are headed.
          </li>
        </ul>
      </details>
    </div>
  );
}
