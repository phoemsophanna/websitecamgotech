import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper";
import Link from "next/link";
import { api } from "@/utils/config";
import { DateTimeFormat } from "@/utils/DateTimeFormate";
import AnimatedText from "./AnimatedText";

const Article = ({ articles, setting, color = null, background, isThemeDark }) => {
	const swiperRef = React.useRef();

	return (
		<>
			{/* <div className={`blog-area homepage`} style={{backgroundImage: `url(${background})`,backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat"}}> */}
			<div className={`blog-area homepage`} style={{background: `${isThemeDark ? "linear-gradient(135deg, #000000 0%, #111113 45%, #000000 100%)" : "linear-gradient(135deg, #010522 0%, #010e4f 50%, #010522 100%)" }`}}>
				<div className="container">
					<div className="section-title">
						<span>ARTICLE</span>
						<AnimatedText as="h2" className="title" html={setting?.title} />
						{/* <h2 dangerouslySetInnerHTML={{ __html: setting?.title }}></h2> */}
						<p style={{ fontSize: "19px" }} dangerouslySetInnerHTML={{ __html: setting?.description }}></p>
					</div>
					<div className="section-content">
						{/* <div className="swiper-button-prev" onClick={() => swiperRef.current?.slidePrev()}></div>
						<div className="swiper-button-next" onClick={() => swiperRef.current?.slideNext()}></div> */}
						<Swiper
							slidesPerView={2}
							spaceBetween={30}
							onBeforeInit={(swiper) => {
								swiperRef.current = swiper;
							}}
							autoplay={{
								delay: 6000,
								disableOnInteraction: true,
							}}
							breakpoints={{
								0: {
									slidesPerView: 1,
									spaceBetween: 15,
								},
								768: {
									slidesPerView: 2,
									spaceBetween: 30,
								},
							}}
							modules={[Autoplay]}
							className="mySwiper blog-slides"
							data-aos="fade-up"
							data-aos-delay="80"
							data-aos-duration="800"
							data-aos-once="true"
						>
							{articles.map((el, index) => (
								<SwiperSlide key={index}>
									<div className="blog-card">
										<div className="row align-items-center">
											<div className="col-md-6">
												<div className="blog-image">
													<Link href={`/blog/${el.id}`}>
														<a>
															<img src={`${api.FILE_URI}${el.image}`} alt={`${el.title}|${el.image}`} />
														</a>
													</Link>
												</div>
											</div>
											<div className="col-md-6">
												<div className="blog-content">
													<h3>
														<Link href={`/blog/${el.id}`}>
															<a className="text-truncate-3">{el.title}</a>
														</Link>
													</h3>
													{
														el.summary ? (
															<p className="d-none d-md-inline-block">{el.summary}</p>
														) : ""
													}
													<div>
														<div className="date">{DateTimeFormat(el.created_at)}</div>
													</div>
													<Link href={`/blog/${el.id}`}>
														<a className="default-btn mt-3">Read More</a>
													</Link>
												</div>
											</div>
										</div>
									</div>
								</SwiperSlide>
							))}
						</Swiper>
					</div>
				</div>
			</div>
		</>
	);
};

Article.defaultProps = {
	articles: [],
};

export default Article;
