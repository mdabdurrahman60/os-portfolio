import FileExplorer from "./fileExplorer/FileExplorer";
import ProjectViewer from "./projectViewer/ProjectViewer";
import TextEditor from "./textEditor/TextEditor";
import About from "./about/About";
import Contact from "./contact/Contact";
import Browser from "./browser/Browser";

const AppRenderer = ({ win, os }) => {
  switch (win.type) {
    case "explorer":
      return <FileExplorer folder={win.data} os={os} />;
    case "project":
      return <ProjectViewer project={win.data} os={os} />;
    case "skill":
      return <TextEditor skill={win.data} os={os} />;
    case "about":
      return <About os={os} />;
    case "contact":
      return <Contact os={os} />;
    case "browser":
      return <Browser url={win.data} os={os} />;
    default:
      return (
        <div className="flex items-center justify-center h-full text-white/40 text-sm">
          Unknown app type: {win.type}
        </div>
      );
  }
};

export default AppRenderer;