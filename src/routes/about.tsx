import { createFileRoute } from "@tanstack/react-router";
import { personalProfile } from "@/data/content";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "关于我 — SHEEPKINN" }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="journal-page editorial-wrapper">
      <a href="/#contact-panel">← SHEEPKINN / 返回首页</a>
      <article className="journal-reading journal-markdown">
        <h1>About me</h1>
        <p>{personalProfile.intro}</p>
        <p>{personalProfile.description}</p>
        <figure>
          <img
            src="/images/legacy/profile.png"
            alt="个人主页使用的银发角色插画"
            width={954}
            height={954}
          />
        </figure>
        <h2>What I’m exploring</h2>
        {personalProfile.explorations.map((item) => (
          <section key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </section>
        ))}
        <h2>A small timeline</h2>
        {personalProfile.timeline.map((item) => (
          <section key={item.date}>
            <h3>
              {item.date} / {item.title}
            </h3>
            <p>{item.description}</p>
          </section>
        ))}
        <p>
          <a href="https://github.com/sheepkinn">GitHub ↗</a>
        </p>
      </article>
    </main>
  );
}
