import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownPreviewProps {
  content: string;
}

// Renders GitHub-flavored Markdown notes using editorial document typography.
export function MarkdownPreview({ content }: MarkdownPreviewProps) {
  return (
    <article className="markdown-body max-w-[68ch] text-[15px]">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </article>
  );
}
