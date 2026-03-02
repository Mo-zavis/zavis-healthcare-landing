# Zavis — The Patient Journey
## Video Direction Script for Remotion

---

### Technical Specifications

| Property | Value |
|---|---|
| **Resolution** | 1920 x 1080 (16:9 landscape) |
| **FPS** | 30 |
| **Total Duration** | ~90 seconds (2700 frames) |
| **Heading Font** | Bricolage Grotesque (Google Fonts — weights: 600, 700) |
| **Body Font** | Geist (local font — weights: 400, 500) |
| **Background** | `#f8f8f6` (off-white) throughout, except dark sections |
| **Primary Text** | `#1c1c1c` (off-black) |
| **Accent** | `#006828` (Zavis Green) |
| **Secondary Text** | `rgba(0,0,0,0.5)` |
| **Card Background** | `#ffffff` |
| **Dark Sections** | `#1c1c1c` background, `#ffffff` text |

### Architecture Notes (Remotion)

- Use `<TransitionSeries>` as the top-level wrapper for all scenes. Each scene is a `<TransitionSeries.Sequence>`.
- Transitions between scenes: alternate between `fade` (15 frames) and `slide({direction: 'from-right'})` (20 frames) for variety. Use `springTiming` with `{damping: 200}` for smooth, professional motion.
- All animations driven by `useCurrentFrame()` + `spring()` / `interpolate()`. Zero CSS transitions or Tailwind animate classes.
- Premount every `<Sequence>` with `premountFor={1 * fps}`.
- Use `<Img>` from `remotion` for all images, `staticFile()` for local assets.
- Load fonts via `@remotion/google-fonts/BricolageGrotesque` and `@remotion/fonts` for local Geist.
- Parametrize with Zod schema: `brandColor`, `ctaText`, `clinicName` (optional customization for clients).

---

## SCENE 0 — COLD OPEN / THE PROBLEM
**Duration**: 5 seconds (150 frames)
**Background**: `#f8f8f6`

### Visual Direction

The screen starts completely empty — just the off-white background. After a 0.3s pause (9 frames), text elements stagger in from below.

### Animation Choreography

| Element | Enter Frame | Animation | Duration |
|---|---|---|---|
| Line 1 text | Frame 9 | `spring` slide up (y: 40 → 0) + fade in (opacity: 0 → 1) | ~20 frames |
| Line 2 text | Frame 24 | Same spring slide-up, 15-frame stagger | ~20 frames |
| Line 3 text | Frame 39 | Same spring slide-up | ~20 frames |
| Red X icons | Frame 54 | `spring` scale (0 → 1) with `{damping: 12}` — slight bounce | ~15 frames |
| All elements | Frame 120 | Fade out together (opacity: 1 → 0) over 20 frames | 20 frames |

### Exact Text Content

Three lines, centered on screen, stacked vertically with `gap-6`:

```
❌  Missed calls. Lost leads.
❌  Patients ghosting after one visit.
❌  No idea which ad actually brought them in.
```

- Font: Geist Medium (500), 36px, `#1c1c1c`
- The ❌ icons are not emoji — they are small red circles (`#d4183d`, 10px) or custom SVG X marks that `spring` scale in
- Each line is its own `<Sequence>` for staggered entry with `layout="none"`

### Mood
Stark. Clean. Just text on the bare background. The emptiness IS the point — this is the "before" state. No decorations, no polish.

---

**TRANSITION → Scene 1**: `fade` over 15 frames with `linearTiming`

---

## SCENE 1 — THE PROMISE
**Duration**: 5 seconds (150 frames)
**Background**: `#1c1c1c` (dark)

### Visual Direction

Hard contrast shift. The screen is now dark. The Zavis logo appears at center, then the tagline types out below it.

### Animation Choreography

| Element | Enter Frame | Animation | Duration |
|---|---|---|---|
| Zavis logo (white) | Frame 0 | `spring` scale (0.8 → 1) + opacity (0 → 1), `{damping: 200}` — smooth, no bounce | 25 frames |
| Green underline | Frame 25 | Width grows from 0% to 100% beneath the logo, `interpolate` with `Easing.out(Easing.quad)` | 20 frames |
| Tagline text | Frame 45 | Typewriter effect, character by character, 2 chars/frame | ~45 frames |
| Subtitle | Frame 100 | `spring` fade-in, `{damping: 200}` | 20 frames |

### Exact Text Content

**Logo**: Zavis wordmark in white, centered, ~80px height. Loaded via `<Img src={staticFile('zavis-logo-white.svg')} />`

**Green underline**: A `<div>` with `background: #006828`, height 3px, animating width via `interpolate`.

**Tagline** (typewriter):
```
What if every patient touchpoint just... worked?
```
- Font: Bricolage Grotesque 600, 44px, `#ffffff`
- Typewriter: Use string slicing `text.slice(0, charsVisible)` where `charsVisible = Math.floor(frame * 2)`. Include a blinking cursor `|` that blinks every 15 frames.

**Subtitle** (fade-in):
```
From first ad click to loyal patient — powered by Zavis.
```
- Font: Geist 400, 20px, `rgba(255,255,255,0.6)`
- Centered below tagline with `mt-6`

---

**TRANSITION → Scene 2**: `slide({direction: 'from-right'})` over 20 frames with `springTiming({config: {damping: 200}})`

