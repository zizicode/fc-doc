import { FiEdit } from "react-icons/fi";
import { AiOutlineDelete } from "react-icons/ai";
import { MdLockOutline, MdPlayArrow } from "react-icons/md";
import { LuView } from "react-icons/lu";

export { FiEdit, AiOutlineDelete, MdLockOutline, MdPlayArrow, LuView };

export const Icons = {
  edit: FiEdit,
  delete: AiOutlineDelete,
  lock: MdLockOutline,
  play: MdPlayArrow,
  view: LuView,
};

export type IconKeys = keyof typeof Icons;
