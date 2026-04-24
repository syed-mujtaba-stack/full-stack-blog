export default function AboutPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-extrabold mb-8">About Me</h1>
        <div className="prose dark:prose-invert lg:prose-xl">
          <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
            Hello! I'm Syed Mujtaba Abbas, the creator behind this blog. I'm a software engineer and designer passionate about building high-performance web applications and exploring the intersection of technology and creativity.
          </p>
          <p className="text-lg text-zinc-700 dark:text-zinc-300 mb-6">
            This blog is my digital garden—a space where I document my learning journey, share technical insights, and reflect on the ever-evolving world of software development.
          </p>
          <h2 className="text-2xl font-bold mt-12 mb-4">What I Write About</h2>
          <ul className="list-disc list-inside space-y-2 text-zinc-700 dark:text-zinc-300">
            <li>Modern Web Technologies (Next.js, React, Tailwind)</li>
            <li>Agentic AI and LLM Orchestration</li>
            <li>Design Systems and Aesthetics</li>
            <li>Developer Productivity and Workflows</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
