import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import ServicesDetailsContent from "@/components/Services/ServicesDetailsContent";
import ServiceSlider from "@/components/Services/ServiceSlider";
import Footer from "@/components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import { useRouter } from "next/router";
import { api } from "@/utils/config";
import Head from "next/head";
import GlobalContext from "@/utils/global-context";
import { NextSeo } from "next-seo";
import Script from "next/script";
import useToggleTheme from "@/utils/useToggleTheme";

export async function getStaticPaths() {
	try {
		const response = await fetch(`${api.BASE_URL}/service-page`);
		if (!response.ok) {
			return { paths: [], fallback: true };
		}
		const data = await response.json();
		const services = Array.isArray(data?.services) ? data.services : [];

		const slugs = new Set();
		services.forEach((service) => {
			if (service?.slug) slugs.add(`${service.slug}`);
			if (service?.id) slugs.add(`${service.id}`);
		});

		return {
			paths: Array.from(slugs).map((slug) => ({
				params: { slug },
			})),
			fallback: true,
		};
	} catch (error) {
		console.error("Error in getStaticPaths:", error);
		return { paths: [], fallback: true };
	}
}

export async function getStaticProps({ params }) {
	try {
		const response = await fetch(`${api.BASE_URL}/service-detail/${params.slug}`);
		if (!response.ok) {
			return {
				props: { data: null, relatedServices: [], settings: null },
				revalidate: 60,
			};
		}
		const data = await response.json();
		return {
			props: data,
			revalidate: 60,
		};
	} catch (error) {
		console.error("Error in getStaticProps:", error);
		return {
			props: { data: null, relatedServices: [], settings: null },
			revalidate: 60,
		};
	}
}

export default function ServiceDetails(props) {
	const global = useContext(GlobalContext);
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const [service, setService] = useState(props?.data || null);
	const [settings, setSettings] = useState(props?.settings || null);
	const [relatedServices, setRelatedServices] = useState(props?.relatedServices || []);
	const { isThemeDark } = useToggleTheme();

	useEffect(() => {
		if (!router.isReady || !router.query.slug) return;
		setLoading(true);
		fetch(`${api.BASE_URL}/service-detail/${router.query.slug}`)
			.then((res) => res.json())
			.then((data) => {
				if (data.status === "success") {
					setService(data.data);
					setRelatedServices(data.relatedServices || []);
					setSettings(data.settings);
				}
				setLoading(false);
			})
			.catch((err) => {
				console.error(err);
				setLoading(false);
			});
	}, [router.isReady, router.query.slug]);

	return (
		<>
			<Head>
				<title>Service - Camgotech</title>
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
				title={`${props?.data?.title || service?.title || "Service"} | Camgotech`}
				description={props?.data?.metaDesc || service?.metaDesc}
				canonical={`https://www.camgotech.com/services/${props?.data?.slug || props?.data?.id || ""}`}
				openGraph={{
					url: `https://www.camgotech.com/services/${props?.data?.slug || props?.data?.id || ""}`,
					title: `${props?.data?.title || service?.title || "Service"} | Camgotech`,
					description: props?.data?.metaDesc || service?.metaDesc,
					images: [
						{
							url: `${api.FILE_URI}${props?.data?.image || service?.image || ""}`,
							width: 850,
							height: 650,
							alt: props?.data?.title || service?.title || "Service",
						},
					],
					site_name: "camgotech",
				}}
				twitter={{
					handle: "@camgotech",
					site: "@camgotech",
					cardType: "summary_large_image",
				}}
				additionalMetaTags={[
					{
						name: "keywords",
						content: props?.data?.metaKeyword,
					},
					{
						name: "robots",
						content: "index, follow",
					},
					{
						name: "author",
						content: "Camgotech",
					},
					{
						name: "viewport",
						content: "width=device-width, initial-scale=1.0",
					},
				]}
			/>
			<Navbar />

			{loading ? <div className="camgotech_spinner"></div> : null}

			{service ? <ServicesDetailsContent service={service} background={`${isThemeDark ? "/images/1.Black-Darkness.webp" : "/images/theme_blue.jpg"}`} /> : null}

			{relatedServices?.length > 0 ? (
				<div className="radius-0">
					<ServiceSlider isThemeDark={isThemeDark} hasBgColor={true} services={relatedServices} setting={settings?.service} background={`${isThemeDark ? "/images/1.Black-Darkness.webp" : "/images/theme_blue.jpg"}`} related_service={true} />
				</div>
			) : null}

			<Footer />
		</>
	);
}
