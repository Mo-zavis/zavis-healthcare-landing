import { generateImage } from "./generate-image.mjs";

// Model: Pro for quality. Flash was garbage.
const MODEL = "gemini-2.5-flash-image";

const images = [
  // ═══════════════════════════════════════════════════════
  // PLATFORM / HOME TAB IMAGES (4:3 — used in split layouts)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Warm photograph of a modern healthcare office desk with an open laptop showing colorful charts, a few printed reports, and a coffee cup nearby. Morning sunlight streaming through a window, soft bokeh background. Shallow depth of field. Clean, minimal, professional. No text, no logos.",
    filename: "analytics-hero",
    aspectRatio: "4:3",
  },
  {
    prompt: "Warm photograph of a smartphone and laptop placed on a clean wooden desk, both showing messaging conversations. A small potted plant beside them. Warm natural lighting from a nearby window, soft background blur. Modern healthcare office. No text, no logos.",
    filename: "campaigns-hero",
    aspectRatio: "4:3",
  },
  {
    prompt: "Warm photograph of a sleek laptop on a clean white desk with a small desk microphone and premium headphones nearby. Golden hour light casting soft shadows. Minimalist modern healthcare office with a plant in background. Shallow depth of field. No text, no logos.",
    filename: "captain-hero",
    aspectRatio: "4:3",
  },
  {
    prompt: "Warm overhead flat lay photograph of a clean desk with a laptop, tablet, and smartphone arranged neatly together. A stethoscope draped elegantly beside them. Warm natural morning light. Shallow depth of field. Clean minimal composition. No text, no logos.",
    filename: "integrations-hero",
    aspectRatio: "4:3",
  },
  {
    prompt: "Warm photograph of a modern smartphone resting on a wooden desk showing a clean chat interface, laptop slightly behind it, a pair of reading glasses nearby. Warm soft afternoon light from window, shallow depth of field. No text, no logos.",
    filename: "widgets-hero",
    aspectRatio: "4:3",
  },
  {
    prompt: "Warm close-up photograph of a healthcare coordinator's organized desk — open laptop, a neat notebook with pen, and a small succulent plant. Warm natural lighting, soft background blur of a modern clinic office. No text, no logos.",
    filename: "contacts-hero",
    aspectRatio: "4:3",
  },

  // ═══════════════════════════════════════════════════════
  // SPECIALTY HERO IMAGES (16:9)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Warm wide photograph of a bright modern dermatology clinic interior. A clean treatment bed with crisp white linens, an LED light panel on an articulated arm. Large window with sheer curtains letting in soft natural light, green plant in the corner. Clean minimalist design. No people, no text, no logos.",
    filename: "dermatology-hero",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm wide photograph of a modern optometry clinic showroom. Rows of stylish eyeglass frames displayed on illuminated wall shelves. Warm ambient lighting, contemporary clean interior design. Inviting and professional atmosphere. No people, no text, no logos.",
    filename: "optometry-hero",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm wide photograph of a modern orthopedic clinic corridor. Bright natural light from skylights, polished wooden floors, contemporary artwork on walls, glass doors leading to consultation rooms. Clean professional design. No people, no text, no logos.",
    filename: "orthopedics-hero",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm wide photograph of a modern ENT specialist clinic reception area. Comfortable upholstered seating, a warm wooden reception desk, soft ambient lighting, green indoor plants, contemporary healthcare design. No people, no text, no logos.",
    filename: "ent-hero",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm wide photograph of a modern urgent care center entrance area. Bright, clean design with natural wood and white surfaces, welcoming glass doors, potted plants flanking the entrance, warm interior lighting. No people, no text, no logos.",
    filename: "urgent-care-hero",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm wide photograph of a serene therapy room. Two comfortable armchairs facing each other near a large window with sheer curtains. Lush indoor plants on the sill, warm earth tones, a small bookshelf with professional books. Soft natural light. Peaceful. No people, no text, no logos.",
    filename: "mental-health-hero",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm wide photograph of a modern veterinary clinic reception area. Pet-friendly design with warm wooden counter, colorful accents, comfortable seating, playful wall art of paw prints. Bright natural lighting. No people, no animals, no text, no logos.",
    filename: "veterinary-hero",
    aspectRatio: "16:9",
  },

  // ═══════════════════════════════════════════════════════
  // DERMATOLOGY FEATURES (16:9)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Warm photograph of a healthcare receptionist at a modern dual-monitor workstation in a bright dermatology clinic. Wearing a headset, typing on keyboard. Warm natural light from nearby window. Contemporary clean clinic interior. Shallow depth of field. No text, no logos.",
    filename: "dermatology-1",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a dermatologist examining patient's arm using a dermatoscope in a modern bright consultation room. Close, caring professional interaction. Warm clinical lighting. Clean contemporary exam room. No text, no logos.",
    filename: "dermatology-2",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a patient checking in at a modern dermatology clinic reception desk. The receptionist is smiling warmly. Bright clean contemporary interior with natural light, a small plant on the counter. No text, no logos.",
    filename: "dermatology-3",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm overhead photograph of a healthcare team's collaborative workspace — a laptop showing colorful dashboard, printed reports, coffee cups, and pens scattered on a wooden table. Warm natural lighting from above. No text, no logos.",
    filename: "dermatology-4",
    aspectRatio: "16:9",
  },

  // ═══════════════════════════════════════════════════════
  // OPTOMETRY FEATURES (16:9)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Warm photograph of an optometrist performing a comprehensive eye exam. Patient looking through a modern phoropter, optometrist adjusting lenses carefully. Warm ambient exam room lighting. Professional and comfortable atmosphere. No text, no logos.",
    filename: "optometry-1",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a friendly optician helping a young child try on colorful glasses at a bright modern optical shop. The parent watches nearby smiling. Warm natural lighting, cheerful atmosphere. No text, no logos.",
    filename: "optometry-2",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm close-up photograph of contact lens cases, solution bottles, and eye care products arranged neatly on a clean white counter. Soft warm lighting, shallow depth of field. Simple, clean medical still life. No text, no logos.",
    filename: "optometry-3",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of an eye care professional reviewing patient records on a modern computer in a contemporary optometry office. Organized desk, warm task lighting, eyeglass frames visible on shelf behind. No text, no logos.",
    filename: "optometry-4",
    aspectRatio: "16:9",
  },

  // ═══════════════════════════════════════════════════════
  // ORTHOPEDICS FEATURES (16:9)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Warm photograph of an orthopedic surgeon reviewing X-ray images displayed on a bright lightbox in a modern consultation room. Anatomical bone model on the desk. Warm professional lighting. No text, no logos.",
    filename: "orthopedics-1",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a bright physiotherapy room with exercise equipment — therapy balls, resistance bands, parallel bars. Morning sunlight streaming through large windows. Clean, modern, encouraging space. No people, no text, no logos.",
    filename: "orthopedics-2",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a sports medicine doctor examining a young athlete's knee in a modern orthopedic clinic. Caring professional interaction, contemporary exam room, warm ambient lighting. No text, no logos.",
    filename: "orthopedics-3",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a welcoming orthopedic clinic reception area with a coordinator greeting a patient at the front desk. Modern warm interior design, natural light. No text, no logos.",
    filename: "orthopedics-4",
    aspectRatio: "16:9",
  },

  // ═══════════════════════════════════════════════════════
  // ENT FEATURES (16:9)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Warm photograph of an organized modern clinic reception with multiple staff members working at computer stations. Bright, busy but calm healthcare environment. Warm ambient lighting, plants on desks. No text, no logos.",
    filename: "ent-1",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a modern audiometry testing room with a soundproof booth visible through a glass window. Audiometer equipment on the desk. Clean medical setting with soft ambient lighting. No people, no text, no logos.",
    filename: "ent-2",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a doctor reviewing patient notes on a tablet while seated in a comfortable modern consultation room. Warm natural lighting from window, bookshelf in background. Caring professional setting. No text, no logos.",
    filename: "ent-3",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm close-up photograph of medical vials and allergy testing supplies arranged neatly on a clean clinical counter. Shallow depth of field, warm soft lighting. Simple elegant medical still life. No text, no logos.",
    filename: "ent-4",
    aspectRatio: "16:9",
  },

  // ═══════════════════════════════════════════════════════
  // URGENT CARE FEATURES (16:9)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Warm photograph of a modern medical clinic at dusk with warm interior lights glowing through large glass windows. Clean contemporary architecture, welcoming entrance with landscaping. Twilight sky. No people, no text, no logos.",
    filename: "urgent-care-1",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a caring doctor having a follow-up conversation with a patient in a modern exam room. Both seated, doctor leaning forward attentively. Warm professional lighting. No text, no logos.",
    filename: "urgent-care-2",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a modern medical waiting room with comfortable seating arranged in small groupings. A digital information display on the wall. Warm lighting, clean design with plants. A few patients seated comfortably. No text, no logos.",
    filename: "urgent-care-3",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm aerial photograph of a modern single-story medical building surrounded by landscaping and parking. Clean contemporary architecture with warm exterior lighting. Golden hour sunlight. No text, no logos.",
    filename: "urgent-care-4",
    aspectRatio: "16:9",
  },

  // ═══════════════════════════════════════════════════════
  // MENTAL HEALTH FEATURES (16:9)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Warm photograph of a calming intake room with one comfortable armchair, a small wooden side table with a glass of water, and a floor plant. Soft natural light through sheer curtains. Warm earth tones. Peaceful. No people, no text, no logos.",
    filename: "mental-health-1",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a cozy therapy room. Two chairs with a small table between them holding a tissue box and a warm lamp. Bookshelf with neatly arranged books in background. Soft warm ambient lighting. Inviting. No people, no text, no logos.",
    filename: "mental-health-2",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a modern mental health clinic reception with a calming biophilic design. Natural wood desk, soft ambient downlighting, green plants throughout, comfortable bench seating. Welcoming. No people, no text, no logos.",
    filename: "mental-health-3",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a psychiatrist's tidy modern office. A clean wooden desk with a notebook, pen, and small desk clock. Calm ambient lighting, bookshelves filled with professional texts. Professional and peaceful. No people, no text, no logos.",
    filename: "mental-health-4",
    aspectRatio: "16:9",
  },

  // ═══════════════════════════════════════════════════════
  // VETERINARY FEATURES (16:9)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Warm photograph of a friendly veterinarian gently examining a calm golden retriever on a clean exam table. The vet wears a white coat and has a stethoscope. Bright warm clinic lighting. Caring professional interaction. No text, no logos.",
    filename: "veterinary-1",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a happy family — parents and child — with their small dog at a modern veterinary clinic reception. Friendly staff greeting them at the counter. Warm welcoming bright interior. No text, no logos.",
    filename: "veterinary-2",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a veterinary recovery ward with comfortable pet beds arranged neatly. Clean, modern equipment nearby. Soft warm lighting. Caring, organized medical environment. No people, no animals, no text, no logos.",
    filename: "veterinary-3",
    aspectRatio: "16:9",
  },
  {
    prompt: "Warm photograph of a modern veterinary clinic product display — pet wellness products, vitamins, and treats arranged on clean white shelving. Bright warm retail lighting. Inviting, organized. No people, no text, no logos.",
    filename: "veterinary-4",
    aspectRatio: "16:9",
  },
];

// ─── Batch runner ────────────────────────────────────────
const CONCURRENCY = 2;
const DELAY_MS = 2000;

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  console.log(`\nGenerating ${images.length} images (model: ${MODEL}, concurrency: ${CONCURRENCY})...\n`);
  let completed = 0;
  let failed = 0;

  for (let i = 0; i < images.length; i += CONCURRENCY) {
    const batch = images.slice(i, i + CONCURRENCY);
    const results = await Promise.allSettled(
      batch.map((img) =>
        generateImage(img.prompt, img.filename, {
          model: MODEL,
          aspectRatio: img.aspectRatio,
        })
      )
    );

    for (const r of results) {
      if (r.status === "fulfilled") {
        completed++;
      } else {
        failed++;
        console.error(`FAILED: ${r.reason?.message}`);
      }
    }

    console.log(`Progress: ${completed + failed}/${images.length} (${completed} ok, ${failed} failed)`);

    if (i + CONCURRENCY < images.length) {
      await sleep(DELAY_MS);
    }
  }

  console.log(`\nDone! ${completed} succeeded, ${failed} failed out of ${images.length} total.\n`);
}

run().catch(console.error);
