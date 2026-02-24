import { generateImage } from "./generate-image.mjs";

const images = [
  // ═══════════════════════════════════════════════════════
  // SPECIALTY HERO IMAGES (7)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Professional photograph of a bright modern dermatology clinic interior. Clean white examination room with dermatoscope and LED cosmetic treatment panel. Warm natural lighting through large windows, contemporary design with wood accents and white surfaces. Luxury medical aesthetics atmosphere. No text, no logos, no watermarks, no people.",
    filename: "dermatology-hero",
  },
  {
    prompt: "Professional photograph of a modern optometry examination room. Phoropter refractor device and slit lamp on sleek console, warm backlit eye chart on wall. Contemporary clinic design with warm welcoming lighting. Clean professional optical practice. No text, no logos, no watermarks, no people.",
    filename: "optometry-hero",
  },
  {
    prompt: "Professional photograph of a modern orthopedic consultation room. Anatomical bone models displayed on shelf, large digital X-ray display screen on wall, comfortable examination chair. Warm professional lighting, contemporary clean medical interior. No text, no logos, no watermarks, no people.",
    filename: "orthopedics-hero",
  },
  {
    prompt: "Professional photograph of a modern ENT clinic examination room. Specialized ENT examination chair with mounted microscope and endoscopy screen. Warm natural lighting, clean contemporary medical design with wood and white tones. Professional and welcoming. No text, no logos, no watermarks, no people.",
    filename: "ent-hero",
  },
  {
    prompt: "Professional photograph of a modern urgent care center lobby and reception area. Clean welcoming design with natural wood materials, bright warm lighting, comfortable seating area. Organized professional healthcare environment with green plants. No text, no logos, no watermarks, no people.",
    filename: "urgent-care-hero",
  },
  {
    prompt: "Professional photograph of a calming modern therapy office. Two comfortable armchairs positioned by a large window with natural soft light streaming in, lush indoor plants, warm earth tone decor, wooden bookshelf with professional books. Peaceful therapeutic atmosphere. No text, no logos, no watermarks, no people.",
    filename: "mental-health-hero",
  },
  {
    prompt: "Professional photograph of a modern veterinary clinic examination room. Bright clean space with stainless steel exam table, warm lighting, colorful pet-friendly decor on walls, medical equipment neatly arranged. Welcoming and caring atmosphere. No text, no logos, no watermarks, no people.",
    filename: "veterinary-hero",
  },

  // ═══════════════════════════════════════════════════════
  // DERMATOLOGY FEATURES (4)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Healthcare coordinator at a modern dermatology clinic front desk working on a sleek computer managing patient communications. Multiple screens showing conversation threads. Bright warm lighting, contemporary clinic design with plants. Professional and organized. No text, no logos, no watermarks.",
    filename: "dermatology-1",
  },
  {
    prompt: "Dermatologist consulting with a patient, both looking at a digital tablet screen showing skin analysis results in a modern bright consultation room. Natural warm lighting, professional caring interaction. No text, no logos, no watermarks.",
    filename: "dermatology-2",
  },
  {
    prompt: "Modern dermatology reception area with a receptionist warmly greeting a patient at a stylish front desk. Digital scheduling display visible, clean contemporary interior with warm natural lighting and plants. No text, no logos, no watermarks.",
    filename: "dermatology-3",
  },
  {
    prompt: "Small healthcare team in a modern dermatology clinic conference room reviewing performance metrics displayed on a wall-mounted screen. Warm lighting, professional collaboration, contemporary clean office design. No text, no logos, no watermarks.",
    filename: "dermatology-4",
  },

  // ═══════════════════════════════════════════════════════
  // OPTOMETRY FEATURES (4)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Optometrist performing a comprehensive eye exam on a patient using modern digital refraction equipment. Patient in exam chair, warm professional clinic lighting, contemporary optometry office. No text, no logos, no watermarks.",
    filename: "optometry-1",
  },
  {
    prompt: "Young child happily trying on colorful new glasses at a bright modern optical shop with parent and friendly optician assisting. Warm welcoming atmosphere, contemporary display shelves. No text, no logos, no watermarks.",
    filename: "optometry-2",
  },
  {
    prompt: "Optometry clinic coordinator using a modern computer scheduling system at a welcoming front desk. Patients in the bright contemporary waiting area with warm natural lighting. No text, no logos, no watermarks.",
    filename: "optometry-3",
  },
  {
    prompt: "Eye care professional reviewing detailed patient records and prescription history on a modern computer in a contemporary optometry office. Warm lighting, organized professional workspace. No text, no logos, no watermarks.",
    filename: "optometry-4",
  },

  // ═══════════════════════════════════════════════════════
  // ORTHOPEDICS FEATURES (4)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Orthopedic surgeon reviewing MRI scan images on a large wall-mounted digital display while consulting with a patient in a modern consultation room. Anatomical models on desk, warm professional lighting. No text, no logos, no watermarks.",
    filename: "orthopedics-1",
  },
  {
    prompt: "Physical therapist guiding a patient through a knee rehabilitation exercise in a bright modern physical therapy room. Exercise equipment and resistance bands visible. Warm encouraging atmosphere. No text, no logos, no watermarks.",
    filename: "orthopedics-2",
  },
  {
    prompt: "Sports medicine doctor carefully examining a young athlete's shoulder in a modern orthopedic clinic. Professional warm clinical setting with examination table and medical equipment. No text, no logos, no watermarks.",
    filename: "orthopedics-3",
  },
  {
    prompt: "Care coordinator at an orthopedic clinic front desk helping a patient with paperwork. Modern warm interior design, digital screens, contemporary medical office. No text, no logos, no watermarks.",
    filename: "orthopedics-4",
  },

  // ═══════════════════════════════════════════════════════
  // ENT FEATURES (4)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "ENT doctor examining a patient's ear using an otoscope in a modern well-equipped examination room. Warm professional lighting, contemporary medical equipment, caring professional interaction. No text, no logos, no watermarks.",
    filename: "ent-1",
  },
  {
    prompt: "Audiologist conducting a hearing test with a patient wearing professional headphones in a modern soundproof audiometry booth. Digital audiometry equipment, professional medical setting. No text, no logos, no watermarks.",
    filename: "ent-2",
  },
  {
    prompt: "Patient consulting with an ENT specialist in a comfortable modern examination room. Doctor reviewing results on a digital screen, warm natural lighting, professional caring atmosphere. No text, no logos, no watermarks.",
    filename: "ent-3",
  },
  {
    prompt: "Medical staff at an ENT clinic coordinating patient schedules on a modern computer at the front desk. Organized professional workspace, warm welcoming interior design. No text, no logos, no watermarks.",
    filename: "ent-4",
  },

  // ═══════════════════════════════════════════════════════
  // URGENT CARE FEATURES (4)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Nurse triaging a patient at a modern urgent care center using a tablet for quick digital assessment. Bright professional clinical setting with contemporary equipment. No text, no logos, no watermarks.",
    filename: "urgent-care-1",
  },
  {
    prompt: "Doctor treating a patient in a bright modern urgent care examination room. Professional medical equipment, friendly reassuring atmosphere, warm lighting. No text, no logos, no watermarks.",
    filename: "urgent-care-2",
  },
  {
    prompt: "Modern urgent care reception area with friendly staff welcoming patients at a contemporary check-in desk. Bright organized space with digital displays, warm natural lighting. No text, no logos, no watermarks.",
    filename: "urgent-care-3",
  },
  {
    prompt: "Healthcare worker making a follow-up phone call to a patient from a modern urgent care office. Computer screen showing patient records, warm professional setting. No text, no logos, no watermarks.",
    filename: "urgent-care-4",
  },

  // ═══════════════════════════════════════════════════════
  // MENTAL HEALTH FEATURES (4)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Welcoming therapy room with two comfortable armchairs facing each other beside a window. Soft natural light, indoor plants, warm earth tones, professional bookshelves with therapy books. Calming peaceful atmosphere. No text, no logos, no watermarks, no people.",
    filename: "mental-health-1",
  },
  {
    prompt: "Peaceful modern counseling space with a comfortable sofa near a large window with a garden view. Warm soft lighting, mindfulness items on shelves, plants, calming neutral tones. No text, no logos, no watermarks, no people.",
    filename: "mental-health-2",
  },
  {
    prompt: "Modern mental health clinic reception area with calming biophilic design. Natural wood desk, soft ambient lighting, green plants throughout, comfortable seating, welcoming warm atmosphere. No text, no logos, no watermarks, no people.",
    filename: "mental-health-3",
  },
  {
    prompt: "Bright spacious group therapy room with a circle of comfortable cushioned chairs. Large windows letting in natural light, indoor plants, warm earth tone decor. Supportive welcoming environment. No text, no logos, no watermarks, no people.",
    filename: "mental-health-4",
  },

  // ═══════════════════════════════════════════════════════
  // VETERINARY FEATURES (4)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Friendly veterinarian gently examining a fluffy orange tabby cat on a clean exam table in a modern vet clinic. Warm bright lighting, caring professional interaction, contemporary veterinary equipment. No text, no logos, no watermarks.",
    filename: "veterinary-1",
  },
  {
    prompt: "Pet owner with a small friendly dog at a modern veterinary clinic reception desk. Welcoming staff member greeting them warmly, contemporary clean interior with warm lighting. No text, no logos, no watermarks.",
    filename: "veterinary-2",
  },
  {
    prompt: "Veterinary technician carefully administering a vaccination to a calm happy puppy while the owner watches reassuringly. Modern clean vet clinic, warm professional caring atmosphere. No text, no logos, no watermarks.",
    filename: "veterinary-3",
  },
  {
    prompt: "Modern veterinary clinic wellness area with pet grooming station. Bright clean professional space with warm lighting, pet care products organized neatly, caring atmosphere. No text, no logos, no watermarks.",
    filename: "veterinary-4",
  },

  // ═══════════════════════════════════════════════════════
  // PLATFORM PAGE HEROES - replacing raw screenshots (6)
  // ═══════════════════════════════════════════════════════
  {
    prompt: "Modern healthcare analytics command center. Large curved display screens showing colorful data visualizations, patient flow metrics, and revenue charts in a sleek executive boardroom. Warm ambient lighting, dark wood conference table, contemporary corporate healthcare environment. No text, no logos, no watermarks, no people.",
    filename: "analytics-hero",
  },
  {
    prompt: "Healthcare digital marketing workspace. Multiple screens showing campaign performance dashboards with engagement graphs and patient outreach metrics. Modern bright office with warm lighting, plants, contemporary professional environment. No text, no logos, no watermarks, no people.",
    filename: "campaigns-hero",
  },
  {
    prompt: "Futuristic AI healthcare operations dashboard displayed on an ultrawide monitor in a modern command center. Holographic-style interface elements showing real-time patient operations data. Warm ambient blue and green accent lighting, sleek contemporary design. No text, no logos, no watermarks, no people.",
    filename: "captain-hero",
  },
  {
    prompt: "Modern healthcare technology integration workspace. Multiple connected screens showing API data flows and system connections in a contemporary tech office. Clean cables and organized server equipment visible, warm professional lighting. No text, no logos, no watermarks, no people.",
    filename: "integrations-hero",
  },
  {
    prompt: "Modern laptop and smartphone on a sleek desk displaying a healthcare website with a patient communication chat widget. Warm office setting with natural lighting streaming through window, plants, contemporary minimal design. No text, no logos, no watermarks, no people.",
    filename: "widgets-hero",
  },
  {
    prompt: "Modern healthcare CRM workspace showing a large monitor with organized patient contact management interface. Clean professional desk with keyboard and coffee cup, warm natural lighting, contemporary office with plants. No text, no logos, no watermarks, no people.",
    filename: "contacts-hero",
  },
];

// ─── Batch runner with concurrency control ───────────────
const CONCURRENCY = 3;
const DELAY_MS = 1500;

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  console.log(`\n🎨 Generating ${images.length} images (concurrency: ${CONCURRENCY})...\n`);
  let completed = 0;
  let failed = 0;

  for (let i = 0; i < images.length; i += CONCURRENCY) {
    const batch = images.slice(i, i + CONCURRENCY);
    const results = await Promise.allSettled(
      batch.map((img) =>
        generateImage(img.prompt, img.filename, { aspectRatio: "16:9" })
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
