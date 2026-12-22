import React, { useContext, useEffect } from "react";
import Link from "next/link";
import Footer from "@/components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import Head from "next/head";
import { api } from "@/utils/config";
import GlobalContext from "@/utils/global-context";
import { NextSeo } from "next-seo";
import { Swiper, SwiperSlide } from "swiper/react";
import Script from "next/script";
import AnimatedText from "@/components/Common/AnimatedText";
import useToggleTheme from "@/utils/useToggleTheme";
import useHeaderHeight from "@/utils/useHeaderHeight";

export async function getStaticProps() {
	// fetch single post detail
	const response = await fetch(`${api.BASE_URL}/web-hosting-page`);
	const data = await response.json();
	return {
		props: data,
		revalidate: 1,
	};
}

export default function WebHosting(props) {
	const global = useContext(GlobalContext);
	const [currentPage, setCurrentPage] = React.useState(props?.hostingGroup?.[0]?.id ?? null);
	const [plans, setPlans] = React.useState(props?.hostingList || []);
	const [group, setGroup] = React.useState(props?.hostingGroup || []);
	const [defaultPlan, setDefaultPlan] = React.useState(props?.defaultPlan || []);
	const [settings, setSettings] = React.useState(props?.settings || null);
	const [meta, setMeta] = React.useState(props?.meta || null);
	const { isThemeDark } = useToggleTheme();

	useEffect(() => {
		fetch(`${api.BASE_URL}/web-hosting-page`)
			.then((res) => res.json())
			.then((data) => {
				if (data.status === "success") {
					setGroup(data.hostingGroup);
					setSettings(data.settings);
					setPlans(data.hostingList);
					setDefaultPlan(data.defaultPlan);
					setCurrentPage(data.hostingGroup?.[0]?.id ?? null);
					setMeta(data.meta);
				}
			});
	}, []);

	const handleChangeGroup = (id) => {
		setCurrentPage(id);
	};

	const headerHeight = useHeaderHeight();

	const scrollToPlans = () => {
		const container = document.getElementById("Container");
		const categoryBar = document.querySelector(".pricing-area .swiper-category");
		if (!container) return;
		const offset = headerHeight + (categoryBar?.offsetHeight || 0);
		window.scrollTo({ top: container.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
	};

	return (
		<>
			<Head>
				<title>Web Hosting - Camgotech</title>
				<meta name="description" content={props?.meta?.metaDesc} />
				<link rel="author" href="https://camgotech.com/" />
				<meta name="author" content="camgotech" />
				<meta name="keywords" content={props?.meta?.metaKeyword} />
				<meta property="og:title" content="Web Hosting - Camgotech" />
				<meta property="og:description" content={props?.meta?.metaDesc} />
				<meta property="og:image" content={`${api.FILE_URI}${props?.meta?.image}`} />
				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:title" content="Web Hosting - Camgotech" />
				<meta name="twitter:description" content={props?.meta?.metaDesc} />
				<meta name="twitter:image" content={`${api.FILE_URI}${props?.meta?.image}`} />
				<Script
					src="https://www.googletagmanager.com/gtag/js?id=G-R5YFLGPENB"
					strategy="afterInteractive"
				/>

				<Script id="google-ads" strategy="afterInteractive">
					{`
						window.dataLayer = window.dataLayer || [];
						function gtag(){dataLayer.push(arguments);}
						gtag('js', new Date());
						gtag('config', 'G-R5YFLGPENB');
					`}
				</Script>
			</Head>
			<Navbar />

			{/* <div className="pricing-area pricing-bg" style={{ borderTop: "0px solid", overflow: "visible", backgroundImage: `url(${isThemeDark ? "/images/3.web-hosting-black.webp" : "/images/3.web-hosting-ligh.webp"})`, backgroundRepeat: "no-repeat", backgroundSize: "cover" }}> */}
			<div className="pricing-area pricing-bg" style={{ borderTop: "0px solid", overflow: "visible", background: `${isThemeDark ? "linear-gradient(135deg, #0E0E11 0%, #060607 45%, #000000 100%)" : "linear-gradient(60deg, #010522 0%, #000A3B 50%, #010D49 85%, #000C40 100%)"} `}}>
				<div className="container">
					<div className="section-title">
						<span style={{visibility: "hidden"}}>WEB HOSTING</span>
						<AnimatedText as="h2" className="title" html={settings?.webHosting?.title} />
						{/* <h2 dangerouslySetInnerHTML={{ __html: settings?.webHosting?.title }}></h2> */}
						<p style={{ fontSize: "19px" }} dangerouslySetInnerHTML={{ __html: settings?.webHosting?.description }}></p>
					</div>

					{group.length > 0 ? (
						<div className="swiper-category" style={{ position: "sticky", top: headerHeight, zIndex: 5 }}>
							<Swiper
								slidesPerView="auto"
								freeMode={true} 
							>
								{group?.map((el, index) => (
									<SwiperSlide key={index} className={el.id === currentPage ? "filter mixitup-control-active" : "filter"} onClick={() => { handleChangeGroup(el.id); scrollToPlans(); }}>
										{el.title}
									</SwiperSlide>
								))}
							</Swiper>
						</div>
						// <ul className="projects-filter-menu with-background">
						// 	{group.map((el, index) => (
						// 		<li
						// 			key={index}
						// 			onClick={() => handleChangeGroup(el.id)}
						// 			className={el.id === currentPage ? "filter mixitup-control-active" : "filter"}
						// 		>
						// 			{el.title}
						// 		</li>
						// 	))}
						// </ul>
					) : null}

					<div id="Container" className="row justify-content-center">
						{plans.length > 0
							? plans.map((el, index) =>
									el.hostingGroup && JSON.parse(el.hostingGroup).includes(`${currentPage}`) ? (
										<div className="col-lg-4 col-md-6" key={index}>
											<div className="single-pricing-card web-hosting-card" data-aos="fade-up" data-aos-delay="70" data-aos-duration="1000" data-aos-once="true">
												<h3>{el.type}</h3>
												<div className="price">
													{el.pricePerYear} <span>/ Year</span>
												</div>

												<ul className="pricing-list">
													<li>
														<i className="ri-check-fill"></i> Data Storage: {el.dataStorage}
													</li>
													<li>
														<i className="ri-check-fill"></i> Bandwidth: {el.bandwidth}
													</li>
													<li>
														<i className="ri-check-fill"></i> Email account: {el.emailAccounts}
													</li>
													<li>
														<i className="ri-check-fill"></i> Database: {el.database}
													</li>
													<li>
														<i className="ri-check-fill"></i> Domain add on: {el.domainAddOn}
													</li>
													<li>
														<i className="ri-check-fill"></i> Maximum hourly email send: {el.maxHourlyEmailSend}
													</li>
													<li>
														<i className="ri-check-fill"></i> Domain.com free: {el.isFreeDomain ? "Yes" : "No"}
													</li>
												</ul>
												<div className="pricing-btn">
													<a className="default-btn" href={global.data?.contact?.telegramLink} target="_blank">
														Choose Plan
													</a>
												</div>
												{el.isMostPopular ? (
													<div className="most-popular">
														<span style={{ backgroundColor: `color-mix(in srgb, ${el.mostPopularColor} 10%, transparent)`, border: `1px solid color-mix(in srgb, ${el.mostPopularColor} 50%, transparent)` }}>Most Popular</span>
													</div>
												) : null}
												{el.isGoodSpeed ? (
													<div className="good-speed">
														<span style={{ backgroundColor: `color-mix(in srgb, ${el.goodSpeedColor} 10%, transparent)`, border: `1px solid color-mix(in srgb, ${el.goodSpeedColor} 50%, transparent)` }}>Good Speed</span>
													</div>
												) : null}
											</div>
										</div>
									) : null
							  )
							: null}
					</div>
					{defaultPlan.length > 0 ? (
						<>
							<div className="section-title" style={{ marginTop: "30px" }}>
								<p style={{ fontSize: "24px", fontWeight: 600, display: "inline-block", fontFamily: "'jost', sans-serif" }}>
									All plans also include these benefits
								</p>
							</div>
							<div className="single-pricing-card list-benifit" style={{ padding: "0px", backgroundColor: "transparent", border: "none" }}>
								<ul className="row pricing-list px-3">
									{defaultPlan.map((el, index) => (
										<li
											className="col-md-4"
											style={index === defaultPlan.length - 1 ? { marginBottom: "20px" } : null}
											key={index}
											data-aos="fade-up"
											data-aos-delay={70}
											data-aos-duration={1000}
											data-aos-once="true"
										>
											<i className="ri-check-fill"></i> {el.title}
										</li>
									))}
								</ul>
							</div>
						</>
					) : null}
				</div>
				{/* <div className="projects-bg-shape-1">
					<img src="/images/projects/projects-bg-shape.png" alt="image" />
				</div> */}
			</div>

			<Footer />
		</>
	);
}
