export type GalleryCategory = "All" | "Cars" | "Motorcycles";

export type GalleryImage = {
  id: string;
  title: string;
  tags: Array<Exclude<GalleryCategory, "All">>;
  imageUrl: string;
  spec: string;
  location: string;
};

export const galleryImages: GalleryImage[] = [
  {
    id: "gt3-pitlane",
    title: "GT3 Pitlane",
    tags: ["Cars"],
    imageUrl:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=85",
    spec: "1/1000 · f/2.8 · ISO 400",
    location: "Nordschleife",
  },
  {
    id: "ducati-apex",
    title: "Apex Line",
    tags: ["Motorcycles"],
    imageUrl:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=85",
    spec: "1/640 · f/4 · ISO 320",
    location: "Canyon Pass",
  },
  {
    id: "heritage-garage",
    title: "Heritage Garage",
    tags: ["Cars", "Motorcycles"],
    imageUrl:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=85",
    spec: "1/250 · f/1.8 · ISO 800",
    location: "Private Collection",
  },
  {
    id: "night-runner",
    title: "Night Runner",
    tags: ["Cars"],
    imageUrl:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1600&q=85",
    spec: "1/125 · f/2 · ISO 1250",
    location: "Downtown Grid",
  },
  {
    id: "scrambler-dust",
    title: "Dust Trail",
    tags: ["Motorcycles"],
    imageUrl:
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1600&q=85",
    spec: "1/1600 · f/3.5 · ISO 200",
    location: "Desert Test Road",
  },
  {
    id: "detail-study",
    title: "Detail Study",
    tags: ["Cars", "Motorcycles"],
    imageUrl:
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1600&q=85",
    spec: "1/500 · f/2.8 · ISO 640",
    location: "Studio Bay 02",
  },
];

export const filterGalleryImages = (images: GalleryImage[], category: GalleryCategory) => {
  if (category === "All") return images;

  return images.filter((image) => image.tags.includes(category));
};
