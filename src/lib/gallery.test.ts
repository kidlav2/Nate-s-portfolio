import { describe, expect, it } from "vitest";
import { filterGalleryProjects, type GalleryProject } from "./gallery";

const projects: GalleryProject[] = [
  {
    id: "car-project",
    title: "Car Project",
    category: "Car",
    coverImage: "/car.jpg",
    spec: "1/500 · f/2.8 · ISO 400",
    location: "track",
    images: [{ id: "car-1", imageUrl: "/car-1.jpg", alt: "car", spec: "1/500 · f/2.8 · ISO 400" }],
  },
  {
    id: "moto-project",
    title: "Moto Project",
    category: "Moto",
    coverImage: "/moto.jpg",
    spec: "1/1000 · f/4 · ISO 320",
    location: "road",
    images: [{ id: "moto-1", imageUrl: "/moto-1.jpg", alt: "moto", spec: "1/1000 · f/4 · ISO 320" }],
  },
];

describe("filterGalleryProjects", () => {
  it("returns every project for All", () => {
    expect(filterGalleryProjects(projects, "All")).toHaveLength(2);
  });

  it("filters standalone projects by category", () => {
    expect(filterGalleryProjects(projects, "Car").map((project) => project.id)).toEqual(["car-project"]);
    expect(filterGalleryProjects(projects, "Moto").map((project) => project.id)).toEqual(["moto-project"]);
  });

  it("keeps album images attached to each filtered project", () => {
    expect(filterGalleryProjects(projects, "Car")[0].images[0].id).toBe("car-1");
  });
});
