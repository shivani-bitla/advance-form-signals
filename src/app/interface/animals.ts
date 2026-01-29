export enum ConservationStatus {
  CriticallyEndangered = 'Critically Endangered',
  DataDeficient = 'Data Deficient',
  Endangered = 'Endangered',
  Extinct = 'Extinct',
  Extinct4000YearsAgo = 'Extinct (around 4,000 years ago)',
  Extinct58MillionYearsAgo = 'Extinct (around 58 million years ago)',
  LeastConcern = 'Least Concern',
  NearThreatened = 'Near Threatened',
  NotApplicable = 'Not Applicable',
  NotEvaluated = 'Not Evaluated',
  Varies = 'Varies',
  Vulnerable = 'Vulnerable'
}
export enum Diet {
  Carnivore = 'Carnivore',
  Herbivore = 'Herbivore',
  Insectivore = 'Insectivore',
  NectarInsects = 'Nectar, Insects',
  Omnivore = 'Omnivore',
  OmnivoreHerbivore = 'Omnivore, Herbivore',
  OmnivoreInsectivore = 'Omnivore, Insectivore',
  Piscivore = 'Piscivore',
  Scavenger = 'Scavenger'
}

export enum SocialStructure {
  ColonyBased = 'Colony-based',
  Eusocial = 'Eusocial',
  Flocks = 'Flocks',
  GroupBased = 'Group-based',
  HerdBased = 'Herd-based',
  PackBased = 'Pack-based',
  SocialGroups = 'Social groups',
  SocialPods = 'Social pods',
  Solitary = 'Solitary',
  Varies = 'Varies'
}

export enum AnimalFamily {
  Accipitridae = 'Accipitridae',
  Agamidae = 'Agamidae',
  Ailuridae = 'Ailuridae',
  Alcidae = 'Alcidae',
  Ambystomatidae = 'Ambystomatidae',
  Antilocapridae = 'Antilocapridae',
  Apterygidae = 'Apterygidae',
  Atelidae = 'Atelidae',
  Balaenicipitidae = 'Balaenicipitidae',
  Balaenopteridae = 'Balaenopteridae',
  Boidae = 'Boidae',
  Bovidae = 'Bovidae',
  Bradypodidae = 'Bradypodidae',
  Callitrichidae = 'Callitrichidae',
  Canidae = 'Canidae',
  Caviidae = 'Caviidae',
  Cercopithecidae = 'Cercopithecidae',
  Cheloniidae = 'Cheloniidae',
  Ciconiidae = 'Ciconiidae',
  Crocodylidae = 'Crocodylidae',
  Dasyuridae = 'Dasyuridae',
  Delphinidae = 'Delphinidae',
  Elephantidae = 'Elephantidae',
  Equidae = 'Equidae',
  Erinaceidae = 'Erinaceidae',
  Felidae = 'Felidae',
  Giraffidae = 'Giraffidae',
  Hominidae = 'Hominidae',
  Hylobatidae = 'Hylobatidae',
  Iguanidae = 'Iguanidae',
  Macropodidae = 'Macropodidae',
  Mephitidae = 'Mephitidae',
  Mustelidae = 'Mustelidae',
  Odobenidae = 'Odobenidae',
  Otariidae = 'Otariidae',
  Phascolarctidae = 'Phascolarctidae',
  Phocidae = 'Phocidae',
  Phyllostomidae = 'Phyllostomidae',
  Pitheciidae = 'Pitheciidae',
  Pteropodidae = 'Pteropodidae',
  Rhinocerotidae = 'Rhinocerotidae',
  Strigidae = 'Strigidae',
  Suidae = 'Suidae',
  Testudinidae = 'Testudinidae',
  Ursidae = 'Ursidae',
  Varanidae = 'Varanidae',
  Vespertilionidae = 'Vespertilionidae'
}
export interface Animals {
    name: string;
    diet: Diet;
    socialStructure: SocialStructure;
    conservationStatus: ConservationStatus;
    family: AnimalFamily;   
}
