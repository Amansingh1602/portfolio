import { createContext } from "react";

const RefContext = createContext({
	projectRef: { current: null },
	contactRef: { current: null },
});

export default RefContext;
