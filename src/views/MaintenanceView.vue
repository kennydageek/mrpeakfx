<template>
  <div class="maintenance">
    <header class="site-header">
      <span class="wordmark">
        <img src="/logo.svg" alt="" width="36" height="36" />
        MrPeak<span>FX</span>
      </span>
    </header>

    <main class="hero" aria-labelledby="maintenance-title">
      <div class="hero-copy">
        <p class="status">
          <span aria-hidden="true"></span> Site under maintenance
        </p>
        <h1 id="maintenance-title">We’ll be<br /><em>back soon.</em></h1>
        <p class="description">
          The MrPeakFX website is temporarily offline while we make updates.
          Thanks for your patience.
        </p>
        <a class="support" href="https://t.me/mrpeaksupport">
          Contact support <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div
        class="hero-art"
        aria-hidden="true"
        style="background-image: url('/maintenance-peak.webp')"
      ></div>
    </main>

    <footer class="site-footer">© {{ year }} MrPeakFX</footer>
  </div>
</template>

<script>
export default {
  data() {
    return { year: new Date().getFullYear() };
  },
};
</script>

<style>
:root {
  color-scheme: dark;
  background: #101010;
  color: #f5f0e7;
  font-family: 'Avenir Next', system-ui, sans-serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
}

.maintenance {
  --gold: #dec098;
  --line: #ffffff24;
  display: flex;
  flex-direction: column;
  width: min(100% - clamp(2.5rem, 10vw, 10rem), 84rem);
  min-height: 100vh;
  min-height: 100svh;
  margin-inline: auto;
}

.site-header {
  padding-block: clamp(1.25rem, 4vw, 2.75rem);
  border-bottom: 1px solid var(--line);
}

.wordmark {
  display: inline-flex;
  align-items: center;
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.04em;
}

.wordmark img {
  margin-right: 0.75rem;
}

.wordmark span,
.status,
.hero h1 em {
  color: var(--gold);
}

.hero {
  display: grid;
  flex: 1;
  grid-template-columns: 0.97fr 1fr;
  align-items: center;
  gap: clamp(2rem, 6vw, 6rem);
  padding-block: clamp(2.5rem, 6vw, 5.5rem);
}

.status {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0 0 1.5rem;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.19em;
  text-transform: uppercase;
}

.status span {
  width: 0.4375rem;
  height: 0.4375rem;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 0 4px #dec09820;
}

.hero h1 {
  margin: 0;
  font-family: 'Baskerville', 'Times New Roman', serif;
  font-size: clamp(3.75rem, 8.8vw, 9rem);
  font-weight: 400;
  line-height: 0.85;
  letter-spacing: -0.055em;
}

.hero h1 em {
  font-weight: inherit;
}

.description {
  max-width: 29ch;
  margin: 2rem 0;
  color: #c2bcb1;
  font-size: clamp(0.95rem, 1.4vw, 1.1rem);
  line-height: 1.65;
}

.support {
  display: inline-flex;
  align-items: center;
  gap: 1.5rem;
  min-height: 3rem;
  padding: 0.65rem 1.1rem;
  border: 1px solid #dec09875;
  color: var(--gold);
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
}

.support:hover,
.support:focus-visible {
  background: var(--gold);
  color: #101010;
}

.support:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 4px;
}

.hero-art {
  position: relative;
  overflow: hidden;
  aspect-ratio: 1 / 1.12;
  max-height: 68vh;
  border: 1px solid var(--line);
  background-color: #161513;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.site-footer {
  padding-block: 1.35rem;
  border-top: 1px solid var(--line);
  color: #a6a095;
  font-size: 0.75rem;
}

@media (max-width: 720px) {
  .maintenance {
    width: 100%;
    padding-inline: clamp(1.25rem, 5vw, 2rem);
  }

  .hero {
    grid-template-columns: minmax(0, 1fr);
  }

  .hero h1 {
    font-size: clamp(3.55rem, 13vw, 6.25rem);
  }

  .description {
    max-width: none;
  }

  .hero-art {
    display: none;
  }
}
</style>
