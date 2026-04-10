import projects from "./projects";
import skills from "./skills";

const filesystem = {
  Projects: {
    type: "folder",
    icon: "📁",
    items: projects.map((p) => ({
      ...p,
      type: "project",
    })),
  },
  Skills: {
    type: "folder",
    icon: "⚡",
    items: skills.map((s) => ({
      ...s,
      type: "skill",
    })),
  },
  About: {
    type: "file",
    icon: "👤",
    appType: "about",
  },
  Contact: {
    type: "file",
    icon: "📬",
    appType: "contact",
  },
};

export default filesystem;