---

## SCENE 2 — AD DISPLAY & CLICK
**Duration**: 8 seconds (240 frames)
**Background**: `#f8f8f6`

### Visual Direction

Split layout. Left 55% is the narrative context (text + step indicator). Right 45% shows a mockup of a phone screen displaying a social media ad.

### Layout Structure

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│  ┌─ LEFT (55%) ──────────┐  ┌─ RIGHT (45%) ──────┐ │
│  │                        │  │                     │ │
│  │  STEP 1                │  │   ┌─────────────┐   │ │
│  │  ● ○ ○ ○ ○ ○ ○ ○      │  │   │  PHONE      │   │ │
│  │                        │  │   │  MOCKUP      │   │ │
│  │  The Ad That           │  │   │             │   │ │
│  │  Finds Them            │  │   │  [Instagram │   │ │
│  │                        │  │   │   ad card]  │   │ │
│  │  Your patient sees a   │  │   │             │   │ │
│  │  targeted Instagram    │  │   │             │   │ │
│  │  ad for teeth          │  │   └─────────────┘   │ │
│  │  whitening...          │  │                     │ │
│  │                        │  │                     │ │
│  └────────────────────────┘  └─────────────────────┘ │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Animation Choreography

| Element | Enter Frame | Animation | Duration |
|---|---|---|---|
| Step indicator "STEP 1" | Frame 0 | `spring` fade-in + slide from left (x: -30 → 0) | 20 frames |
| Progress dots (first filled) | Frame 10 | First dot scales in green, rest gray | 15 frames |
| Heading | Frame 20 | `spring` slide up (y: 30 → 0) + opacity | 20 frames |
| Description | Frame 40 | `spring` fade-in | 20 frames |
| Phone mockup | Frame 15 | `spring` slide from right (x: 60 → 0) + slight rotation (3° → 0°) | 30 frames |
| Ad card inside phone | Frame 45 | `spring` scale (0.9 → 1) + opacity | 20 frames |
| Tap ripple on "Book Now" | Frame 140 | Expanding circle animation (scale 0 → 1, opacity 1 → 0) | 30 frames |
| Cursor/finger icon | Frame 120 | Moves toward "Book Now" button, `interpolate` with `Easing.inOut(Easing.quad)` | 20 frames |

### Exact Text Content

**Step label**: `STEP 1` — Geist 500, 13px, `#006828`, uppercase, letter-spacing 2px

**Progress dots**: 8 dots in a row (representing 8 journey steps). Dot 1 is filled `#006828`, rest are `rgba(0,0,0,0.15)`. Each dot is 8px circle with 12px gap.

**Heading**:
```
The Ad That Finds Them
```
- Bricolage Grotesque 700, 48px, `#1c1c1c`
- "Finds Them" wrapped in `<span style={{color: '#006828'}}>` for green accent

**Description**:
```
Your future patient is scrolling Instagram. They see a targeted ad for teeth whitening at a clinic near them. One tap — and Zavis takes it from here.
```
- Geist 400, 18px, `rgba(0,0,0,0.55)`, line-height 1.7, max-width 480px

### Phone Mockup Details

- White rounded rectangle (`border-radius: 40px`, `background: #ffffff`, subtle `box-shadow`) representing an iPhone frame
- Inside: An Instagram-style ad card showing a dental clinic image (use `staticFile('ad-dental-smile.png')`)
- Ad card has: clinic logo placeholder, "Sponsored" tag, image, caption "Get your brightest smile — Book today", and a green "Book Now" button (`#006828`)
- The phone has a slight 2° perspective tilt that `spring` animates to 0°

---

**TRANSITION → Scene 3**: `fade` over 15 frames

---

## SCENE 3 — AUTO LEAD CAPTURE
**Duration**: 8 seconds (240 frames)
**Background**: `#f8f8f6`

### Visual Direction

Same split layout but now the right side shows the Zavis CRM interface. The phone is replaced by a CRM dashboard mockup showing a lead being auto-captured.

### Animation Choreography

| Element | Enter Frame | Animation | Duration |
|---|---|---|---|
| Step indicator "STEP 2" | Frame 0 | `spring` fade-in + slide from left | 20 frames |
| Progress dots (2 filled) | Frame 10 | Second dot fills to green, `spring` scale | 15 frames |
| Heading | Frame 20 | `spring` slide-up | 20 frames |
| Description | Frame 40 | `spring` fade-in | 20 frames |
| CRM panel (right) | Frame 15 | `spring` slide from right | 25 frames |
| New lead notification | Frame 60 | Slides down from top of CRM panel (y: -40 → 0), with a subtle green pulse glow | 20 frames |
| Lead card populates | Frame 80 | Fields fill in one by one (name, source, phone) — staggered fade-in, 10 frames apart | 30 frames |
| "Instagram Ad" source tag | Frame 110 | `spring` scale with slight bounce `{damping: 12}` | 15 frames |
| Attribution line appears | Frame 130 | Fade-in below the lead card | 20 frames |

### Exact Text Content

**Step label**: `STEP 2`

**Heading**:
```
Captured Before They Forget
```
- "Before" in green accent

**Description**:
```
The moment they tap that ad, Zavis auto-captures the lead. Name, source, channel — logged instantly in your CRM with full attribution. No form fills. No manual entry. No lead left behind.
```

