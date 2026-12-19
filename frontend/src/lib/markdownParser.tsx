import React from 'react'

export interface MarkdownElement {
  type: string
  content?: string
  children?: MarkdownElement[]
  props?: Record<string, any>
}

export interface MarkdownSection {
  id: string
  title: string
  level: number
  content: MarkdownElement[]
  element?: React.ReactNode
}

export interface ParsedMarkdown {
  sections: MarkdownSection[]
  metadata?: {
    title?: string
    description?: string
    tags?: string[]
    status?: string
    difficulty?: string
    technologies?: string[]
    category?: string
  }
}

export class MarkdownParser {
  private lines: string[]
  private currentIndex: number = 0

  constructor(markdown: string) {
    this.lines = markdown.split('\n')
  }

  parse(): ParsedMarkdown {
    const sections: MarkdownSection[] = []
    const metadata: ParsedMarkdown['metadata'] = {}
    
    let currentSection: MarkdownSection | null = null
    let sectionCounter = 0

    while (this.currentIndex < this.lines.length) {
      const line = this.lines[this.currentIndex]
      
      // Extract metadata from frontmatter or special sections
      if (this.isMetadataLine(line)) {
        this.extractMetadata(line, metadata)
        this.currentIndex++
        continue
      }

      // Detect headers (## and ###)
      if (line.startsWith('## ')) {
        // Save previous section
        if (currentSection) {
          sections.push(currentSection)
        }
        
        // Create new section
        const title = line.substring(3).trim()
        const id = this.generateId(title)
        
        currentSection = {
          id,
          title,
          level: 2,
          content: []
        }
        sectionCounter++
      } else if (line.startsWith('### ')) {
        // Sub-section - add to current section content
        if (currentSection) {
          const title = line.substring(4).trim()
          const element = this.parseElement(line)
          if (element) {
            currentSection.content.push(element)
          }
        }
      } else if (currentSection) {
        // Add content to current section
        const element = this.parseElement(line)
        if (element) {
          currentSection.content.push(element)
        }
      }
      
      this.currentIndex++
    }
    
    // Add the last section
    if (currentSection) {
      sections.push(currentSection)
    }
    
    return { sections, metadata }
  }

  private parseElement(line: string): MarkdownElement | null {
    const trimmedLine = line.trim()
    
    if (!trimmedLine) {
      return { type: 'br' }
    }

    // Headers
    if (trimmedLine.startsWith('### ')) {
      return {
        type: 'h3',
        content: trimmedLine.substring(4),
        props: { className: 'text-lg font-semibold text-white mb-2 mt-4' }
      }
    }

    if (trimmedLine.startsWith('#### ')) {
      return {
        type: 'h4',
        content: trimmedLine.substring(5),
        props: { className: 'text-base font-semibold text-white mb-2 mt-3' }
      }
    }

    // Code blocks
    if (trimmedLine.startsWith('```')) {
      return this.parseCodeBlock()
    }

    // Inline code
    if (trimmedLine.includes('`') && !trimmedLine.startsWith('`')) {
      return this.parseInlineCode(trimmedLine)
    }

    // Lists
    if (trimmedLine.startsWith('- ')) {
      return {
        type: 'li',
        content: trimmedLine.substring(2),
        props: { className: 'text-gray-300 mb-1 ml-4' }
      }
    }

    if (trimmedLine.match(/^\d+\.\s/)) {
      return {
        type: 'li',
        content: trimmedLine.replace(/^\d+\.\s/, ''),
        props: { className: 'text-gray-300 mb-1 ml-4 list-decimal' }
      }
    }

    // Blockquotes
    if (trimmedLine.startsWith('> ')) {
      return {
        type: 'blockquote',
        content: trimmedLine.substring(2),
        props: { className: 'border-l-4 border-neon-blue pl-4 italic text-gray-400 my-4' }
      }
    }

    // Horizontal rules
    if (trimmedLine === '---' || trimmedLine === '***') {
      return {
        type: 'hr',
        props: { className: 'border-neon-blue my-6' }
      }
    }

    // Links
    if (trimmedLine.includes('[') && trimmedLine.includes('](')) {
      return this.parseLink(trimmedLine)
    }

    // Images
    if (trimmedLine.startsWith('![')) {
      return this.parseImage(trimmedLine)
    }

    // Bold and italic text
    if (trimmedLine.includes('**') || trimmedLine.includes('*')) {
      return this.parseFormattedText(trimmedLine)
    }

    // Regular paragraphs
    return {
      type: 'p',
      content: trimmedLine,
      props: { className: 'text-gray-300 mb-2' }
    }
  }

  private parseCodeBlock(): MarkdownElement {
    const language = this.lines[this.currentIndex].substring(3) || 'text'
    let content = ''
    this.currentIndex++
    
    while (this.currentIndex < this.lines.length && !this.lines[this.currentIndex].startsWith('```')) {
      content += this.lines[this.currentIndex] + '\n'
      this.currentIndex++
    }
    
    return {
      type: 'code',
      content: content.trim(),
      props: { 
        language,
        className: 'bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto my-4'
      }
    }
  }

