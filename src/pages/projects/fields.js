import { PROJECT_STATUS } from "../../utils/constants";

export const projectFields = [
  { name: "name", label: "Project name", required: true },
  { name: "description", label: "Description", type: "textarea" },
];

// The backend accepts status only on update.
export const projectEditFields = [...projectFields, { name: "status", label: "Status", options: PROJECT_STATUS }];
