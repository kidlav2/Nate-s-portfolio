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
    id: "car-series",
    title: "Automotive Series",
    category: "Car",
    coverImage: "/photos/car1.jpg",
    spec: "Vancouver, BC",
    location: "Vancouver",
    images: [
      { id: "car-01", imageUrl: "/photos/car1.jpg", alt: "Automotive photography by Nate Chan", spec: "Vancouver, BC" },
      { id: "car-02", imageUrl: "/photos/car2.jpg", alt: "Car detail shot by Nate Chan", spec: "Vancouver, BC" },
      { id: "car-03", imageUrl: "/photos/car3.jpg", alt: "Car photography by Nate Chan", spec: "Vancouver, BC" },
      { id: "car-04", imageUrl: "/photos/car4.jpg", alt: "Automotive portrait by Nate Chan", spec: "Vancouver, BC" },
    ],
  },
  {
    id: "moto-series",
    title: "Motorcycle Series",
    category: "Moto",
    coverImage: "/photos/moto1.jpg",
    spec: "Vancouver, BC",
    location: "Vancouver",
    images: [
      { id: "moto-01", imageUrl: "/photos/moto1.jpg", alt: "Motorcycle photography by Nate Chan", spec: "Vancouver, BC" },
      { id: "moto-02", imageUrl: "/photos/moto2.jpg", alt: "Motorcycle detail by Nate Chan", spec: "Vancouver, BC" },
      { id: "moto-03", imageUrl: "/photos/moto3.jpg", alt: "Motorcycle portrait by Nate Chan", spec: "Vancouver, BC" },
      { id: "moto-04", imageUrl: "/photos/moto4.jpg", alt: "Motorcycle shot by Nate Chan", spec: "Vancouver, BC" },
      { id: "moto-05", imageUrl: "/photos/moto5.jpg", alt: "Motorcycle on location by Nate Chan", spec: "Vancouver, BC" },
      { id: "moto-06", imageUrl: "/photos/moto6.jpg", alt: "Motorcycle study by Nate Chan", spec: "Vancouver, BC" },
    ],
  },
];

export const filterGalleryProjects = (projects: GalleryProject[], category: ProjectCategory) => {
  if (category === "All") return projects;

  return projects.filter((project) => project.category === category);
};
