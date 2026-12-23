import React from "react";
import Link from "next/link";
import { Accordion, AccordionItem, AccordionItemHeading, AccordionItemButton, AccordionItemPanel } from "react-accessible-accordion";
import AnimatedText from "../Common/AnimatedText";

const FaqContent = ({ faqs, background, isThemeDark }) => {
	return (
		<>
			<div className="faq-area" style={{ background: `${isThemeDark ? "linear-gradient(135deg, #0E0E11 0%, #060607 45%, #000000 100%)" : "linear-gradient(60deg, #010522 0%, #000A3B 50%, #010D49 85%, #000C40 100%)"} ` }}>
				<div className="container">
					<div className="section-title">
						<span style={{visibility: "hidden"}}>FAQ</span>
						<AnimatedText as="h2" className="title" html="Frequently Ask Questions" />
					</div>

					<div className="faq-accordion">
						<Accordion allowMultipleExpanded={true} allowZeroExpanded={true}>
							{faqs.map((el, index) => (
								<AccordionItem uuid={index} key={index}>
									<AccordionItemHeading>
										<AccordionItemButton>{el.question}</AccordionItemButton>
									</AccordionItemHeading>
									<AccordionItemPanel>
										<p style={{ fontSize: "19px" }}>{el.answer}</p>
									</AccordionItemPanel>
								</AccordionItem>
							))}
						</Accordion>
					</div>
				</div>
			</div>
		</>
	);
};

FaqContent.defaultProps = {
	faqs: [],
};

export default FaqContent;
