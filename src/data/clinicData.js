import drAbhishekImg from '../assets/images/dr-abhishek-singh.webp';
import drPriyankaImg from '../assets/images/dr-priyanka-singh.webp';
import imgBraces from '../assets/images/treatment-braces.webp';
import imgClearAligners from '../assets/images/treatment-clear-aligners.webp';
import imgRootCanal from '../assets/images/treatment-root-canal.webp';
import imgImplants from '../assets/images/treatment-dental-implants.webp';
import imgSmileDesign from '../assets/images/treatment-smile-designing.webp';
import imgVeneers from '../assets/images/treatment-dental-veneers.webp';
import imgCrowns from '../assets/images/treatment-dental-crowns.webp';
import imgWisdomTooth from '../assets/images/treatment-wisdom-tooth.webp';
import imgKidsDentistry from '../assets/images/treatment-kids-dentistry.webp';
import imgScalingPolishing from '../assets/images/treatment-scaling-polishing.webp';
import imgFillings from '../assets/images/treatment-dental-fillings.webp';

export const CLINIC_INFO = {
  brandName: 'Abhipriya Dental Clinic',
  shortCity: 'Sikar, Rajasthan',
  fullAddressLine1: 'Ward Number 54, Piprali Road, Near Ganpati Plaza',
  fullAddressLine2: 'Railway Station Colony, Sikar, Rajasthan 332001',
  phoneDisplay: '+91 77279 07373',
  phoneRaw: '+917727907373',
  whatsappNumber: '917727907373',
  whatsappBaseUrl: 'https://wa.me/917727907373',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Abhipriya+Dental+Clinic,+Piprali+Road,+Near+Ganpati+Plaza,+Railway+Station+Colony,+Sikar,+Rajasthan+332001',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Abhipriya+Dental+Clinic,+Piprali+Road,+Near+Ganpati+Plaza,+Sikar,+Rajasthan+332001&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleRating: '4.7',
  googleRatingOutOf: '5',
  reviewCount: '210+',
  reviewCountExact: 210,
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Doctors', href: '#doctors' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const TRUST_ITEMS = [
  {
    value: '4.7 / 5',
    label: 'Google Rating',
    detail: 'Verified patient feedback across Sikar',
  },
  {
    value: '210+',
    label: 'Patient Reviews',
    detail: 'Documented local clinic trust',
  },
  {
    value: 'Experienced Specialists',
    label: 'Dedicated Clinical Care',
    detail: 'General, cosmetic, and MDS orthodontics',
  },
  {
    value: 'Modern Dental Care',
    label: 'Contemporary Protocols',
    detail: 'Precision equipment and patient comfort',
  },
];

export const ABOUT_PILLARS = [
  {
    title: 'Personalized Treatment',
    description:
      'Every consultation begins with an unhurried diagnostic check and clear explanations tailored to your comfort and dental history.',
  },
  {
    title: 'Professional Dental Care',
    description:
      'Coordinated general, restorative, cosmetic, and orthodontic expertise in Sikar without rushing between appointments.',
  },
  {
    title: 'Modern Equipment',
    description:
      'Updated clinical instrumentation and structured sterilization protocols designed for predictable, gentle procedures.',
  },
  {
    title: 'Patient Comfort',
    description:
      'Calm treatment suites built to help adults and young patients feel informed and relaxed at every step.',
  },
];

export const DOCTORS = [
  {
    id: 'dr-abhishek-singh',
    name: 'Dr. Abhishek Singh',
    credentials: '',
    role: 'General & Cosmetic Dentist',
    image: drAbhishekImg,
    imageWidth: 512,
    imageHeight: 512,
    imagePosition: '50% 18%',
    imageAlt: 'Dr. Abhishek Singh performing a gentle dental examination for a young patient at Abhipriya Dental Clinic',
    summary:
      'Focused on conservative tooth preservation, precise endodontic and restorative dentistry, and natural cosmetic smile enhancements.',
    specializations: [
      'General Dentistry',
      'Root Canal Treatment',
      'Cosmetic Dentistry',
      'Smile Designing',
      'Dental Restoration',
    ],
    recommendedTreatment: 'Root Canal Treatment',
  },
  {
    id: 'dr-priyanka-singh',
    name: 'Dr. Priyanka Singh',
    credentials: 'BDS, MDS',
    role: 'Orthodontics Specialist',
    image: drPriyankaImg,
    imageWidth: 1024,
    imageHeight: 769,
    imagePosition: '36% 18%',
    imageAlt: 'Dr. Priyanka Singh smiling beside a pediatric patient seated comfortably in the dental chair',
    summary:
      'Specialized in orthodontic diagnosis and bite alignment using fixed appliances and clear aligners for children, adolescents, and adults.',
    specializations: [
      'Metal Braces',
      'Ceramic Braces',
      'Clear Aligners',
      'Teeth Alignment',
    ],
    recommendedTreatment: 'Clear Aligners',
  },
];