### CRM Mockup Details

- White card with subtle border (`border: 1px solid rgba(0,0,0,0.06)`, `border-radius: 16px`)
- Header bar: "New Lead" with a green notification badge pulsing
- Lead card fields that appear one by one:
  - **Name**: "Sarah Ahmed" (fade-in)
  - **Phone**: "+971 50 XXX XXXX" (fade-in, 10-frame delay)
  - **Source**: Green badge "Instagram Ad" (spring scale-in, 10-frame delay)
  - **Campaign**: "Teeth Whitening — Q1" (fade-in, 10-frame delay)
  - **Status**: Green dot + "New Lead" (fade-in)
- Attribution line at bottom: `Ad Spend → Lead Captured → 0.4s` with a small check icon

---

**TRANSITION → Scene 4**: `slide({direction: 'from-right'})` over 20 frames

---

## SCENE 4 — AI CHAT AGENT ENGAGES
**Duration**: 10 seconds (300 frames)
**Background**: `#f8f8f6`

### Visual Direction

This is the longest scene because it shows a live chat conversation. The right side now shows a WhatsApp-style chat interface. Messages appear in real-time with typing indicators.

### Layout

Same split layout. Right side is now a WhatsApp-style chat window.

### Animation Choreography

| Element | Enter Frame | Animation | Duration |
|---|---|---|---|
| Step indicator "STEP 3" | Frame 0 | Standard entry | 20 frames |
| Progress dots (3 filled) | Frame 10 | Third dot fills | 15 frames |
| Heading + Description | Frame 20–50 | Standard stagger | 30 frames |
| Chat window | Frame 15 | `spring` slide from right | 25 frames |
| Patient message 1 | Frame 60 | Slides up from bottom of chat (y: 20 → 0), `spring` | 15 frames |
| Typing indicator | Frame 85 | Three bouncing dots fade-in | 20 frames |
| AI response 1 | Frame 110 | Slides up, typing indicator fades out simultaneously | 15 frames |
| Patient message 2 | Frame 150 | Slides up | 15 frames |
| Typing indicator | Frame 170 | Three bouncing dots | 15 frames |
| AI response 2 (with booking link) | Frame 195 | Slides up | 15 frames |
| "Zavis AI" badge | Frame 215 | Small badge `spring` fades in below the chat | 15 frames |

### Typing Indicator Animation

Three dots (`●`) that bounce in sequence. Use staggered `spring` animations:
```
Dot 1: spring(frame, fps, {delay: 0})
Dot 2: spring(frame, fps, {delay: 4})
Dot 3: spring(frame, fps, {delay: 8})
```
Each dot translates Y between 0 and -6px in a loop. Use `Math.sin(frame * 0.3) * 4` for continuous bounce since this is a short-lived indicator (modular frame-based sine wave, not CSS animation).

### Exact Text Content

**Step label**: `STEP 3`

**Heading**:
```
AI That Speaks Their Language
```
- "Their Language" in green

**Description**:
```
Within seconds, Zavis AI greets the patient on WhatsApp. It answers questions, shares pricing, and books appointments — in English or Arabic. No wait times. No missed conversations.
```

### Chat Messages (exact copy)

**Patient** (right-aligned, green bubble `#006828`, white text):
```
Hi, I saw your teeth whitening offer. How much does it cost?
```

**Zavis AI** (left-aligned, white bubble, dark text):
```
Hi Sarah! 😊 Our teeth whitening starts at AED 999. We have a special this month — AED 799 with a free consultation. Would you like to book a slot?
```

**Patient**:
```
Yes! Do you have anything this Thursday?
```

**Zavis AI**:
```
Let me check... ✅ Dr. Fatima has openings at 10:00 AM and 2:30 PM this Thursday. Which works better for you?

📅 Tap to book instantly
```
The "Tap to book instantly" line is styled as a clickable green link/button within the chat bubble.

**Badge below chat**: Small pill — `Powered by Zavis AI` — Geist 400, 12px, `rgba(0,0,0,0.4)`, with the Zavis icon

---

**TRANSITION → Scene 5**: `fade` over 15 frames

---

## SCENE 5 — AUTO APPOINTMENT BOOKING
**Duration**: 8 seconds (240 frames)
**Background**: `#f8f8f6`

### Visual Direction

Right side transforms into a booking confirmation view. A calendar/schedule interface shows the appointment being locked in, with EMR sync visualized.

### Animation Choreography

| Element | Enter Frame | Animation | Duration |
|---|---|---|---|
| Step indicator "STEP 4" | Frame 0 | Standard entry | 20 frames |
| Progress dots (4 filled) | Frame 10 | Fourth dot fills | 15 frames |
| Heading + Description | Frame 20–50 | Standard stagger | 30 frames |
| Calendar view (right) | Frame 15 | `spring` slide from right | 25 frames |
| Thursday cell highlights | Frame 50 | Background color transitions from white to `rgba(0,104,40,0.08)` | 15 frames |
| Time slot "2:30 PM" pulses | Frame 65 | `spring` scale (1 → 1.05 → 1) with green border appearing | 20 frames |
| Confirmation card | Frame 90 | Slides up over calendar (`spring` y: 30 → 0) — like a card stacking | 25 frames |
| Check icon | Frame 115 | `spring` scale with bounce `{damping: 10}` — satisfying pop | 20 frames |
| EMR sync indicator | Frame 140 | A small "Synced to EMR ✓" pill slides in from right | 20 frames |
| MRN number appears | Frame 165 | Typewriter effect: "MRN: 0042891" | 20 frames |

