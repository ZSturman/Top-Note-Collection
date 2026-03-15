import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeSanitize from 'rehype-sanitize';
import rehypeStringify from 'rehype-stringify';
import { remark } from 'remark';
import remarkHtml from 'remark-html';
import TurndownService from 'turndown';



export function DisplayMarkdown({ content, className }: {content: string, className?: string}) {

  function MarkdownDisplay({ markdownText }: { markdownText: string }) {
    const processedContent = remark()
      .use(remarkHtml)
      .processSync(markdownText)
      .toString();
  
    return <div className={`${className}`} dangerouslySetInnerHTML={{ __html: processedContent }} />;
  }


  return <MarkdownDisplay markdownText={content} />
}






function convertHtmlToMarkdown(html: string) {
  const turndownService = new TurndownService({
    headingStyle: 'atx', 
  });
  return turndownService.turndown(html);
}

export function HtmlToMd() {
  const htmlContent = '<h1>Test</h1> <h2>Test 2</h2> <p>Test 3</p>'
  const markdownContent = convertHtmlToMarkdown(htmlContent);

  return (
    <section>
      <h1>Convert HTML to Markdown</h1>
      <p>Markdown: {markdownContent}</p>
      
    </section>
  );
}
