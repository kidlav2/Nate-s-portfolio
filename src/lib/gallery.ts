export type ProjectCategory = "All" | "Car" | "Moto";

export type ProjectImage = {
  id: string;
  imageUrl: string;
  alt: string;
  spec: string;
};

export type GalleryProject = {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  coverImage: string;
  spec: string;
  location: string;
  images: ProjectImage[];
};

export const galleryProjects: GalleryProject[] = [
  {
    id: "porsche-911-night-session",
    title: "Porsche 911 Night Session",
    category: "Car",
    coverImage: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=82",
    spec: "1/125 · f/2 · ISO 1250",
    location: "Downtown Grid",
    images: [
      { id: "porsche-01", imageUrl: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1400&q=84", alt: "Porsche 911 photographed during a night session", spec: "1/125 · f/2 · ISO 1250" },
      { id: "porsche-02", imageUrl: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1400&q=84", alt: "Rear quarter detail of a sports car in low light", spec: "1/250 · f/2.8 · ISO 800" },
      { id: "porsche-03", imageUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=84", alt: "Classic performance car profile in a garage", spec: "1/320 · f/2.8 · ISO 640" },
    ],
  },
  {
    id: "ducati-apex-study",
    title: "Ducati Apex Study",
    category: "Moto",
    coverImage: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=82",
    spec: "1/640 · f/4 · ISO 320",
    location: "Canyon Pass",
    images: [
      { id: "ducati-01", imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=84", alt: "Motorcycle leaning into a canyon road apex", spec: "1/640 · f/4 · ISO 320" },
      { id: "ducati-02", imageUrl: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1400&q=84", alt: "Motorcycle portrait on open terrain", spec: "1/1600 · f/3.5 · ISO 200" },
      { id: "ducati-03", imageUrl: "https://images.unsplash.com/photo-1558980664-10e7170b5df9?auto=format&fit=crop&w=1400&q=84", alt: "Motorcycle detail shot with mechanical textures", spec: "1/500 · f/2.8 · ISO 500" },
    ],
  },
  {
    id: "heritage-garage-archive",
    title: "Heritage Garage Archive",
    category: "Car",
    coverImage: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=82",
    spec: "1/250 · f/1.8 · ISO 800",
    location: "Private Collection",
    images: [
      { id: "heritage-01", imageUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=84", alt: "Heritage car photographed in a private collection", spec: "1/250 · f/1.8 · ISO 800" },
      { id: "heritage-02", imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=84", alt: "Performance car staged near pit lane", spec: "1/1000 · f/2.8 · ISO 400" },
      { id: "heritage-03", imageUrl: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1400&q=84", alt: "Automotive detail study in studio light", spec: "1/500 · f/2.8 · ISO 640" },
    ],
  },
  {
    id: "scrambler-dust-run",
    title: "Scrambler Dust Run",
    category: "Moto",
    coverImage: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1200&q=82",
    spec: "1/1600 · f/3.5 · ISO 200",
    location: "Desert Test Road",
    images: [
      { id: "scrambler-01", imageUrl: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1400&q=84", alt: "Scrambler motorcycle on a dusty test road", spec: "1/1600 · f/3.5 · ISO 200" },
      { id: "scrambler-02", imageUrl: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=1400&q=84", alt: "Motorcycle in motion with rider silhouette", spec: "1/800 · f/4 · ISO 320" },
      { id: "scrambler-03", imageUrl: "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1400&q=84", alt: "Motorcycle cockpit and tank detail", spec: "1/400 · f/2.8 · ISO 500" },
    ],
  },
];

export const filterGalleryProjects = (projects: GalleryProject[], category: ProjectCategory) => {
  if (category === "All") return projects;

  return projects.filter((project) => project.category === category);
};