### Exact Text Content

**Step label**: `STEP 4`

**Heading**:
```
Booked in Seconds, Not Phone Calls
```
- "Seconds" in green

**Description**:
```
The patient picks a time, and Zavis books it directly into your EMR. Two-way sync. MRN matching. The appointment exists in your system before your front desk even knows.
```

### Confirmation Card Content
- White card with green left border (4px solid `#006828`)
- Large green checkmark icon at top
- **"Appointment Confirmed"** — Bricolage Grotesque 600, 24px
- Dr. Fatima Al-Rashid — Geist 400, 16px, `rgba(0,0,0,0.5)`
- Thursday, Feb 27 · 2:30 PM
- Teeth Whitening Consultation
- **MRN**: 0042891 (typewriter effect)
- **EMR Status**: `Synced ✓` in green pill badge

---

**TRANSITION → Scene 6**: `slide({direction: 'from-right'})` over 20 frames

---

## SCENE 6 — PRE-VISIT AUTOMATION
**Duration**: 7 seconds (210 frames)
**Background**: `#f8f8f6`

### Visual Direction

Right side shows a timeline/vertical flow of automated messages being sent. Think of it as a vertical sequence of notification cards cascading down.

### Animation Choreography

| Element | Enter Frame | Animation | Duration |
|---|---|---|---|
| Step indicator "STEP 5" | Frame 0 | Standard entry | 20 frames |
| Progress dots (5 filled) | Frame 10 | Fifth dot fills | 15 frames |
| Heading + Description | Frame 20–50 | Standard stagger | 30 frames |
| Timeline line (vertical) | Frame 30 | Height grows from 0 to full, `interpolate` with `Easing.out(Easing.quad)` | 60 frames |
| Notification 1: "48h reminder" | Frame 50 | `spring` slide from right + fade | 20 frames |
| Notification 2: "24h prep instructions" | Frame 80 | Same, staggered | 20 frames |
| Notification 3: "2h final reminder" | Frame 110 | Same, staggered | 20 frames |
| "All automated" badge | Frame 150 | `spring` fade-in at bottom | 15 frames |

### Exact Text Content

**Step label**: `STEP 5`

**Heading**:
```
Prep Without Lifting a Finger
```
- "Without Lifting a Finger" in green

**Description**:
```
Zavis handles everything before the visit. Reminders, prep instructions, directions to the clinic — all sent automatically on WhatsApp. Your no-show rate drops. Your team focuses on care, not calls.
```

### Notification Cards (top to bottom)

Each card: white background, `border-radius: 12px`, subtle shadow, small WhatsApp icon in corner

**Card 1** — green dot on timeline, timestamp "48 hours before"
```
📅  Reminder: Your teeth whitening appointment is in 2 days.
     Thursday, Feb 27 at 2:30 PM with Dr. Fatima.
```

**Card 2** — green dot, timestamp "24 hours before"
```
📋  Prep instructions: Please avoid coffee and tea for 24 hours
     before your appointment. Here's what to expect →
```

**Card 3** — green dot, timestamp "2 hours before"
```
📍  Almost time! Your appointment is at 2:30 PM today.
     📍 Smile Dental Clinic, JBR Walk, Dubai
     See you soon, Sarah!
```

**Badge at bottom**: Pill shape — `✓ All automated · Zero manual effort` — Geist 400, 13px

---

**TRANSITION → Scene 7**: `fade` over 15 frames

---

## SCENE 7 — THE VISIT (BRIEF)
**Duration**: 4 seconds (120 frames)
**Background**: `#f8f8f6`

### Visual Direction

This is intentionally minimal — a visual "breath" in the video. We're not showing the medical visit itself (that's the clinic's domain). Instead, a simple, elegant center card indicates the visit is happening.

### Animation Choreography

| Element | Enter Frame | Animation | Duration |
|---|---|---|---|
| Center card | Frame 0 | `spring` scale (0.9 → 1) + opacity, `{damping: 200}` | 30 frames |
| Stethoscope icon | Frame 15 | `spring` scale with gentle bounce | 20 frames |
| Text elements | Frame 30 | Staggered fade-in | 20 frames |
| Green pulse ring | Frame 0–120 | Continuous pulsing ring around icon: `scale(1 → 1.3)` + `opacity(0.4 → 0)`, loops every 45 frames | Continuous |

### Visual Content

A single white card, centered, 500px wide, `border-radius: 24px`, with gentle shadow:

```
    🩺

  The Visit Happens

  While Dr. Fatima takes care of Sarah,
  Zavis is already preparing what comes next.
```

- Stethoscope icon: SVG, `#006828`, 48px, centered
- Heading: Bricolage Grotesque 600, 32px, `#1c1c1c`
- Subtext: Geist 400, 16px, `rgba(0,0,0,0.5)`, centered, max-width 320px

### Pulsing Ring
Use `Math.sin()` with frame to create a continuous, gentle pulse around the stethoscope icon. A circle that expands and fades repeatedly:
```
scale: 1 + Math.sin(frame * 0.08) * 0.15
opacity: 0.3 + Math.sin(frame * 0.08) * 0.15
```

