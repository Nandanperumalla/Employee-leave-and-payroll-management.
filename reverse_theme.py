import os
import re

directories = ['frontend/src/pages', 'frontend/src/components']
reverse_replacements = {
    r'bg-\[\#111827\]/60\s+backdrop-blur-md\s+rounded-3xl\s+border\s+border-white/10\s+shadow-\[0_0_30px_rgba\(0,0,0,0\.5\)\]': 'bg-white rounded-lg shadow-md',
    r'bg-\[\#111827\]/60\s+backdrop-blur-md\s+p-6\s+rounded-3xl\s+border\s+border-white/10\s+shadow-\[0_0_30px_rgba\(0,0,0,0\.5\)\]': 'bg-white p-6 rounded-lg shadow',
    r'bg-\[\#111827\]/60\s+backdrop-blur-md\s+rounded-2xl\s+border\s+border-white/10\s+shadow-\[0_0_30px_rgba\(0,0,0,0\.5\)\]': 'bg-white rounded-md shadow',
    r'bg-white/5\s+backdrop-blur-md\s+rounded-2xl\s+border\s+border-white/10': 'bg-white rounded-xl shadow-sm',
    r'text-white\s+drop-shadow-md': 'text-gray-800',
    r'text-white/90': 'text-gray-700',
    r'text-white(?!\/)': 'text-gray-900',  
    r'text-gray-400': 'text-gray-500',
    r'bg-white/5(?!\s+backdrop)': 'bg-gray-50',
    r'bg-white/10': 'bg-gray-100',
    r'border-white/10': 'border-gray-200',
    r'divide-white/10': 'divide-gray-200',
    r'hover:bg-white/\[0\.02\]': 'hover:bg-gray-50',
    r'hover:bg-white/10': 'hover:bg-gray-100',
    r'focus:ring-cyan-500/50\s+focus:border-cyan-500': 'focus:ring-blue-500',
    r'text-cyan-400': 'text-blue-600',
    r'hover:text-cyan-300': 'hover:text-blue-900',
    r'text-cyan-300': 'text-blue-800',
    r'text-cyan-200': 'text-blue-900',
    r'bg-cyan-500/20\s+text-cyan-200': 'bg-blue-100',
    r'text-green-300': 'text-green-800',
    r'bg-green-500/20\s+text-green-200': 'bg-green-100',
    r'text-yellow-300': 'text-yellow-800',
    r'bg-yellow-500/20\s+text-yellow-200': 'bg-yellow-100',
    r'text-red-300': 'text-red-800',
    r'bg-red-500/20\s+text-red-200': 'bg-red-100',
    r'text-purple-300': 'text-purple-800',
    r'bg-purple-500/20\s+text-purple-200': 'bg-purple-100',
    r'bg-white/5\s+border\s+border-gray-200\s+rounded-xl\s+text-gray-900\s+placeholder-gray-500': 'border rounded-md',
    r'bg-white/5\s+border\s+border-white/10\s+rounded-xl\s+text-gray-900\s+placeholder-gray-500': 'border rounded-md'
}

files = []
for directory in directories:
    for root, _, filenames in os.walk(directory):
        for filename in filenames:
            if filename.endswith('.jsx') and filename not in ['Login.jsx', 'AppLayout.jsx']:
                files.append(os.path.join(root, filename))

for file in files:
    with open(file, 'r') as f:
        content = f.read()
    
    new_content = content
    for pattern, replacement in reverse_replacements.items():
        if replacement.startswith('text-gray') or replacement.startswith('bg-gray'):
            # Only exact word bounds where appropriate, or raw sub for text-white
            if pattern == r'text-white(?!\/)':
                new_content = re.sub(r'\btext-white\b(?!\/)', replacement, new_content)
            else:
                new_content = re.sub(pattern, replacement, new_content)
        else:
            new_content = re.sub(pattern, replacement, new_content)

    if new_content != content:
        with open(file, 'w') as f:
            f.write(new_content)
        print(f"Reverted {file}")

print("Done reversing classes.")
