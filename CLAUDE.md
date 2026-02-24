# Zavis Landing Pages Development

## Project Overview
AI-native Patient Success Platform landing pages for healthcare organizations.
Stack: React 18, Tailwind CSS 4, Vite, React Router, Radix UI, MUI.

## Image Generation — Zavis Creative Director Skill

All visual asset production for this project uses the **Zavis Creative Director** skill,
which extends the global Nano Banana Pro (Gemini) image generation system with Zavis-specific
brand intelligence.

### Skill Location
```
Zavis Skill For Designing Assets/SKILL.md         — Full skill instructions
Zavis Skill For Designing Assets/references/       — Brand guidelines + API reference
Zavis Skill For Designing Assets/scripts/           — Generation + QA scripts (Python)
```

### When to Activate
Trigger the Zavis Creative Director for ANY visual asset request:
- "generate an image", "create a visual", "make a graphic", "design an asset"
- "hero image", "feature illustration", "social post image", "ad creative"
- Any request involving visual output — even implicit ones like "make the dental page look better"

### How to Use
1. Read `Zavis Skill For Designing Assets/SKILL.md` for full workflow
2. Read `Zavis Skill For Designing Assets/references/brand-guidelines.md` before crafting prompts
3. Generate using: `GEMINI_API_KEY=$(grep GEMINI_API_KEY .env | cut -d= -f2) python "Zavis Skill For Designing Assets/scripts/generate_image.py" --prompt "..." --output assets/<name>.png`
4. QA using: `python "Zavis Skill For Designing Assets/scripts/qa_evaluate.py" --image assets/<name>.png --context "..."`
5. Never ship an image that scores below 3.5 composite or has hard fails

### Quick Generation (Node.js — for simple/fast assets)
```bash
node generate-image.mjs "<prompt>" "<filename>" [model] [aspectRatio]
```

### API Key
The `GEMINI_API_KEY` is in the project `.env` file. Never hardcode it.

## Brand Quick Reference
- **Colors**: Off-White #f8f8f6, Off-Black #1c1c1c, Zavis Green #006828, White #fff
- **Fonts**: Bricolage Grotesque (headings), Geist (body)
- **Tone**: Professional, warm, approachable healthcare — never cold, clinical, or stock-generic
- **Photography**: Natural warm tones, golden hour, real healthcare settings, candid expressions

## Project Conventions
- Assets go in `assets/` directory
- Source code in `src/` (React components in `src/app/`)
- Data files in `src/data/`
- Dev server: `npm run dev`