export const TREATMENT_CATEGORIES = [
  { id: 'all', label: 'All Treatments' },
  { id: 'orthodontics', label: 'Orthodontics' },
  { id: 'cosmetic', label: 'Cosmetic & Smile' },
  { id: 'restorative', label: 'Restorative & Root Canal' },
  { id: 'implants', label: 'Implants & Surgery' },
  { id: 'preventive', label: 'Kids & Hygiene' },
];

export const TREATMENTS = [
  {
    id: 'metal-ceramic-braces',
    code: '01',
    name: 'Metal & Ceramic Braces',
    category: 'orthodontics',
    categoryLabel: 'Orthodontics',
    description:
      'Structured orthodontic alignment using durable stainless steel or discreet tooth-colored ceramic brackets guided by an MDS orthodontist.',
    clinicalNote: 'Ideal for crowding, spacing, and bite correction in teens and adults.',
    image: imgBraces,
    imageAlt: 'Dental typodont model demonstrating upper ceramic braces and lower metal braces',
  },
  {
    id: 'clear-aligners',
    code: '02',
    name: 'Clear Aligners',
    category: 'orthodontics',
    categoryLabel: 'Orthodontics',
    description:
      'Removable, virtually invisible custom trays engineered to gradually guide teeth into balanced alignment without brackets or wires.',
    clinicalNote: 'Easy to remove for meals, brushing, and important social occasions.',
    image: imgClearAligners,
    imageAlt: 'Pair of transparent orthodontic clear aligner trays beside a navy protective case',
  },
  {
    id: 'root-canal-treatment',
    code: '03',
    name: 'Root Canal Treatment',
    category: 'restorative',
    categoryLabel: 'Restorative & Root Canal',
    description:
      'Precision endodontic therapy to relieve toothache, clear deep infection, and preserve your natural tooth structure comfortably.',
    clinicalNote: 'Performed with modern rotary instrumentation and gentle local anesthesia.',
    image: imgRootCanal,
    imageAlt: 'Sterilized rotary endodontic files and dental mirror arranged on a sterile porcelain tray',
  },
  {
    id: 'dental-implants',
    code: '04',
    name: 'Dental Implants',
    category: 'implants',
    categoryLabel: 'Implants & Surgery',
    description:
      'Biocompatible titanium tooth root replacements paired with custom crowns to restore natural chewing strength and jaw stability.',
    clinicalNote: 'Long-term fixed replacement for single or multiple missing teeth.',
    image: imgImplants,
    imageAlt: 'Precision titanium dental implant fixture beside a ceramic crown abutment',
  },
  {
    id: 'smile-designing',
    code: '05',
    name: 'Smile Designing',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic & Smile',
    description:
      'Individualized cosmetic planning that harmonizes tooth proportion, enamel shade, and gum symmetry with your facial profile.',
    clinicalNote: 'Combines aesthetic evaluation with conservative restorative techniques.',
    image: imgSmileDesign,
    imageAlt: 'Ceramic tooth shade guide, dental mirror, and aesthetic caliper on alabaster stone',
  },
  {
    id: 'dental-veneers',
    code: '06',
    name: 'Dental Veneers',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic & Smile',
    description:
      'Ultra-thin, custom-shaded porcelain shells bonded precisely to front teeth to refine worn edges, gaps, or deep discoloration.',
    clinicalNote: 'Crafted for lifelike enamel translucency and lasting surface stain resistance.',
    image: imgVeneers,
    imageAlt: 'Four custom translucent porcelain dental veneers arranged on a matte dark ceramic dish',
  },
  {
    id: 'dental-crowns',
    code: '07',
    name: 'Dental Crowns',
    category: 'restorative',
    categoryLabel: 'Restorative & Root Canal',
    description:
      'Custom-fitted zirconia and ceramic caps that reinforce fractured or root-canal-treated teeth with natural color matching.',
    clinicalNote: 'Precision bite contours engineered for comfortable daily chewing.',
    image: imgCrowns,
    imageAlt: 'Two custom monolithic zirconia dental crowns beside a stainless steel caliper',
  },
  {
    id: 'wisdom-tooth-removal',
    code: '08',
    name: 'Wisdom Tooth Removal',
    category: 'implants',
    categoryLabel: 'Implants & Surgery',
    description:
      'Careful surgical evaluation and controlled extraction of impacted or painful third molars under sterile clinical conditions.',
    clinicalNote: 'Clear post-operative care instructions for calm, predictable recovery.',
    image: imgWisdomTooth,
    imageAlt: 'Sterile brushed steel oral surgery preparation tray in a sunlit dental room',
  },
  {
    id: 'kids-dentistry',
    code: '09',
    name: 'Kids Dentistry',
    category: 'preventive',
    categoryLabel: 'Kids & Hygiene',
    description:
      'Gentle, reassuring dental checkups, preventive guidance, and early cavity care designed around young patients and anxious children.',
    clinicalNote: 'Calm pace and child-friendly communication to build lifelong dental confidence.',
    image: imgKidsDentistry,
    imageAlt: 'Bright pediatric dental chair and child-friendly oral care mirror on a clean tray',
  },
  {
    id: 'scaling-polishing',
    code: '10',
    name: 'Scaling & Polishing',
    category: 'preventive',
    categoryLabel: 'Kids & Hygiene',
    description:
      'Ultrasonic plaque and tartar removal followed by smooth enamel polishing to protect gum health and brighten natural teeth.',
    clinicalNote: 'Recommended twice a year for fresh breath and healthy gums.',
    image: imgScalingPolishing,
    imageAlt: 'Ultrasonic dental scaler handpiece with mint-teal polishing paste in a glass dish',
  },
  {
    id: 'dental-fillings',
    code: '11',
    name: 'Dental Fillings',
    category: 'restorative',
    categoryLabel: 'Restorative & Root Canal',
    description:
      'Tooth-colored composite restorations that seal cavities early and blend naturally with surrounding enamel.',
    clinicalNote: 'Mercury-free resin matched precisely to your natural tooth shade.',
    image: imgFillings,
    imageAlt: 'Dental LED curing light and tooth-colored composite resin capsules on a porcelain tray',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Experienced Dental Specialists',
    description:
      'Care led by Dr. Abhishek Singh in general and cosmetic dentistry alongside Dr. Priyanka Singh (BDS, MDS) in orthodontics.',
  },
  {
    number: '02',
    title: 'Modern Dental Equipment',
    description:
      'Contemporary rotary endodontics, ultrasonic prophylaxis, and precision orthodontic appliances selected for clinical accuracy.',
  },
  {
    number: '03',
    title: 'Patient-Centered Approach',
    description:
      'Transparent diagnosis, clear treatment options, and respectful appointment pacing with zero pressure.',
  },
  {
    number: '04',
    title: 'Hygiene & Sterilization',
    description:
      'Strict instrument autoclave sterilization, surface disinfection between visits, and clean single-use disposables.',
  },
  {
    number: '05',
    title: 'Comfortable Environment',
    description:
      'A calm, well-lit clinic atmosphere in Sikar designed to ease dental anxiety for both children and adults.',
  },
];

