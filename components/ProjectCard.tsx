export function ProjectCard({ title, description, tags, githubLink, liveLink }: {
  title: string;
  description: string;
  tags: string[];
  githubLink: string;
  liveLink: string;
}) {
  return (
    <div className="border border-neutral-800 rounded-lg p-6 hover:border-neutral-600 transition-colors">
      <h3 className="text-lg font-mono">{title}</h3>
      <p className="text-sm text-neutral-400 mt-2">{description}</p>
      <div className="flex gap-2 mt-4 flex-wrap">
        {tags.map(tag => (
          <span key={tag} className="text-xs px-2 py-1 bg-neutral-800 rounded">{tag}</span>
        ))}
      </div>
      <a href={githubLink} target="_blank" rel="noopener noreferrer" className="text-sm mt-4 inline-block underline">Github →</a>
      <a href={liveLink} target="_blank" rel="noopener noreferrer" className="text-sm mt-4 inline-block underline">Website →</a>
    </div>
  );
}
