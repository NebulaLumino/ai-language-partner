'use client';

import { useState } from 'react';

export default function LanguagePartnerPage() {
  const [language, setLanguage] = useState('Spanish');
  const [level, setLevel] = useState('Intermediate');
  const [goal, setGoal] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'user',
              content: `You are an expert language tutor and conversation partner. Generate a comprehensive language learning session plan.

**Target Language:** ${language}
**Current Level:** ${level}
**Learning Goal:** ${goal || 'General conversational fluency'}

Generate:

## Language Learning Session: ${language}

### Conversation Scenario
**Setting:** [e.g., Ordering at a restaurant, Job interview, Travel at airport]
**Roles:** [Role A and Role B dialogue in ${language}]
**English Translation:** [Side-by-side translation]

### Vocabulary List
| ${language} | English | Example Sentence |
|---|---|---|
| [word] | [translation] | [sentence in ${language}] |

### Grammar Focus
[Key grammar point to practice in this session]

### Key Phrases
- [Common phrase 1] — [usage context]
- [Common phrase 2] — [usage context]

### Practice Exercises
1. [Exercise 1]
2. [Exercise 2]
3. [Exercise 3]

### Common Mistakes to Avoid
- [Mistake 1]
- [Mistake 2]

### Cultural Notes
[Any relevant cultural context for using this language]

Format everything in clean markdown with vocabulary in tables.`
            }
          ],
          max_tokens: 3000,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      setOutput(data.content || data.error || 'Generation failed.');
    } catch (err: unknown) {
      setOutput('Error: ' + String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-block text-5xl mb-4">🌍</div>
          <h1 className="text-4xl font-bold text-teal-400 mb-2">Language Learning Partner</h1>
          <p className="text-gray-400">Generate conversation practice and vocabulary building sessions</p>
        </div>

        <form onSubmit={generate} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Target Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-teal-500/60 focus:border-teal-500 transition"
              >
                {['Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Japanese', 'Korean', 'Mandarin Chinese', 'Arabic', 'Russian', 'Hindi', 'Dutch', 'Swedish', 'Other'].map(lang => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Current Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-teal-500/60 focus:border-teal-500 transition"
              >
                <option value="Beginner">Beginner</option>
                <option value="Elementary">Elementary</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Upper-Intermediate">Upper-Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Learning Goal (optional)</label>
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g., Business conversations, Travel, Academic reading"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/60 focus:border-teal-500 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-teal-600 hover:bg-teal-500 disabled:bg-teal-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition duration-200"
          >
            {loading ? 'Generating Session...' : 'Generate Language Session'}
          </button>
        </form>

        {output && (
          <div className="mt-8 bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-teal-400 mb-4">Language Learning Session</h2>
            <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed bg-gray-950/50 rounded-xl p-4 overflow-x-auto">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
