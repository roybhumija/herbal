export type Plant = {
  id: string
  slug: string
  common_name: string
  scientific_name: string
  cultural_story: string
  health_benefits: string[]
  preparations: string[]
  contraindications?: string[]
  dosha_effects?: string[]
  images?: string[]
  model_url?: string
}

export const plants: Plant[] = [
  {
    id: "tulsi",
    slug: "tulsi",
    common_name: "Tulsi (Holy Basil)",
    scientific_name: "Ocimum tenuiflorum",
    cultural_story:
      "Tulsi is revered in many Indian households and associated with purification rituals and daily care traditions.",
    health_benefits: ["Respiratory support", "Stress relief", "Immunity support"],
    preparations: ["Tea/infusion", "Fresh leaves", "Tincture"],
    dosha_effects: ["Balances Kapha and Vata"],
    images: ["/tulsi-herb.jpg"],
    model_url: "/assets/3d/duck.glb",
  },
  {
    id: "neem",
    slug: "neem",
    common_name: "Neem",
    scientific_name: "Azadirachta indica",
    cultural_story:
      "Neem is traditionally known as the village pharmacy for its broad applications in daily life and farming.",
    health_benefits: ["Skin support", "Oral health", "Antimicrobial"],
    preparations: ["Paste", "Oil", "Decoction"],
    dosha_effects: ["Pitta pacifying"],
    images: ["/neem-leaves.jpg"],
    model_url: "/assets/3d/duck.glb",
  },
  {
    id: "ashwagandha",
    slug: "ashwagandha",
    common_name: "Ashwagandha",
    scientific_name: "Withania somnifera",
    cultural_story: "Used in Rasayana (rejuvenation) traditions, commonly for vitality, stress response, and recovery.",
    health_benefits: ["Adaptogen", "Stress response", "Sleep support"],
    preparations: ["Powder with warm milk", "Capsules", "Tincture"],
    dosha_effects: ["Vata pacifying"],
    images: ["/ashwagandha-root.jpg"],
    model_url: "/assets/3d/duck.glb",
  },
]
