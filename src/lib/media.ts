export interface MediaFeatureItem {
  id: string;
  title: string;
  series: string;
  format: "podcast" | "clip";
  formatLabel: string;
  topic: string;
  summary: string;
  highlights?: readonly string[];
  driveFileId: string;
  videoUrl: string;
  embedUrl: string;
  driveUrl: string;
  thumbnailUrl: string;
  thumbnailAlt: string;
}

const DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1X_mokdUhyFj9d1cSMasxCSHczFP1citV";

export const MEDIA_COLLECTION_URL = DRIVE_FOLDER_URL;

export const PODCAST_EPISODE: MediaFeatureItem = {
  id: "doctor-saab-high-fever-fits",
  title: "High Fever & Fits in Kids? Harmless or Critical?",
  series: "Doctor Saab Podcast",
  format: "podcast",
  formatLabel: "Full Podcast Episode",
  topic: "Fever & Febrile Seizures",
  summary:
    "Dr. Namish Sawaria explains how parents should assess high fever in children, what febrile seizures look like, when an episode is benign versus urgent, and practical first steps to stay calm and act safely.",
  highlights: [
    "Understanding high fever spikes and warning signs",
    "What happens during a febrile seizure (fits)",
    "When to monitor at home versus seek urgent evaluation",
  ],
  driveFileId: "1dn2seESKnBAQyoyRgjlfw3jdUZz9D4H5",
  videoUrl: "/videos/podcast-high-fever-fits.mp4",
  embedUrl:
    "https://drive.google.com/file/d/1dn2seESKnBAQyoyRgjlfw3jdUZz9D4H5/preview",
  driveUrl:
    "https://drive.google.com/file/d/1dn2seESKnBAQyoyRgjlfw3jdUZz9D4H5/view?usp=sharing",
  thumbnailUrl: "/images/media/podcast-high-fever-fits.jpg",
  thumbnailAlt:
    "Doctor Saab podcast episode thumbnail featuring Dr. Namish Sawaria discussing high fever and fits in children",
};

export const VIDEO_CLIPS: readonly MediaFeatureItem[] = [
  {
    id: "reel-febrile-seizures",
    title: "Do Febrile Seizures Damage a Child's Brain?",
    series: "Doctor Saab Shorts",
    format: "clip",
    formatLabel: "Short Clip",
    topic: "Febrile Seizures",
    summary:
      "Clear medical reassurance for parents on whether typical febrile seizures cause lasting brain injury and what precautions matter.",
    driveFileId: "13jcEzzwn3j3cs2K2qCJKZXTmd309_KxK",
    videoUrl: "/videos/reel-febrile-seizures.mp4",
    embedUrl:
      "https://drive.google.com/file/d/13jcEzzwn3j3cs2K2qCJKZXTmd309_KxK/preview",
    driveUrl:
      "https://drive.google.com/file/d/13jcEzzwn3j3cs2K2qCJKZXTmd309_KxK/view?usp=sharing",
    thumbnailUrl: "/images/media/reel-febrile-seizures.jpg",
    thumbnailAlt:
      "Short clip thumbnail asking Do Febrile Seizures Damage a Child's Brain with Dr. Namish Sawaria",
  },
  {
    id: "reel-fever-sponging",
    title: "The Right Way to Sponge a Child With Fever",
    series: "Doctor Saab Shorts",
    format: "clip",
    formatLabel: "Short Clip",
    topic: "Fever Care",
    summary:
      "Step-by-step guidance on safe lukewarm sponging for a feverish child and common cooling mistakes parents should avoid.",
    driveFileId: "1MVRvnpEGwFo23TUV7gpK_d2vKoQc_HBj",
    videoUrl: "/videos/reel-fever-sponging.mp4",
    embedUrl:
      "https://drive.google.com/file/d/1MVRvnpEGwFo23TUV7gpK_d2vKoQc_HBj/preview",
    driveUrl:
      "https://drive.google.com/file/d/1MVRvnpEGwFo23TUV7gpK_d2vKoQc_HBj/view?usp=sharing",
    thumbnailUrl: "/images/media/reel-fever-sponging.jpg",
    thumbnailAlt:
      "Short clip thumbnail titled The Right Way to Sponge a Child With Fever with Dr. Namish Sawaria",
  },
];
