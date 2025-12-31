import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const toHtml = (text: string) => {
    let html = text
      // Simple sanitization
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
      
    html = html
      // ### Headings
      .replace(/^### (.*$)/gim, '<h3 class="text-md font-semibold text-slate-200 mb-1 mt-3">$1</h3>')
      // **Bold**
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      // - Unordered List items
      .replace(/^- (.*$)/gim, '<li class="ml-5 list-disc">$1</li>')
      // 1. Ordered list items
      .replace(/^\d+\. (.*$)/gim, '<li class="ml-5 list-decimal">$1</li>');

    // Wrap list items in <ul> or <ol>. This simple regex assumes lists are contiguous blocks.
    html = html.replace(/(<li class="ml-5 list-disc">(.|\n)*?<\/li>)/g, '<ul>$1</ul>');
    html = html.replace(/(<li class="ml-5 list-decimal">(.|\n)*?<\/li>)/g, '<ol>$1</ol>');
    
    return html;
  };

  return <div dangerouslySetInnerHTML={{ __html: toHtml(content) }} />;
};
