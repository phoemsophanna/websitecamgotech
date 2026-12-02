import React from "react";
import Link from "next/link";
import AnimatedText from "../Common/AnimatedText";
import useToggleTheme from "@/utils/useToggleTheme";

const CareerContent = ({ careers, telegramLink, background }) => {
	const { isThemeDark } = useToggleTheme();

	return (
		<>
			<div className="career-area" style={{ background: `${isThemeDark ? "linear-gradient(135deg, #0E0E11 0%, #060607 45%, #000000 100%)" : "linear-gradient(60deg, #010522 0%, #000A3B 50%, #010D49 85%, #000C40 100%)"} ` }}>
				<div className="container">
					<div className="section-title">
						<span style={{visibility: "hidden"}}>Career</span>
						<AnimatedText as="h2" className="title" html="When You Have Jobs In Multiple <b>Locations</b>" />
					</div>

					{careers.map((el, index) => (
						<div className="career-item" key={index}>
							<div className="row align-items-center">
								<div className="col-lg-9 col-md-9">
									<div className="career-content">
										<h3>
											<Link href={`/career/${el.id}`}>
												<a>{el.title}</a>
											</Link>
										</h3>
										<p>{el.summary}</p>
										<ul className="list">
											<li>
												<span>Location:</span> {el.location}
											</li>
											<li>
												<span>Type:</span> {el.type}
											</li>
										</ul>
									</div>
								</div>
								<div className="col-lg-3 col-md-3">
									<div className="career-group-btn">
										<div className="career-btn text-end">
											<Link href={`/career/${el.id}`}>
												<span className="default-btn">
													View Detail
												</span>
											</Link>
										</div>
										<div className="career-btn text-end">
											<a href={telegramLink} target="_blank" rel="noreferrer" className="default-btn">
												Submit a Resume
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</>
	);
};

CareerContent.defaultProps = {
	careers: [],
};

export default CareerContent;