---

**TRANSITION → Scene 8**: `slide({direction: 'from-right'})` over 20 frames

---

## SCENE 8 — AUTO PAYMENTS
**Duration**: 7 seconds (210 frames)
**Background**: `#f8f8f6`

### Visual Direction

Back to split layout. Right side shows an in-chat payment flow — a payment link sent via WhatsApp, the patient taps, payment confirmed.

### Animation Choreography

| Element | Enter Frame | Animation | Duration |
|---|---|---|---|
| Step indicator "STEP 6" | Frame 0 | Standard entry | 20 frames |
| Progress dots (6 filled) | Frame 10 | Sixth dot fills | 15 frames |
| Heading + Description | Frame 20–50 | Standard stagger | 30 frames |
| Chat window (right) | Frame 15 | `spring` slide from right | 25 frames |
| Payment message from clinic | Frame 50 | Chat bubble slides up | 15 frames |
| Payment card (in-chat) | Frame 75 | `spring` scale (0.95 → 1) within the chat bubble — a rich card with amount | 20 frames |
| Tap animation on "Pay Now" | Frame 120 | Ripple effect | 20 frames |
| Payment confirmation | Frame 150 | Green check + "Payment Received" replaces the "Pay Now" button, `spring` | 20 frames |
| EMR invoice sync | Frame 175 | Small indicator: "Invoice #2891 → EMR ✓" slides in | 20 frames |

### Exact Text Content

**Step label**: `STEP 6`

**Heading**:
```
Paid Before They Leave the Clinic
```
- "Before" in green

**Description**:
```
Right after the visit, a payment link arrives on WhatsApp. One tap to pay. The invoice auto-syncs to your EMR. No front-desk bottleneck. No "we'll send the bill later." Revenue collected, instantly.
```

### Chat Messages

**Clinic message** (left-aligned, white bubble):
```
Hi Sarah! Here's your invoice for today's visit:
```

**Payment card** (embedded rich card in chat):
- White card inside the chat with rounded corners
- **Smile Dental Clinic** (bold, 16px)
- Teeth Whitening Treatment
- **AED 799.00** — Bricolage Grotesque 700, 28px, `#1c1c1c`
- Green button: **"Pay Now →"** (`#006828` background, white text)
- After tap animation, button transforms to: **"✓ Payment Received"** (same green, white text)

**Confirmation bubble** (new bubble below):
```
✅ Payment of AED 799 received. Thank you, Sarah!
Your receipt has been saved to your profile.
```

---

**TRANSITION → Scene 9**: `fade` over 15 frames

---

## SCENE 9 — POST-CARE COMMUNICATION
**Duration**: 7 seconds (210 frames)
**Background**: `#f8f8f6`

### Visual Direction

Right side shows a cascading series of aftercare messages over a compressed timeline (day 1, day 3, day 7). Similar to the pre-visit scene but with a different timeline feel — showing the passage of days.

### Animation Choreography

| Element | Enter Frame | Animation | Duration |
|---|---|---|---|
| Step indicator "STEP 7" | Frame 0 | Standard entry | 20 frames |
| Progress dots (7 filled) | Frame 10 | Seventh dot fills | 15 frames |
| Heading + Description | Frame 20–50 | Standard stagger | 30 frames |
| Horizontal timeline | Frame 30 | Width grows left to right, `interpolate` with `Easing.out(Easing.quad)` | 80 frames |
| Day 1 card | Frame 55 | Drops down from timeline point (`spring` y: -20 → 0) | 20 frames |
| Day 3 card | Frame 85 | Same, staggered | 20 frames |
| Day 7 card | Frame 115 | Same, staggered | 20 frames |
| NPS score bubble | Frame 150 | `spring` scale with bounce from Day 7 card | 20 frames |

### Exact Text Content

**Step label**: `STEP 7`

**Heading**:
```
Care Doesn't End at the Door
```
- "Doesn't End" in green

**Description**:
```
Zavis automatically follows up after every visit. Aftercare instructions, check-in messages, and satisfaction surveys — all personalized, all timed perfectly. Patients feel cared for. You build lasting loyalty.
```

### Timeline Cards

Horizontal timeline with 3 nodes. Each node has a green dot, a day label above, and a card below.

**Day 1 card**:
```
🦷 Aftercare Tips
"Avoid hot drinks for 24 hours.
Use the sensitivity gel provided.
Call us if you have any concerns!"
```

**Day 3 card**:
```
💬 Check-in
"Hi Sarah, how's your smile feeling?
Any sensitivity? We're here if you
need anything."
```

**Day 7 card**:
```
⭐ Feedback
"We'd love to hear about your
experience! Rate your visit:"
★ ★ ★ ★ ★
```

**NPS bubble**: A circular badge emerging from the Day 7 card — shows `⭐ 4.8` with "NPS Score" underneath. This represents the collected feedback flowing back into analytics.

---

**TRANSITION → Scene 10**: `slide({direction: 'from-right'})` over 20 frames

---

## SCENE 10 — RE-ENGAGEMENT & REVISITS
**Duration**: 7 seconds (210 frames)
**Background**: `#f8f8f6`

### Visual Direction

Right side shows a campaign/broadcast being sent and the patient lifecycle coming full circle. A visual loop or circular diagram indicates the cyclical nature.

### Animation Choreography

