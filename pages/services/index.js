import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import AllServicesCardStyle2 from "@/components/Services/AllServicesCardStyle2";
import Footer from "@/components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import Skills from "@/components/Common/Skills";
import Head from "next/head";
import { api } from "@/utils/config";
import GlobalContext from "@/utils/global-context";
import { NextSeo } from "next-seo";
import Script from "next/script";
import useToggleTheme from "@/utils/useToggleTheme";

export async function getStaticProps() {
	try {
		const response = await fetch(`${api.BASE_URL}/service-page`);
		if (!response.ok) {
			return {
				props: { services: [], skillsets: [], settings: null },
				revalidate: 60,
			};
		}
		const data = await response.json();
		return {
			props: data,
			revalidate: 60,
		};
	} catch (error) {
		console.error("Error in getStaticProps (/services):", error);
		return {
			props: { services: [], skillsets: [], settings: null },
			revalidate: 60,
		};
	}
}

export default function Services2(props) {
	const global = useContext(GlobalContext);
	const [services, setServices] = useState(props?.services || []);
	const [skillsets, setSkillset] = useState(props?.skillsets || []);
	const [settings, setSettings] = useState(props?.settings || null);
	const { isThemeDark } = useToggleTheme();
	useEffect(() => {
		fetch(`${api.BASE_URL}/service-page`)
			.then((res) => {
				if (!res.ok) {
					throw new Error(`HTTP ${res.status}`);
				}
				return res.json();
			})
			.then((data) => {
				if (data.status === "success") {
					setSettings(data.settings);
					setServices(data.services || []);
					setSkillset(data.skillsets || []);
				}
			})
			.catch((err) => {
				console.error("Error fetching /service-page:", err);
			});
	}, []);
	return (
		<>
			<Head>
				<title>Service - Camgotech</title>
				<meta name="description" content={props?.settings?.meta?.metaDesc} />
				<link rel="author" href="https://camgotech.com/" />
				<meta name="author" content="camgotech" />
				<meta name="keywords" content={props?.settings?.meta?.metaKeyword} />
				<meta property="og:title" content="Service - Camgotech" />
				<meta property="og:description" content={props?.settings?.meta?.metaDesc} />
				<meta property="og:image" content={`${api.FILE_URI}${props?.settings?.meta?.image}`} />
				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:title" content="Service - Camgotech" />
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

			<AllServicesCardStyle2 services={services} setting={settings?.service} background={`url(${isThemeDark ? "/images/1.Black-Darkness.webp" : "/images/theme_blue.jpg"})`} />

			<Skills bgColor="skill-area ptb-100 service-area" skillsets={skillsets} setting={settings?.skillset} isThemeDark={isThemeDark} background={`${isThemeDark ? "/images/1.Black-Darkness.webp" : "/images/theme_blue.jpg"}`} />

			<Footer />
		</>
	);
}
