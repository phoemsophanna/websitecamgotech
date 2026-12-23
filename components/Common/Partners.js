import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper";
import { api } from "@/utils/config";
import AnimatedText from "./AnimatedText";
import useToggleTheme from "@/utils/useToggleTheme";

const Partners = ({ technologies, background, isThemeDark }) => {
	const { isThemeDark: themeDark } = useToggleTheme();
	const dark = isThemeDark !== undefined ? isThemeDark : themeDark;
	return (
		<>
			<div className="partner-area homepage" style={{background: `${dark ? "linear-gradient(135deg, #0E0E11 0%, #060607 45%, #000000 100%)" : "linear-gradient(60deg, #010522 0%, #000A3B 50%, #010D49 85%, #000C40 100%)"} `}}>
				<div className="partner-marquee">
					<div className="section-title">
						<AnimatedText as="h2" className="title" html={"Our Technology"} />
					</div>
					<div className="container-fluid">
						<div className="partner-track">
							{technologies.map((el, index) => (
								<div className="partner-card" key={`first-${index}`}>
									<a href="#">
										<img
											src={`${api.FILE_URI}${el.image}`}
											alt={`Camgotech Technology | ${el.title}`}
										/>

										<img
											src={`${api.FILE_URI}${el.image}`}
											alt={`Camgotech Technology | ${el.title}`}
										/>
									</a>

									<div className="title">
										<h2>{el.title}</h2>
									</div>
								</div>
							))}
							{technologies.map((el, index) => (
								<div className="partner-card" key={`second-${index}`}>
									<a href="#">
										<img
											src={`${api.FILE_URI}${el.image}`}
											alt={`Camgotech Technology | ${el.title}`}
										/>

										<img
											src={`${api.FILE_URI}${el.image}`}
											alt={`Camgotech Technology | ${el.title}`}
										/>
									</a>

									<div className="title">
										<h2>{el.title}</h2>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

Partners.defaultProps = {
	technologies: [],
};

export default Partners;