| Element | Enter Frame | Animation | Duration |
|---|---|---|---|
| Step indicator "STEP 8" | Frame 0 | Standard entry | 20 frames |
| Progress dots (ALL 8 filled) | Frame 10 | Final dot fills — then all dots pulse green simultaneously once | 20 frames |
| Heading + Description | Frame 20–50 | Standard stagger | 30 frames |
| Circular journey diagram | Frame 30 | SVG path draws itself (stroke-dashoffset animation) — a circle with 8 nodes | 60 frames |
| Campaign card | Frame 70 | `spring` slides in from right over the diagram | 25 frames |
| Re-booking notification | Frame 120 | Pops in (`spring` scale with bounce) over the campaign card | 20 frames |
| "Lifetime Value" counter | Frame 155 | Number counts up from 0 to "3,200" — `interpolate` over 30 frames | 30 frames |

### Exact Text Content

**Step label**: `STEP 8`

**Heading**:
```
They Come Back. Automatically.
```
- "Automatically" in green

**Description**:
```
Three months later, Zavis sends a personalized campaign. A cleaning reminder. A seasonal offer. Sarah books again — and the beautiful cycle continues. One platform. Every touchpoint. Forever.
```

### Circular Journey Diagram

An SVG circle (think clock face) with 8 nodes placed evenly around it, each representing a step. The circle path draws itself using `stroke-dashoffset` animation driven by `interpolate`. As each node is reached, it pops green.

Node labels (clockwise from top): Ad → Lead → Chat → Book → Visit → Pay → Care → Return

### Campaign Card
- White card overlaying part of the diagram
- **"6-Month Checkup Reminder"** campaign title
- Audience: "Patients — Last visit 90+ days"
- Channel: WhatsApp icon + "WhatsApp Broadcast"
- Sent to: 847 patients
- Open rate: 94%
- Re-bookings: 312

### Re-booking Notification
A toast-style notification: `"Sarah Ahmed booked a dental cleaning — Feb 27"` with a green check

### Lifetime Value Counter
Large number that counts up:
- **AED 3,200** — Bricolage Grotesque 700, 56px, `#006828`
- "Patient Lifetime Value" — Geist 400, 14px, `rgba(0,0,0,0.5)`

---

**TRANSITION → Scene 11**: `fade` over 20 frames (slightly longer for dramatic effect)

---

## SCENE 11 — FULL ATTRIBUTION / THE BIG PICTURE
**Duration**: 8 seconds (240 frames)
**Background**: `#1c1c1c` (dark)

### Visual Direction

A full-width data visualization scene. This is the "wow" moment — showing the complete attribution chain from ad spend to revenue, all tracked in one place.

### Animation Choreography

| Element | Enter Frame | Animation | Duration |
|---|---|---|---|
| Heading | Frame 0 | `spring` slide-up + fade-in | 25 frames |
| Subtitle | Frame 20 | `spring` fade-in | 20 frames |
| Attribution chain | Frame 45 | Horizontal flow chart draws left-to-right, nodes appear sequentially | 90 frames |
| Connecting lines | Frame 45–135 | Lines draw between nodes as each appears (`stroke-dashoffset`) | Synchronized with nodes |
| Metric cards (bottom) | Frame 140 | Staggered `spring` slide-up, 3 cards, 15-frame stagger | 45 frames total |
| Revenue number | Frame 200 | Counts up with `interpolate`, final number pulses green once | 30 frames |

### Exact Text Content

**Heading**:
```
From Ad Dollar to Revenue Dollar. Tracked.
```
- Bricolage Grotesque 700, 44px, `#ffffff`
- "Tracked." on a new visual beat — slightly delayed (10 frames after the rest)
- "Tracked." in `#006828` (green)

**Subtitle**:
```
Full closed-loop attribution. No guesswork. No spreadsheets.
```
- Geist 400, 18px, `rgba(255,255,255,0.5)`

### Attribution Chain (horizontal flow)

Five nodes connected by animated lines. Each node is a rounded rectangle with an icon and label:

```
[ 💰 Ad Spend ]  →  [ 📱 Lead Captured ]  →  [ 🤖 AI Engaged ]  →  [ 📅 Booked ]  →  [ 💵 Revenue ]
   AED 12           Sarah Ahmed             < 30 seconds          Confirmed           AED 799
```

- Nodes: Dark card (`#2a2a2a`), white text, green icon area, `border-radius: 12px`
- Arrows: Animated green line (`#006828`, 2px) drawing between nodes using `stroke-dashoffset`
- Each node appears 15 frames after the previous one

### Metric Cards (bottom row, 3 cards)

Three cards in a row, centered below the chain:

**Card 1**:
```
34x
Return on Ad Spend
```

**Card 2**:
```
< 30s
Lead to First Response
```

**Card 3**:
```
AED 799
Revenue Captured
```

- Cards: `#2a2a2a` background, `border: 1px solid rgba(255,255,255,0.1)`, `border-radius: 16px`
- Big number: Bricolage Grotesque 700, 40px, `#006828`
- Label: Geist 400, 14px, `rgba(255,255,255,0.5)`

---

**TRANSITION → Scene 12**: `fade` over 20 frames

---

## SCENE 12 — CLOSING / CTA
**Duration**: 6 seconds (180 frames)
**Background**: Gradient from `#1c1c1c` to `#111111`

