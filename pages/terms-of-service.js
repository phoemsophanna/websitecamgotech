import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import CTO from "@/components/Common/CTO";
import Footer from "@/components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import { api } from "@/utils/config";
import GlobalContext from "@/utils/global-context";
import axios from "axios";
import Head from "next/head";
import { NextSeo } from "next-seo";
import Script from "next/script";
import useToggleTheme from "@/utils/useToggleTheme";

export default function TermsOfService() {
	const global = useContext(GlobalContext);
	const [termService, setTermService] = useState(null);
	const [meta, setMeta] = useState(null);
	const { isThemeDark } = useToggleTheme();

	useEffect(() => {
		async function fetchTermService() {
			try {
				const url = `${api.BASE_URL}/term-service-page`;
				const response = await axios.get(url);
				console.log(response);
				setTermService(response.data?.termService);
				setMeta(response.data?.meta);
			} catch (error) {
				console.log(error);
			}
		}
		fetchTermService();
	}, []);
	return (
		<>
			<Head>
				<title>Term of Service - Camgotech</title>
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
				title="Term of Service | Camgotech"
				description={meta?.metaDesc}
				canonical="https://camgotech.com/terms-of-service"
				openGraph={{
					url: "https://camgotech.com/terms-of-service",
					title: "Term of Service | Camgotech",
					description: meta?.metaDesc,
					images: [
						{
							url: `${api.FILE_URI}${meta?.image}`,
							width: 800,
							height: 600,
							alt: "about camgotech",
							type: "image/*",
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
						content: meta?.metaKeyword,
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

			<div className="terms-of-service-area" style={{ background: `${isThemeDark ? "linear-gradient(135deg, #0E0E11 0%, #060607 45%, #000000 100%)" : "linear-gradient(60deg, #010522 0%, #000A3B 50%, #010D49 85%, #000C40 100%)"} ` }}>
				<div className="container">
					<div className="row justify-content-center">
						<div className="col-lg-10 col-md-12">
							<div className="terms-of-service-content">
								<div className="terms-of-service-image">
									<img src={`${api.FILE_URI}${termService?.thumbnail}`} alt={`CAMGOTECH | ${termService?.thumbnail}`} />
								</div>
								<div dangerouslySetInnerHTML={{ __html: termService?.description }}></div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* <CTO /> */}

			<Footer />
		</>
	);
}
