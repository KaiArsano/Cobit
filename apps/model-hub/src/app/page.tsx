import { ModelBrowser } from "@/components/ModelBrowser";

export default function HomePage() {
  return (
    <div className="page-shell">
      <section className="hero">
        <div className="hero-kicker"><span className="status-dot" /> COBIT DISCOVER · AI MODEL HUB</div>
        <h1>Find models.<br /><span>Understand what you download.</span></h1>
        <p className="hero-copy">Explore models from the Hugging Face Hub, inspect licences and file formats, and download exact revisions to your own device.</p>
        <div className="hero-points"><span>Revision-pinned downloads</span><span>Publisher and licence details</span><span>No model execution on Cobit</span></div>
      </section>
      <ModelBrowser />
      <section className="provider-note">
        <div><strong>Powered by the Hugging Face Hub API</strong><p>Model metadata and files remain hosted by their original publishers on Hugging Face. Cobit is an independent discovery interface.</p></div>
        <a href="https://huggingface.co/models" target="_blank" rel="noreferrer">Browse the original Hub ↗</a>
      </section>
    </div>
  );
}
