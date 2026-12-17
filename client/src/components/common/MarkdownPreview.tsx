import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownPreviewProps {
  content: string;
}

// Renders GitHub-flavored Markdown notes using editorial document typography.
export function MarkdownPreview({ content }: MarkdownPreviewProps) {
  return (
    <article className="markdown-body w-full text-[15px] 2xl:text-[16px]">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </article>
  );
}