  private parseInlineCode(line: string): MarkdownElement {
    const codeRegex = /`([^`]+)`/g
    let content = line
    let match
    
    while ((match = codeRegex.exec(line)) !== null) {
      const codeContent = match[1]
      const replacement = `<code class="bg-gray-800 text-neon-blue px-1 py-0.5 rounded text-sm font-mono">${codeContent}</code>`
      content = content.replace(match[0], replacement)
    }
    
    return {
      type: 'p',
      content,
      props: { className: 'text-gray-300 mb-2' }
    }
  }

  private parseLink(line: string): MarkdownElement {
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g
    let content = line
    let match
    
    while ((match = linkRegex.exec(line)) !== null) {
      const linkText = match[1]
      const linkUrl = match[2]
      const replacement = `<a href="${linkUrl}" target="_blank" rel="noopener noreferrer" class="text-neon-blue hover:text-neon-purple underline">${linkText}</a>`
      content = content.replace(match[0], replacement)
    }
    
    return {
      type: 'p',
      content,
      props: { className: 'text-gray-300 mb-2' }
    }
  }

  private parseImage(line: string): MarkdownElement {
    const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/
    const match = line.match(imageRegex)
    
    if (match) {
      const altText = match[1]
      const imageUrl = match[2]
      
      return {
        type: 'img',
        content: imageUrl,
        props: { 
          alt: altText,
          className: 'max-w-full h-auto rounded-lg my-4'
        }
      }
    }
    
    return {
      type: 'p',
      content: line,
      props: { className: 'text-gray-300 mb-2' }
    }
  }

  private parseFormattedText(line: string): MarkdownElement {
    let content = line
    
    // Bold text **text**
    content = content.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-white">$1</strong>')
    
    // Italic text *text*
    content = content.replace(/\*([^*]+)\*/g, '<em class="italic text-gray-200">$1</em>')
    
    // Strikethrough ~~text~~
    content = content.replace(/~~([^~]+)~~/g, '<del class="line-through text-gray-500">$1</del>')
    
    return {
      type: 'p',
      content,
      props: { className: 'text-gray-300 mb-2' }
    }
  }

  private isMetadataLine(line: string): boolean {
    return line.includes('**Status:**') ||
           line.includes('**Difficulty:**') ||
           line.includes('**Technologies:**') ||
           line.includes('**Category:**') ||
           line.includes('**Actual State:**') ||
           line.includes('**Current State:**') ||
           !!line.match(/^(WIP|DEPRECATED|COMPLETED|ACTIVE|INACTIVE|BETA|ALPHA|STABLE)$/i) ||
           line.includes('aktuell WIP') ||
           line.includes('currently WIP') ||
           line.includes('deprecated') ||
           line.includes('veraltet') ||
           line.includes('completed') ||
           line.includes('fertig') ||
           line.includes('stable') ||
           line.includes('stabil') ||
           line.includes('beta') ||
           line.includes('alpha')
  }

  private extractMetadata(line: string, metadata: ParsedMarkdown['metadata']): void {
    if (!metadata) return
    
    // Status extraction
    if (line.includes('**Status:**')) {
      const statusMatch = line.match(/\*\*Status:\*\*\s*(.+)/i)
      if (statusMatch) {
        metadata.status = statusMatch[1].trim()
      }
    }
    
    if (line.includes('**Difficulty:**')) {
      const difficultyMatch = line.match(/\*\*Difficulty:\*\*\s*(.+)/i)
      if (difficultyMatch) {
        metadata.difficulty = difficultyMatch[1].trim()
      }
    }
    
    if (line.includes('**Actual State:**') || line.includes('**Current State:**')) {
      const stateMatch = line.match(/\*\*(?:Actual|Current)\s+State:\*\*\s*(.+)/i)
      if (stateMatch) {
        metadata.status = stateMatch[1].trim()
      }
    }
    
    if (line.match(/^(WIP|DEPRECATED|COMPLETED|ACTIVE|INACTIVE|BETA|ALPHA|STABLE)$/i)) {
      metadata.status = line.trim().toUpperCase()
    }
    
    if (line.includes('aktuell WIP') || line.includes('currently WIP')) {
      metadata.status = 'WIP'
    } else if (line.includes('deprecated') || line.includes('veraltet')) {
      metadata.status = 'DEPRECATED'
    } else if (line.includes('completed') || line.includes('fertig')) {
      metadata.status = 'COMPLETED'
    } else if (line.includes('stable') || line.includes('stabil')) {
      metadata.status = 'STABLE'
    } else if (line.includes('beta')) {
      metadata.status = 'BETA'
    } else if (line.includes('alpha')) {
      metadata.status = 'ALPHA'
    }
  }

  private generateId(title: string): string {
    return title.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  }
}

// React component renderer
export const renderMarkdownElement = (element: MarkdownElement, key: number): React.ReactNode => {
  switch (element.type) {
    case 'h3':
      return <h3 key={key} className={element.props?.className}>{element.content}</h3>
    case 'h4':
      return <h4 key={key} className={element.props?.className}>{element.content}</h4>
    case 'p':
      return <p key={key} className={element.props?.className} dangerouslySetInnerHTML={{ __html: element.content || '' }} />
    case 'li':
      return <li key={key} className={element.props?.className}>{element.content}</li>
    case 'code':
      return (
        <pre key={key} className={element.props?.className}>
          <code>{element.content}</code>
        </pre>
      )
    case 'blockquote':
      return <blockquote key={key} className={element.props?.className}>{element.content}</blockquote>
    case 'hr':
      return <hr key={key} className={element.props?.className} />
    case 'img':
      return <img key={key} src={element.content} alt={element.props?.alt} className={element.props?.className} />
    case 'br':
      return <br key={key} />
    default:
      return null
  }
}
