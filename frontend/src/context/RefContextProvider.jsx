import { useRef } from "react";
import RefContext from "./RefContext";

const RefContextProvider = ({ children }) => {
	const projectRef = useRef(null);
	const contactRef = useRef(null);
	return (
		<RefContext.Provider value={{ projectRef, contactRef }}>
			{children}
		</RefContext.Provider>
	);
};

export default RefContextProvider;
