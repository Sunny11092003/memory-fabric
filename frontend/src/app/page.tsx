'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [memories, setMemories] = useState([]);

  async function loadMemories() {
    const res = await fetch('https://verbose-space-guide-p5w6vvqvxxrhrjxq-8080.app.github.dev/memories');
    const data = await res.json();
    setMemories(data);
  }

  async function saveMemory() {
    await fetch('https://verbose-space-guide-p5w6vvqvxxrhrjxq-8080.app.github.dev/memories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    });

    setTitle('');
    setContent('');
    loadMemories();
  }

  useEffect(() => {
    loadMemories();
  }, []);

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Memory Fabric</h1>

      <input
        className="w-full border p-3 rounded mb-3"
        placeholder="Memory title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full border p-3 rounded mb-3"
        rows={5}
        placeholder="Write your memory..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        onClick={saveMemory}
        className="bg-black text-white px-5 py-2 rounded"
      >
        Save Memory
      </button>

      <h2 className="text-xl font-semibold mt-8 mb-3">Stored Memories</h2>

      {memories.map((m: any, i) => (
        <div key={i} className="border rounded p-4 mb-3">
          <h3 className="font-bold">{m.title}</h3>
          <p>{m.content}</p>
        </div>
      ))}
    </main>
  );
}