### Visual Direction

Clean, centered, impactful close. The Zavis logo, a powerful closing line, and a CTA. No clutter.

### Animation Choreography

| Element | Enter Frame | Animation | Duration |
|---|---|---|---|
| Zavis logo | Frame 0 | `spring` scale (0.85 → 1) + opacity, `{damping: 200}` | 30 frames |
| Closing line | Frame 30 | Each word fades in with 6-frame stagger, `spring` | ~48 frames |
| Divider line | Frame 80 | Green line grows from center outward (width 0 → 120px), `interpolate` with `Easing.out(Easing.quad)` | 20 frames |
| CTA text | Frame 105 | `spring` slide-up + fade | 20 frames |
| URL | Frame 125 | `spring` fade-in | 20 frames |
| All elements hold | Frame 145–180 | Static. Let it breathe. | 35 frames |

### Exact Text Content

**Logo**: Zavis wordmark (white), centered, 60px height

**Closing line** (word-by-word fade-in):
```
Every Patient. Every Touchpoint. Elevated.
```
- Bricolage Grotesque 700, 48px, `#ffffff`
- "Elevated." in `#006828`

**Divider**: Thin green line (`#006828`, 2px height, 120px width), centered

**CTA**:
```
Book a Demo
```
- Geist 500, 20px, `#ffffff`
- Inside a rounded pill button: `border: 1.5px solid rgba(255,255,255,0.25)`, `border-radius: 999px`, `padding: 12px 40px`
- Subtle white glow: `box-shadow: 0 0 30px rgba(255,255,255,0.05)`

**URL**:
```
zavis.ai
```
- Geist 400, 16px, `rgba(255,255,255,0.4)`

---

## Composition Architecture (Remotion)

### Recommended File Structure

```
src/
├── Root.tsx                          # RemotionRoot with Composition
├── PatientJourney/
│   ├── index.tsx                     # Main composition component
│   ├── schema.ts                     # Zod schema for parametrization
│   ├── constants.ts                  # Colors, fonts, timing constants
│   ├── hooks/
│   │   └── useStepAnimation.ts       # Shared hook for step entry animations
│   ├── components/
│   │   ├── StepLayout.tsx            # Reusable split layout (left text / right visual)
│   │   ├── StepIndicator.tsx         # "STEP N" label + progress dots
│   │   ├── PhoneMockup.tsx           # iPhone frame wrapper
│   │   ├── ChatBubble.tsx            # WhatsApp-style chat bubble
│   │   ├── TypingIndicator.tsx       # Three bouncing dots
│   │   ├── CRMPanel.tsx              # CRM interface mockup
│   │   ├── CalendarView.tsx          # Booking calendar mockup
│   │   ├── TimelineVertical.tsx      # Vertical timeline with cards
│   │   ├── TimelineHorizontal.tsx    # Horizontal timeline (post-care)
│   │   ├── CircularJourney.tsx       # SVG circular journey diagram
│   │   ├── AttributionChain.tsx      # Horizontal flow chart
│   │   ├── MetricCard.tsx            # Stat card with big number
│   │   ├── PaymentCard.tsx           # In-chat payment rich card
│   │   ├── NotificationToast.tsx     # Toast-style notification
│   │   ├── CountUpNumber.tsx         # Animated counting number
│   │   └── PulsingRing.tsx           # Animated pulsing ring effect
│   └── scenes/
│       ├── Scene00_ColdOpen.tsx
│       ├── Scene01_Promise.tsx
│       ├── Scene02_AdDisplay.tsx
│       ├── Scene03_LeadCapture.tsx
│       ├── Scene04_AIChat.tsx
│       ├── Scene05_Booking.tsx
│       ├── Scene06_PreVisit.tsx
│       ├── Scene07_Visit.tsx
│       ├── Scene08_Payments.tsx
│       ├── Scene09_PostCare.tsx
│       ├── Scene10_ReEngagement.tsx
│       ├── Scene11_Attribution.tsx
│       └── Scene12_CTA.tsx
public/
├── zavis-logo-white.svg
├── zavis-logo-green.svg
├── ad-dental-smile.png
├── whatsapp-icon.svg
├── instagram-icon.svg
├── stethoscope-icon.svg
├── calendar-icon.svg
└── ...
```

### Main Composition Setup

```tsx
// Root.tsx
<Composition
  id="PatientJourney"
  component={PatientJourney}
  durationInFrames={2700}
  fps={30}
  width={1920}
  height={1080}
  schema={PatientJourneySchema}
  defaultProps={{
    brandColor: '#006828',
    ctaText: 'Book a Demo',
    ctaUrl: 'zavis.ai',
  }}
/>
```

### Top-Level Scene Orchestration

```tsx
// PatientJourney/index.tsx
// Use <TransitionSeries> to chain all 13 scenes
<TransitionSeries>
  <TransitionSeries.Sequence durationInFrames={150}>
    <Scene00_ColdOpen />
  </TransitionSeries.Sequence>

  <TransitionSeries.Transition
    presentation={fade()}
    timing={linearTiming({ durationInFrames: 15 })}
  />

  <TransitionSeries.Sequence durationInFrames={150}>
    <Scene01_Promise />
  </TransitionSeries.Sequence>

  <TransitionSeries.Transition
    presentation={slide({ direction: 'from-right' })}
    timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
  />

  {/* ...continue alternating fade and slide transitions... */}
</TransitionSeries>
```

