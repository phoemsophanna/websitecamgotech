import React, { useContext } from "react";
import Link from "next/link";
import Head from "next/head";
import { NextSeo } from "next-seo";
import Script from "next/script";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import AnimatedText from "@/components/Common/AnimatedText";
import GlobalContext from "@/utils/global-context";
import useToggleTheme from "@/utils/useToggleTheme";

const MAIN_PAGES = [
	{ label: "Home", href: "/" },
	{ label: "About Us", href: "/about" },
	{ label: "Services", href: "/services" },
	{ label: "Web Hosting", href: "/web-hosting" },
	{ label: "Our Projects", href: "/projects" },
	{ label: "Tech News", href: "/blog" },
	{ label: "Contact Us", href: "/contact" },
];

const RESOURCE_PAGES = [
	{ label: "Client's Feedback", href: "/testimonials" },
	{ label: "FAQ's", href: "/faq" },
	{ label: "Careers", href: "/career" },
	{ label: "Terms of Service", href: "/terms-of-service" },
	{ label: "Privacy Policy", href: "/privacy-policy" },
	{ label: "Sitemap", href: "/sitemap" },
];

export default function Sitemap() {
	const global = useContext(GlobalContext);
	const { isThemeDark } = useToggleTheme();
	const services = global?.data?.services || [];

	return (
		<>
			<Head>
				<title>Sitemap - Camgotech</title>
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
			<NextSeo
				title="Sitemap | Camgotech"
				description="Explore all pages and services available on Camgotech."
				canonical="https://camgotech.com/sitemap"
				openGraph={{
					url: "https://camgotech.com/sitemap",
					title: "Sitemap | Camgotech",
					description: "Explore all pages and services available on Camgotech.",
					site_name: "camgotech",
				}}
				twitter={{
					handle: "@camgotech",
					site: "@camgotech",
					cardType: "summary_large_image",
				}}
				additionalMetaTags={[
					{ name: "robots", content: "index, follow" },
					{ name: "author", content: "Camgotech" },
					{ name: "viewport", content: "width=device-width, initial-scale=1.0" },
				]}
			/>
			<Navbar />

			<div
				className="sitemap-area"
				style={{
					background: isThemeDark
						? "linear-gradient(135deg, #0E0E11 0%, #060607 45%, #000000 100%)"
						: "linear-gradient(60deg, #010522 0%, #000A3B 50%, #010D49 85%, #000C40 100%)",
				}}
			>
				<div className="container">
					<div className="section-title">
						<span style={{ visibility: "hidden" }}>SITEMAP</span>
						<AnimatedText as="h2" className="title" html="Sitemap" />
						<p>Quickly navigate all pages and services across Camgotech.</p>
					</div>

					<div className="row g-4">
						<div className="col-lg-4 col-md-6">
							<div className="sitemap-card">
								<h3>Main Pages</h3>
								<ul className="sitemap-list">
									{MAIN_PAGES.map((item) => (
										<li key={item.href}>
											<Link href={item.href}>
												<a>
													<i className="ri-arrow-right-s-line"></i>
													<span>{item.label}</span>
												</a>
											</Link>
										</li>
									))}
								</ul>
							</div>
						</div>

						<div className="col-lg-4 col-md-6">
							<div className="sitemap-card">
								<h3>Our Services</h3>
								<ul className="sitemap-list">
									{services.length > 0 ? (
										services.map((service) => (
											<li key={service.id || service.slug}>
												<Link href={`/services/${service.slug}`}>
													<a>
														<i className="ri-arrow-right-s-line"></i>
														<span>{service.title}</span>
													</a>
												</Link>
											</li>
										))
									) : (
										<li>
											<Link href="/services">
												<a>
													<i className="ri-arrow-right-s-line"></i>
													<span>All Services</span>
												</a>
											</Link>
										</li>
									)}
								</ul>
							</div>
						</div>

						<div className="col-lg-4 col-md-6">
							<div className="sitemap-card">
								<h3>Resources &amp; Legal</h3>
								<ul className="sitemap-list">
									{RESOURCE_PAGES.map((item) => (
										<li key={item.href}>
											<Link href={item.href}>
												<a>
													<i className="ri-arrow-right-s-line"></i>
													<span>{item.label}</span>
												</a>
											</Link>
										</li>
									))}
								</ul>
							</div>
						</div>
					</div>
				</div>
			</div>

			<Footer />
		</>
	);
}
