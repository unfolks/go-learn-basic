import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';
import { toast } from 'sonner';

const CodeBlock = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success('Code copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy code');
    }
  };

  const highlightCode = (code) => {
    const lines = code.split('\n');
    return lines.map((line, index) => {
      let highlighted = line;

      // Comments
      if (line.trim().startsWith('//')) {
        return (
          <div key={index} className="code-comment">
            {line}
          </div>
        );
      }

      // Keywords
      const keywords = [
        'package', 'import', 'func', 'var', 'const', 'type', 'struct',
        'interface', 'if', 'else', 'for', 'range', 'return', 'break',
        'continue', 'switch', 'case', 'default', 'defer', 'go', 'chan',
        'select', 'map', 'make', 'new', 'nil'
      ];

      keywords.forEach((keyword) => {
        const regex = new RegExp(`\\b${keyword}\\b`, 'g');
        highlighted = highlighted.replace(
          regex,
          `<span class="code-keyword">${keyword}</span>`
        );
      });

      // Types
      const types = ['string', 'int', 'int8', 'int16', 'int32', 'int64', 'float32', 'float64', 'bool', 'byte', 'rune', 'error'];
      types.forEach((type) => {
        const regex = new RegExp(`\\b${type}\\b`, 'g');
        highlighted = highlighted.replace(
          regex,
          `<span class="code-type">${type}</span>`
        );
      });

      // Strings
      highlighted = highlighted.replace(
        /"([^"]*)"/g,
        '<span class="code-string">"$1"</span>'
      );

      // Numbers
      highlighted = highlighted.replace(
        /\b(\d+\.?\d*)\b/g,
        '<span class="code-number">$1</span>'
      );

      // Functions (word followed by parenthesis)
      highlighted = highlighted.replace(
        /\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g,
        '<span class="code-function">$1</span>('
      );

      return (
        <div key={index} dangerouslySetInnerHTML={{ __html: highlighted }} />
      );
    });
  };

  return (
    <Card className="relative bg-code-bg border-border/50 overflow-hidden">
      {/* Copy Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={handleCopy}
        className="absolute top-2 right-2 hover:bg-muted/80 transition-smooth"
      >
        {copied ? (
          <Check className="h-4 w-4 text-success" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </Button>

      {/* Code Content */}
      <div className="p-6 overflow-x-auto">
        <pre className="font-mono text-sm leading-relaxed">
          <code>{highlightCode(code)}</code>
        </pre>
      </div>
    </Card>
  );
};

export default CodeBlock;