import { useEffect, useState } from "react";

// Returns the fixed header height used as the sticky offset for in-page filter bars.
// Desktop subtracts 20px; mobile uses the full height.
const useHeaderHeight = () => {
	const [headerHeight, setHeaderHeight] = useState(0);

	useEffect(() => {
		const header = document.querySelector(".main-header-area #navbar");
		const updateHeaderHeight = () => {
			if (!header) return setHeaderHeight(0);
			setHeaderHeight(window.innerWidth >= 768 ? header.offsetHeight - 20 : header.offsetHeight);
		};
		updateHeaderHeight();
		window.addEventListener("resize", updateHeaderHeight);
		window.addEventListener("scroll", updateHeaderHeight);
		return () => {
			window.removeEventListener("resize", updateHeaderHeight);
			window.removeEventListener("scroll", updateHeaderHeight);
		};
	}, []);

	return headerHeight;
};

export default useHeaderHeight;
