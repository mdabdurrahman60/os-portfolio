import useOSStore from "../../store/useOSStore";
import Notepad from "./Notepad";
import TextEditApp from "./TextEdit";

const TextEditor = ({ skill, os }) => {
  if (os === "windows") return <Notepad skill={skill} />;
  return <TextEditApp skill={skill} />;
};

export default TextEditor;