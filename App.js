import React from "react";

function HomePage() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: '2rem', lineHeight: '1.6' }}>
      <section style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Recycle Right</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
          Make your recycling count. See your impact. Earn rewards. Help clean your city—one item at a time.
        </p>
        <button style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }}>Join the Clean Air Challenge</button>
      </section>

      <section style={{ marginTop: '4rem' }}>
        <h2>The Problem</h2>
        <p>
          Many urban residents in Beijing want to recycle but face three key problems: lack of clear guidance, uncertainty about whether recycling makes a difference, and difficulty accessing proper bins.
        </p>
        <h2>The Solution</h2>
        <p>
          Recycle Right is a gamified mobile app that makes recycling simple, visible, and rewarding. Users snap a photo of an item, get real-time sorting advice, earn Eco Points, and track their environmental impact over time.
        </p>
      </section>

      <section style={{ marginTop: '4rem' }}>
        <h2>Watch How It Works</h2>
        <div style={{ backgroundColor: '#ddd', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          [Explainer video goes here]
        </div>
      </section>

      <section style={{ marginTop: '4rem' }}>
        <h2>How Our MVP Works</h2>
        <p>
          During our Wizard of Oz test, users submitted recycling photos via a chat interface. We responded manually with sorting guidance and awarded points for each correct action. This allowed us to simulate the full app experience and measure actual recycling behavior.
        </p>
        <p>
          Key behavior: Users consistently scanned and logged items, developed streaks, and responded to challenges—proving our feedback loop works.
        </p>
      </section>

      <section style={{ marginTop: '4rem' }}>
        <h2>What We Learned</h2>
        <ul>
          <li>A major challenge was designing a testable MVP without a fully built app. We overcame it by simulating the backend with manual responses.</li>
          <li>We were surprised by how motivated users became when they received instant feedback and saw measurable impact.</li>
          <li>Each team member learned the importance of testing small, real behaviors instead of relying on opinions or surveys.</li>
        </ul>
      </section>
    </main>
  );
}

export default HomePage;