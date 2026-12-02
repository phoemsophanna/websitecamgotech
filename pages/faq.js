import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import NavbarTwo from "@/components/Layout/NavbarTwo";
import CTO from "@/components/Common/CTO";
import FaqContent from "@/components/FAQ/FaqContent";
import Footer from "@/components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import { api } from "@/utils/config";
import Head from "next/head";
import GlobalContext from "@/utils/global-context";
import Script from "next/script";
import useToggleTheme from "@/utils/useToggleTheme";

export async function getStaticProps() {
	// fetch single post detail
	const response = await fetch(`${api.BASE_URL}/faq-page`);
	const data = await response.json();
	return {
		props: data,
		revalidate: 1,
	};
}

export default function Faq(props) {
	const [faqs, setFaqs] = useState([]);
	const global = useContext(GlobalContext);
	const { isThemeDark } = useToggleTheme();

	useEffect(() => {
		setFaqs(props.faqs);
	}, [props]);

	return (
		<>
			<Head>
				<title>FAQ | Camgotech</title>
				<meta name="description" content={props?.meta?.metaDesc} />
				<link rel="author" href="https://camgotech.com/" />
				<meta name="author" content="camgotech" />
				<meta name="keywords" content={props?.meta?.metaKeyword} />
				<meta property="og:title" content="FAQ - Camgotech" />
				<meta property="og:description" content={props?.meta?.metaDesc} />
				<meta property="og:image" content={`${api.FILE_URI}${props?.meta?.image}`} />
				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:title" content="FAQ - Camgotech" />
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

			<FaqContent faqs={faqs} isThemeDark={isThemeDark} background={`${api.FILE_URI}${global.data?.pageBanner?.FaqPage}`} />

			<Footer />
		</>
	);
}
