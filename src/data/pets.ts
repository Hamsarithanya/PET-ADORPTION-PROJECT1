export type PetType = 'Dog' | 'Cat' | 'Rabbit';
export type AgeGroup = 'Baby' | 'Young' | 'Adult' | 'Senior';

export interface PetProfile {
  id: string;
  name: string;
  type: PetType;
  breed: string;
  ageLabel: string;
  ageMonths: number;
  ageGroup: AgeGroup;
  gender: 'Male' | 'Female';
  weight: string;
  vaccinated: boolean;
  houseTrained: boolean;
  adoptionFee: number;
  summary: string;
  careNotes: string;
  imageUrl: string;
  imageAlt: string;
  videoUrl: string;
  videoCaption: string;
}

export const PETS: PetProfile[] = [
  {
    id: 'barnaby',
    name: 'Barnaby',
    type: 'Dog',
    breed: 'Golden Retriever Mix',
    ageLabel: '2 years',
    ageMonths: 24,
    ageGroup: 'Young',
    gender: 'Male',
    weight: '28 kg',
    vaccinated: true,
    houseTrained: true,
    adoptionFee: 180,
    summary:
      'Affectionate, leash-trained companion who greets every morning with a steady tail wag and gentle manners.',
    careNotes:
      'Enjoys two brisk 30-minute walks daily and settles calmly indoors while you work. Friendly with older children and calm dogs.',
    imageUrl: '/src/assets/images/pet_barnaby_retriever_1796399577714.jpg',
    imageAlt: 'Barnaby, a 2-year-old Golden Retriever mix sitting calmly by a sunlit window',
    videoUrl: '/videos/barnaby.mp4',
    videoCaption: 'Morning studio portrait reel showing Barnaby alert and relaxed.',
  },
  {
    id: 'luna',
    name: 'Luna',
    type: 'Dog',
    breed: 'Border Collie',
    ageLabel: '5 months',
    ageMonths: 5,
    ageGroup: 'Baby',
    gender: 'Female',
    weight: '9 kg',
    vaccinated: true,
    houseTrained: false,
    adoptionFee: 220,
    summary:
      'Bright-eyed puppy eager to learn basic cues, puzzle feeders, and backyard fetch routines.',
    careNotes:
      'Needs consistent puppy socialization and mental enrichment. Already sleeps comfortably through the night in a crate.',
    imageUrl: '/src/assets/images/pet_luna_collie_1796399576720.jpg',
    imageAlt: 'Luna, a 5-month-old black and white Border Collie puppy sitting attentively',
    videoUrl: '/videos/luna.mp4',
    videoCaption: 'Quiet indoor clip of Luna practicing her sit-stay cue.',
  },
  {
    id: 'milo',
    name: 'Milo',
    type: 'Cat',
    breed: 'Ginger Tabby',
    ageLabel: '8 months',
    ageMonths: 8,
    ageGroup: 'Baby',
    gender: 'Male',
    weight: '3.6 kg',
    vaccinated: true,
    houseTrained: true,
    adoptionFee: 110,
    summary:
      'Curious and vocal ginger kitten who chases feather wands before curling up beside warm sunlit windows.',
    careNotes:
      'Strictly indoor home recommended. Litter-trained, microchipped, and comfortable around gentle cats.',
    imageUrl: '/src/assets/images/pet_milo_tabby_1796399577915.jpg',
    imageAlt: 'Milo, an 8-month-old ginger tabby kitten sitting on a stone bench',
    videoUrl: '/videos/milo.mp4',
    videoCaption: 'Short afternoon clip of Milo watching garden birds by the window.',
  },
  {
    id: 'sage',
    name: 'Sage',
    type: 'Cat',
    breed: 'Russian Blue',
    ageLabel: '4 years',
    ageMonths: 48,
    ageGroup: 'Adult',
    gender: 'Female',
    weight: '4.4 kg',
    vaccinated: true,
    houseTrained: true,
    adoptionFee: 125,
    summary:
      'Composed, velvety silver-blue cat suited to quiet apartments, evening reading routines, and steady companionship.',
    careNotes:
      'Prefers a predictable, peaceful household without boisterous dogs. Uses scratching posts reliably.',
    imageUrl: '/src/assets/images/pet_sage_cat_1796399577645.jpg',
    imageAlt: 'Sage, a 4-year-old Russian Blue adult cat with bright green eyes',
    videoUrl: '/videos/sage.mp4',
    videoCaption: 'Calm resting profile video of Sage in her foster sunroom.',
  },
  {
    id: 'clover',
    name: 'Clover',
    type: 'Rabbit',
    breed: 'Holland Lop',
    ageLabel: '1 year',
    ageMonths: 12,
    ageGroup: 'Young',
    gender: 'Female',
    weight: '1.8 kg',
    vaccinated: true,
    houseTrained: true,
    adoptionFee: 75,
    summary:
      'Gentle lop-eared rabbit who enjoys fresh timothy hay, soft linen mats, and quiet floor-time exploration.',
    careNotes:
      'Litter-box trained and accustomed to indoor free-roam pens. Thrives on leafy greens and gentle brushing.',
    imageUrl: '/src/assets/images/pet_clover_rabbit_1796399578749.jpg',
    imageAlt: 'Clover, a 1-year-old cream and gray Holland Lop rabbit on a natural linen mat',
    videoUrl: '/videos/clover.mp4',
    videoCaption: 'Clover relaxing on her favorite woven mat during morning quiet time.',
  },
  {
    id: 'arthur',
    name: 'Arthur',
    type: 'Dog',
    breed: 'Tricolor Beagle',
    ageLabel: '8 years',
    ageMonths: 96,
    ageGroup: 'Senior',
    gender: 'Male',
    weight: '13.5 kg',
    vaccinated: true,
    houseTrained: true,
    adoptionFee: 95,
    summary:
      'Easygoing senior gentleman who loves unhurried neighborhood sniff walks and long naps on sunny rugs.',
    careNotes:
      'Recent senior wellness panel is clear. Takes an optional daily joint chew and gets along wonderfully with everyone.',
    imageUrl: '/src/assets/images/pet_arthur_beagle_1796399578510.jpg',
    imageAlt: 'Arthur, an 8-year-old senior tricolor Beagle resting peacefully near a window',
    videoUrl: '/videos/arthur.mp4',
    videoCaption: 'Peaceful afternoon resting clip of Arthur by the sanctuary window.',
  },
];
