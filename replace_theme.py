import os
import glob
import re

directories = ['frontend/src/pages', 'frontend/src/components']
replacements = {
    r'bg-white\s+rounded-lg\s+shadow-md': 'bg-[#111827]/60 backdrop-blur-md rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]',
    r'bg-white\s+rounded-lg\s+shadow': 'bg-[#111827]/60 backdrop-blur-md rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]',
    r'bg-white\s+rounded-xl\s+shadow-sm': 'bg-white/5 backdrop-blur-md rounded-2xl border border-white/10',
    r'bg-white\s+rounded-xl\s+shadow': 'bg-[#111827]/60 backdrop-blur-md rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]',
    r'bg-white\s+p-6\s+rounded-lg\s+shadow': 'bg-[#111827]/60 backdrop-blur-md p-6 rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]',
    r'bg-white\s+shadow\s+rounded-lg': 'bg-[#111827]/60 backdrop-blur-md rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]',
    r'bg-white\s+shadow-md\s+rounded-lg': 'bg-[#111827]/60 backdrop-blur-md rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]',
    r'bg-white\s+rounded-md\s+shadow': 'bg-[#111827]/60 backdrop-blur-md rounded-2xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]',
    r'bg-white': 'bg-[#111827]/60 backdrop-blur-md', # fallback
    r'text-gray-900': 'text-white',
    r'text-gray-800': 'text-white drop-shadow-md',
    r'text-gray-700': 'text-white/90',
    r'text-gray-600': 'text-gray-400',
    r'text-gray-500': 'text-gray-400',
    r'bg-gray-50': 'bg-white/5',
    r'bg-gray-100': 'bg-white/10',
    r'border-gray-200': 'border-white/10',
    r'border-gray-300': 'border-white/10',
    r'divide-gray-200': 'divide-white/10',
    r'hover:bg-gray-50': 'hover:bg-white/[0.02]',
    r'hover:bg-gray-100': 'hover:bg-white/10',
    r'focus:ring-blue-500': 'focus:ring-cyan-500/50 focus:border-cyan-500',
    r'text-blue-600': 'text-cyan-400',
    r'hover:text-blue-900': 'hover:text-cyan-300',
    r'text-blue-800': 'text-cyan-300',
    r'text-blue-900': 'text-cyan-200',
    r'bg-blue-100': 'bg-cyan-500/20 text-cyan-200',
    r'text-green-800': 'text-green-300',
    r'bg-green-100': 'bg-green-500/20 text-green-200',
    r'text-yellow-800': 'text-yellow-300',
    r'bg-yellow-100': 'bg-yellow-500/20 text-yellow-200',
    r'text-red-800': 'text-red-300',
    r'bg-red-100': 'bg-red-500/20 text-red-200',
    r'text-purple-800': 'text-purple-300',
    r'bg-purple-100': 'bg-purple-500/20 text-purple-200',
    # Forms and inputs special fallback fix:
    r'border\s+border-white/10\s+rounded-md': 'bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500', 
    r'border\s+rounded-md': 'bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500'
}

files = []
for directory in directories:
    for root, _, filenames in os.walk(directory):
        for filename in filenames:
            if filename.endswith('.jsx') and filename != 'Login.jsx' and filename != 'AppLayout.jsx':
                files.append(os.path.join(root, filename))

for file in files:
    with open(file, 'r') as f:
        content = f.read()
    
    new_content = content
    for pattern, replacement in replacements.items():
        # Only replace word boundaries for grey text to avoid breaking other classes
        if 'text-gray' in pattern or 'bg-gray' in pattern:
            new_content = re.sub(r'\b' + pattern + r'\b', replacement, new_content)
        elif pattern == r'bg-white':
            new_content = re.sub(r'\bbg-white\b(?!\/)', replacement, new_content) # ignore bg-white/5
        else:
            new_content = re.sub(pattern, replacement, new_content)
            
    if new_content != content:
        with open(file, 'w') as f:
            f.write(new_content)
        print(f"Updated {file}")

print("Done replacing classes.")