### Shared Step Layout Component

Each journey step (Scenes 2–10) reuses this layout:

```tsx
// StepLayout.tsx — receives step number, heading, description, and right-side content
<AbsoluteFill style={{ background: '#f8f8f6' }}>
  <div style={{ display: 'flex', height: '100%', padding: '80px 100px' }}>
    {/* Left side — 55% */}
    <div style={{ flex: '0 0 55%' }}>
      <StepIndicator step={stepNumber} totalSteps={8} />
      <h2>{heading}</h2>  {/* spring slide-up */}
      <p>{description}</p> {/* spring fade-in, delayed */}
    </div>
    {/* Right side — 45% */}
    <div style={{ flex: '0 0 45%' }}>
      {children} {/* Phone, CRM, Calendar, Chat, etc. */}
    </div>
  </div>
</AbsoluteFill>
```

---

## Global Animation Principles

1. **Spring config for all UI entrances**: `{ damping: 200 }` — smooth, no bounce. The only exception is the green checkmark in Scene 5 which uses `{ damping: 10 }` for a satisfying pop.

2. **Stagger delay**: 15 frames between sequential elements within a scene. Consistent rhythm.

3. **Text hierarchy**: Headings always animate before descriptions. Step labels animate before headings.

4. **Right-side visuals**: Always `spring` slide from right (x: 60 → 0) to reinforce the "forward journey" feeling.

5. **Green accents**: Every heading has at least one green word. Green is used for progress, confirmation, and CTA elements only — never decorative noise.

6. **Dark scenes** (0, 1, 11, 12): Used as "bookends" and "pivot moments" — they bracket the light journey scenes and create visual rhythm.

7. **Extrapolation**: Always clamp. Every `interpolate()` call uses `{ extrapolateRight: 'clamp', extrapolateLeft: 'clamp' }`.

8. **No CSS animations**: All motion via `useCurrentFrame()` + `spring()` / `interpolate()`. No `transition-*`, no `animate-*`, no keyframes in CSS.

---

## Timing Summary

| Scene | Name | Duration | Cumulative (approx) |
|---|---|---|---|
| 0 | Cold Open | 5.0s (150f) | 0:00–0:05 |
| — | fade transition | 0.5s (15f) | — |
| 1 | The Promise | 5.0s (150f) | 0:05–0:10 |
| — | slide transition | 0.7s (20f) | — |
| 2 | Ad Display | 8.0s (240f) | 0:10–0:18 |
| — | fade transition | 0.5s (15f) | — |
| 3 | Lead Capture | 8.0s (240f) | 0:18–0:26 |
| — | slide transition | 0.7s (20f) | — |
| 4 | AI Chat | 10.0s (300f) | 0:26–0:36 |
| — | fade transition | 0.5s (15f) | — |
| 5 | Booking | 8.0s (240f) | 0:36–0:44 |
| — | slide transition | 0.7s (20f) | — |
| 6 | Pre-Visit | 7.0s (210f) | 0:44–0:51 |
| — | fade transition | 0.5s (15f) | — |
| 7 | The Visit | 4.0s (120f) | 0:51–0:55 |
| — | slide transition | 0.7s (20f) | — |
| 8 | Payments | 7.0s (210f) | 0:55–1:02 |
| — | fade transition | 0.5s (15f) | — |
| 9 | Post-Care | 7.0s (210f) | 1:02–1:09 |
| — | slide transition | 0.7s (20f) | — |
| 10 | Re-Engagement | 7.0s (210f) | 1:09–1:16 |
| — | fade transition | 0.7s (20f) | — |
| 11 | Attribution | 8.0s (240f) | 1:16–1:24 |
| — | fade transition | 0.7s (20f) | — |
| 12 | CTA / Close | 6.0s (180f) | 1:24–1:30 |

**Total**: ~90 seconds (transitions overlap, so total is ~2,600 frames = 86.7s)

---

## Audio Direction (Optional — Future Enhancement)

If adding background music later:
- **Style**: Warm, modern, upbeat instrumental — think "tech product launch meets healthcare warmth." Acoustic guitar undertones with soft electronic beats. Not corporate stock music.
- **Beat drops**: Align with Scene 1 (The Promise), Scene 11 (Attribution), Scene 12 (CTA)
- **Volume**: Subtle throughout narrative scenes (40–50%), swells during transitions and bookend scenes (70–80%)
- Use `<Audio>` from `@remotion/media` with `volume` prop driven by `interpolate()` for dynamic levels

---

## Parametrization Schema (Zod)

```ts
import { z } from 'zod';

export const PatientJourneySchema = z.object({
  brandColor: z.string().default('#006828'),
  clinicName: z.string().default('Smile Dental Clinic'),
  patientName: z.string().default('Sarah Ahmed'),
  specialty: z.string().default('Dental'),
  treatmentName: z.string().default('Teeth Whitening'),
  treatmentPrice: z.string().default('AED 799'),
  doctorName: z.string().default('Dr. Fatima Al-Rashid'),
  ctaText: z.string().default('Book a Demo'),
  ctaUrl: z.string().default('zavis.ai'),
});
```

This allows the video to be regenerated for different specialties, clinics, and treatments — making it a reusable template for sales and marketing.
