import { createContext } from "react";

export const Values = createContext({
    projectTasks: [],
    deleateBtnTask: () => {},
    addTasks: () => {}
})