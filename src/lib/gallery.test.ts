import { describe, expect, it } from "vitest";
import { filterGalleryImages, type GalleryImage } from "./gallery";

const images: GalleryImage[] = [
  { id: "car", title: "Car", tags: ["Cars"], imageUrl: "/car.jpg", spec: "spec", location: "track" },
  { id: "bike", title: "Bike", tags: ["Motorcycles"], imageUrl: "/bike.jpg", spec: "spec", location: "road" },
  { id: "both", title: "Both", tags: ["Cars", "Motorcycles"], imageUrl: "/both.jpg", spec: "spec", location: "garage" },
];

describe("filterGalleryImages", () => {
  it("returns every image for All", () => {
    expect(filterGalleryImages(images, "All")).toHaveLength(3);
  });

  it("filters by tag and keeps multi-category images", () => {
    expect(filterGalleryImages(images, "Cars").map((image) => image.id)).toEqual(["car", "both"]);
    expect(filterGalleryImages(images, "Motorcycles").map((image) => image.id)).toEqual(["bike", "both"]);
  });
});
