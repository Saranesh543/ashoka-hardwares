import { ProjectUseCase } from "./types";

export const projects: ProjectUseCase[] = [
  {
    id: "proj1",
    title: "Home Renovation",
    description: "Everything you need to give your home a fresh look.",
    icon: "Home",
    categoryIds: ["c1", "c2", "c4"] // Paints, Hardware, Electrical
  },
  {
    id: "proj2",
    title: "New Construction",
    description: "Building materials for your new construction project.",
    icon: "Building2",
    categoryIds: ["c6", "c7", "c8"] // Pipes, Fittings, Building Supplies
  },
  {
    id: "proj3",
    title: "Plumbing Work",
    description: "Pipes, fittings, and tools for plumbing.",
    icon: "Droplets",
    categoryIds: ["c3", "c6", "c7"] // Plumbing, Pipes, Fittings
  },
  {
    id: "proj4",
    title: "Electrical Work",
    description: "Wires, switches, and electrical accessories.",
    icon: "Zap",
    categoryIds: ["c4"] // Electrical
  },
  {
    id: "proj5",
    title: "Painting Work",
    description: "Paints, brushes, and accessories.",
    icon: "Paintbrush",
    categoryIds: ["c1"] // Paints
  },
  {
    id: "proj6",
    title: "Repairs & Fixes",
    description: "Tools and hardware for everyday fixes.",
    icon: "Wrench",
    categoryIds: ["c2", "c5"] // Hardware, Tools
  }
];
