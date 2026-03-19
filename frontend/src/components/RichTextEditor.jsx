"use client";
import React, { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import { TextStyle } from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import {
  Bold, Italic, Underline as UnderlineIcon,
  AlignLeft, AlignCenter, AlignRight,
  List, ListOrdered, Heading2, Heading3
} from 'lucide-react';

const ToolbarButton = ({ onClick, active, title, children }) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    className={`p-1.5 rounded hover:bg-gray-200 transition
      ${active ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600'}`}
  >
    {children}
  </button>
);

export default function RichTextEditor({ content, onChange }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextStyle,
      Color,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
    ],
    content: content || '<p>Write your email here...</p>',
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    immediatelyRender: false,
  });

  useEffect(() => {
    if (editor && content !== undefined && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  if (!editor) return null;

  const tools = [
    {
      icon: <Bold size={15} />,
      action: () => editor.chain().focus().toggleBold().run(),
      active: editor.isActive('bold'),
      title: 'Bold'
    },
    {
      icon: <Italic size={15} />,
      action: () => editor.chain().focus().toggleItalic().run(),
      active: editor.isActive('italic'),
      title: 'Italic'
    },
    {
      icon: <UnderlineIcon size={15} />,
      action: () => editor.chain().focus().toggleUnderline().run(),
      active: editor.isActive('underline'),
      title: 'Underline'
    },
    {
      icon: <Heading2 size={15} />,
      action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
      active: editor.isActive('heading', { level: 2 }),
      title: 'H2'
    },
    {
      icon: <Heading3 size={15} />,
      action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
      active: editor.isActive('heading', { level: 3 }),
      title: 'H3'
    },
    {
      icon: <List size={15} />,
      action: () => editor.chain().focus().toggleBulletList().run(),
      active: editor.isActive('bulletList'),
      title: 'Bullet List'
    },
    {
      icon: <ListOrdered size={15} />,
      action: () => editor.chain().focus().toggleOrderedList().run(),
      active: editor.isActive('orderedList'),
      title: 'Numbered List'
    },
    {
      icon: <AlignLeft size={15} />,
      action: () => editor.chain().focus().setTextAlign('left').run(),
      active: editor.isActive({ textAlign: 'left' }),
      title: 'Align Left'
    },
    {
      icon: <AlignCenter size={15} />,
      action: () => editor.chain().focus().setTextAlign('center').run(),
      active: editor.isActive({ textAlign: 'center' }),
      title: 'Align Center'
    },
    {
      icon: <AlignRight size={15} />,
      action: () => editor.chain().focus().setTextAlign('right').run(),
      active: editor.isActive({ textAlign: 'right' }),
      title: 'Align Right'
    },
  ];

  return (
    <div className="border rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-indigo-400 bg-white">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-1 p-2 bg-gray-50 border-b">
        {tools.map((tool, i) => (
          <ToolbarButton
            key={i}
            onClick={tool.action}
            active={tool.active}
            title={tool.title}
          >
            {tool.icon}
          </ToolbarButton>
        ))}

        {/* Divider */}
        <div className="w-px bg-gray-300 mx-1" />

        {/* Color Picker */}
        <input
          type="color"
          title="Text Color"
          className="w-7 h-7 rounded cursor-pointer border border-gray-300"
          onChange={e => editor.chain().focus().setColor(e.target.value).run()}
        />
      </div>

      {/* Editor Content */}
      <EditorContent
        editor={editor}
        className="prose prose-sm max-w-none p-4 min-h-[200px] focus:outline-none focus:ring-0"
      />
    </div>
  );
}