export const PREFERRED_TIME_OPTIONS = [
  'Morning (10:00 AM to 1:00 PM)',
  'Afternoon (1:00 PM to 4:00 PM)',
  'Evening (4:00 PM to 7:30 PM)',
  'Any Convenient Time',
];

export function getTodayLocalDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function normalizeIndianPhone(input) {
  const stripped = input.replace(/[\s\-().]/g, '');
  if (stripped.startsWith('+91')) {
    return stripped.slice(3);
  }
  if (stripped.startsWith('91') && stripped.length === 12) {
    return stripped.slice(2);
  }
  if (stripped.startsWith('0') && stripped.length === 11) {
    return stripped.slice(1);
  }
  return stripped;
}

export function isValidIndianMobile(input) {
  const digits = normalizeIndianPhone(input);
  return /^[6-9]\d{9}$/.test(digits);
}

export function formatReadableDate(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function buildWhatsAppBookingMessage({
  patientName,
  phoneNumber,
  treatment,
  preferredDate,
  preferredTime,
  message,
}) {
  const trimmedMsg = message?.trim();
  const formattedDate = formatReadableDate(preferredDate);
  return [
    'Hello Abhipriya Dental Clinic,',
    '',
    'I would like to book a dental appointment.',
    '',
    `Patient Name: ${patientName.trim()}`,
    `Phone: ${phoneNumber.trim()}`,
    `Treatment: ${treatment}`,
    `Preferred Date: ${formattedDate}`,
    `Preferred Time: ${preferredTime}`,
    `Message: ${trimmedMsg || 'None'}`,
    '',
    'Please confirm my appointment.',
    '',
    'Thank you.',
  ].join('\n');
}

export function buildWhatsAppUrl(text) {
  return `${CLINIC_INFO.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}
