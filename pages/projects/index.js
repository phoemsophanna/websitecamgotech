import React, { useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Footer from "@/components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import Head from "next/head";
import { api } from "@/utils/config";
import GlobalContext from "@/utils/global-context";
import { NextSeo } from "next-seo";
import { useInView } from "react-intersection-observer";
import { Swiper, SwiperSlide } from "swiper/react";
import Script from "next/script";
import AnimatedText from "@/components/Common/AnimatedText";
import useToggleTheme from "@/utils/useToggleTheme";
import useHeaderHeight from "@/utils/useHeaderHeight";
import { gsap } from "gsap";

const NUMBER_OF_USERS_TO_FETCH = 12;

export default function Projects(props) {
	const global = useContext(GlobalContext);
	const [isAll, setIsAll] = useState(false);
	const [projectCategory, setProjectCategory] = useState([]);
	const [projects, setProjects] = useState([]);
	const [data, setData] = useState([]);
	const [setting, setSetting] = useState(null);
	const [offset, setOffset] = useState(NUMBER_OF_USERS_TO_FETCH);
	const [allowScroll, setAllowScroll] = useState(true);
	const { isThemeDark } = useToggleTheme();
	const { ref, inView } = useInView();
	const headerHeight = useHeaderHeight();
	const pageRef = useRef(null);
	const gridRef = useRef(null);
	const isFirstLoadRef = useRef(true);

	const scrollToProjects = () => {
		const container = document.getElementById("Container");
		const categoryBar = document.querySelector(".projects-area .swiper-category");
		if (!container) return;
		const offset = headerHeight + (categoryBar?.offsetHeight || 0);
		window.scrollTo({ top: container.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
	};

	const handleSelectTypeProject = (id) => {
		setProjectCategory((state) => state.map((el) => ({ ...el, isActive: el.id === id })));
		if (id != 0) {
			setIsAll(false);
			// setProjects(data ? data.filter((el) => el.category_id === id) : []);
			getProjects(id);
		} else {
			setIsAll(true);
			// setProjects(data ? data : []);
			getProjects('all');
		}
	};

	async function getProjects(categoryId) {
		const response = await fetch(`${api.BASE_URL}/project-list?page=1&size=${offset}&categoryId=${categoryId}`);
		const responseData = await response.json();
		if (responseData.status == "success") {
			setProjects(responseData.projects);
			setData(responseData.projects);
		}
	}

	useEffect(() => {
		setSetting(props?.settings.project);
		setProjectCategory(props?.projectCategory.map((el) => ({ ...el, isActive: false })));
		const categoryId = props?.projectCategory.find((el, index) => index == 0);
		if (categoryId?.id) {
			handleSelectTypeProject(categoryId.id);
		}
	}, []);

	// Entrance animation for header description & category bar
	useEffect(() => {
		if (!pageRef.current) return;
		const ctx = gsap.context(() => {
			gsap.fromTo(
				".projects-page-desc",
				{ opacity: 0, y: 24, filter: "blur(6px)" },
				{ opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, delay: 0.7, ease: "power2.out", clearProps: "filter" }
			);
			gsap.fromTo(
				".projects-page .swiper-category",
				{ opacity: 0, y: 20 },
				{ opacity: 1, y: 0, duration: 1.1, delay: 0.95, ease: "power2.out" }
			);
		}, pageRef);

		return () => ctx.revert();
	}, []);

	// Staggered GSAP reveal whenever projects list updates (initial load + category switch)
	useEffect(() => {
		if (!gridRef.current || projects.length === 0) return;
		const cards = gridRef.current.querySelectorAll(".project-card-col");
		if (!cards.length) return;

		const isInitial = isFirstLoadRef.current;
		isFirstLoadRef.current = false;

		const ctx = gsap.context(() => {
			gsap.fromTo(
				cards,
				{
					opacity: 0,
					y: 44,
					scale: 0.96,
					filter: "blur(8px)",
				},
				{
					opacity: 1,
					y: 0,
					scale: 1,
					filter: "blur(0px)",
					delay: isInitial ? 0.9 : 0.25,
					duration: isInitial ? 1.3 : 1.1,
					stagger: isInitial ? 0.18 : 0.14,
					ease: "power2.out",
					clearProps: "transform,filter",
				}
			);
		}, gridRef);

		return () => ctx.revert();
	}, [projects]);

	return (
		<>
			<Head>
				<title>Our Project - Camgotech</title>
				<meta name="description" content={props?.settings?.meta?.metaDesc} />
				<link rel="author" href="https://camgotech.com/" />
				<meta name="author" content="camgotech" />
				<meta name="keywords" content={props?.settings?.meta?.metaKeyword} />
				<meta property="og:title" content="Our Project - Camgotech" />
				<meta property="og:description" content={props?.settings?.meta?.metaDesc} />
				<meta property="og:image" content={`${api.FILE_URI}${props?.settings?.meta?.image}`} />
				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:title" content="Our Project - Camgotech" />
				<meta name="twitter:description" content={props?.settings?.meta?.metaDesc} />
				<meta name="twitter:image" content={`${api.FILE_URI}${props?.settings?.meta?.image}`} />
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

			<div ref={pageRef} className="projects-area project-bg projects-page" style={{ borderTop: "0px solid", overflow: "visible", backgroundImage: `url(${isThemeDark ? "/images/1.Black-Darkness.webp" : "/images/theme_blue.jpg"})`, backgroundRepeat: "no-repeat", backgroundSize: "cover" }}>
				<div className="container">
					<div className="section-title">
						<span style={{visibility: "hidden"}}>OUR PROJECTS</span>
						<AnimatedText as="h2" className="title" html={setting?.title} />
						{/* <h2 dangerouslySetInnerHTML={{ __html: setting?.title }}></h2> */}
						<p className="projects-page-desc" style={{ fontSize: "19px" }} dangerouslySetInnerHTML={{ __html: setting?.description }}></p>
					</div>
					<div className="swiper-category" style={{ position: "sticky", top: headerHeight, zIndex: 5 }}>
						<Swiper 
							slidesPerView="auto"
							freeMode={true} 
						>
							{projectCategory?.map((el, index) => (
								<SwiperSlide key={index} className={el.isActive ? "filter mixitup-control-active" : "filter"} onClick={() => { handleSelectTypeProject(el.id); scrollToProjects(); }}>
									{el.name}
								</SwiperSlide>
							))}
							<SwiperSlide className={isAll ? "filter mixitup-control-active" : "filter"} onClick={() => { handleSelectTypeProject(0); scrollToProjects(); }}>
								All
							</SwiperSlide>
						</Swiper>
					</div>
					{/* <ul className="projects-filter-menu with-background">
						<li className={isAll ? "filter mixitup-control-active" : "filter"} onClick={() => handleSelectTypeProject(0)}>
							All
						</li>
						{projectCategory?.map((el, index) => (
							<li key={index} className={el.isActive ? "filter mixitup-control-active" : "filter"} onClick={() => handleSelectTypeProject(el.id)}>
								{el.name}
							</li>
						))}
					</ul> */}

					<div id="Container" ref={gridRef} className="row justify-content-center">
						{projects?.map((el, index) => (
							<div className="col-lg-4 col-md-6 project-card-col" key={el.id || index}>
								<div className="single-projects-item">
									<div className="projects-image">
										<a href={el.websiteLink} target="_blank" rel="noreferrer">
											<img src={`${api.FILE_URI}${el.image}`} alt={el.image} />
										</a>
									</div>
									<div className="projects-content">
										<h3>
											<a href={el.websiteLink} target="_blank" rel="noreferrer">
												{el.title}
											</a>
										</h3>
										<ul className="projects-social" style={{ paddingLeft: "0px" }}>
											{el.websiteLink && (
												<li>
													<a href={el.websiteLink} target="_blank" rel="noreferrer">
														<i className="ri-global-line"></i>
													</a>
												</li>
											)}
											{el.appStore && (
												<li>
													<a href={el.appStore} target="_blank" rel="noreferrer">
														<i className="ri-app-store-fill"></i>
													</a>
												</li>
											)}
											{el.playStore && (
												<li>
													<a href={el.playStore} target="_blank" rel="noreferrer">
														<i className="ri-google-play-fill"></i>
													</a>
												</li>
											)}

											{el.facebookLink && (
												<li>
													<a href={el.facebookLink} target="_blank" rel="noreferrer">
														<i className="ri-facebook-fill"></i>
													</a>
												</li>
											)}

											{el.instagramLink && (
												<li>
													<a href={el.instagramLink} target="_blank" rel="noreferrer">
														<i className="ri-instagram-line"></i>
													</a>
												</li>
											)}

											{el.telegramLink && (
												<li>
													<a href={el.telegramLink} target="_blank" rel="noreferrer">
														<i className="ri-telegram-line"></i>
													</a>
												</li>
											)}
											{el.tiktokLink && (
												<li>
													<a href={el.tiktokLink} target="_blank" rel="noreferrer">
														<i className="ri-tiktok-fill"></i>
													</a>
												</li>
											)}
										</ul>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>

				<div className="projects-bg-shape-1">
					<img src="/images/projects/projects-bg-shape.png" alt="image" />
				</div>
			</div>
			{/* <div ref={ref}></div> */}

			<Footer />
		</>
	);
}

export async function getStaticProps() {
	// fetch single post detail
	const response = await fetch(`${api.BASE_URL}/project-page`);
	const data = await response.json();
	return {
		props: data,
		revalidate: 1,
	};
}
