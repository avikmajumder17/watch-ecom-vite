import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { Link, Meta, NavLink, Outlet, Scripts, ScrollRestoration, ServerRouter, UNSAFE_withComponentProps, useLocation, useNavigate, useParams } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// node_modules/@react-router/dev/dist/config/defaults/entry.server.node.tsx
var entry_server_node_exports = /* @__PURE__ */ __exportAll({
	default: () => handleRequest,
	streamTimeout: () => streamTimeout
});
var streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
	if (request.method.toUpperCase() === "HEAD") return new Response(null, {
		status: responseStatusCode,
		headers: responseHeaders
	});
	return new Promise((resolve, reject) => {
		let shellRendered = false;
		let userAgent = request.headers.get("user-agent");
		let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
		let timeoutId = setTimeout(() => abort(), 6e3);
		const { pipe, abort } = renderToPipeableStream(/* @__PURE__ */ jsx(ServerRouter, {
			context: routerContext,
			url: request.url
		}), {
			[readyOption]() {
				shellRendered = true;
				const body = new PassThrough({ final(callback) {
					clearTimeout(timeoutId);
					timeoutId = void 0;
					callback();
				} });
				const stream = createReadableStreamFromReadable(body);
				responseHeaders.set("Content-Type", "text/html");
				pipe(body);
				resolve(new Response(stream, {
					headers: responseHeaders,
					status: responseStatusCode
				}));
			},
			onShellError(error) {
				reject(error);
			},
			onError(error) {
				responseStatusCode = 500;
				if (shellRendered) console.error(error);
			}
		});
	});
}
// src/assets/frontend/Sm/time/en_US/images/logo.svg
var logo_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'%20standalone='no'?%3e%3c!DOCTYPE%20svg%20PUBLIC%20'-//W3C//DTD%20SVG%201.1//EN'%20'http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd'%3e%3csvg%20version='1.1'%20id='Layer_1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20x='0px'%20y='0px'%20width='135px'%20height='42px'%20viewBox='0%200%20135%2042'%20enable-background='new%200%200%20135%2042'%20xml:space='preserve'%3e%3cimage%20id='image0'%20width='135'%20height='42'%20x='0'%20y='0'%20xlink:href='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIcAAAAqCAQAAAAzbICxAAAABGdBTUEAALGPC/xhBQAAACBjSFJN%20AAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAAmJLR0QA/4ePzL8AAAAHdElN%20RQflARUNDSxfVC9xAAAFpUlEQVRo3s2a32sdRRTHP7P3trlJekmDrbQpRVK1FqlSo1ZFW4oV8VdL%20rQj9Fyz40odCfBGfBEXEF30QH0SQgCg2tTZoS1utFiK9Cmoo2tYEMUXb0iYb0qS5u+vDbjYzs7Oz%20e3tD7n4DN3vmzJyZ+e6cObMzI1b/Q5XmcJLdwCA7rPp++i02fB7kgkU/zCaL1uUepjJqyAO3TE+T%20JmBt9Fu16rszaN9qoWMzD1vLVnFy1JCNqoPbNB0T0m+6fjrDykaL7uWMsi5Bjhqy4TpNm1gsvGDR%20PblUjSgOHQ9FTmXCxgbsNIXFo6OcocmuaU9K+iZuzyi5bLH6snh0dGdoVmRa2JuS/mJmyQoiVw2Z%20EKsn4/n4Ez6WNH28peScZp8yWb3NA9HTcZ4C+uimgwE6lFIHqXGNGrCBXoNeRp0u43Q4bI0rB6nh%208T0eG+htuP9qi9yyFJx+47iU8W+NjjkOK/Jk/NQFQC3KpeIQf0RPF7lo0Mso08vvidS1Ghm+NqL1%20GiQIAkAAQXqtSoscxnGjv5KSbb1WzNGi+mRc7lKcVk04n2pF199kVpEfNTR3jyKdYcRag0QF+HjU%20qeMjEOZsWovK0mrvJo1gX0yf11A5ldJhnpPkvXyUyNOnSF/yTB7DAh+PANHGbf64j0MpGit2OPE7%20drU3lYXpuNytL39WcpT/JHknnYk89yrS2cg1M8jwqBMgYD8XBAI/GiPZdLQSZU7znSS3Jd79Kh6T%20pCtcyFqICwR1vHn3uCOMOoIALwchrV6GjTGkyHqw3aX0oMYoK+1kBMzJ3W4nWvcIMI0QdUaslmkt%20lnNMkbdo+t2KNBR1MBVBOGMsJHQB7fPRQ1DXZ5EZXqMtzj3bajq64jAZYgMVZmKpg2cV7SG7MYGv%20khEuzboXFgVhjvICIbO8KWdvtbN0AZclucLTkrRdenNwmYuQIzzo9pXJVxDMT7MGtJqOKiiLP9U9%207lY0Q2BZ05pRIfH5YCOk1XQ4wFepdDyuaIaxfSiaISA5+YaEYCCk1XQEwJDiAKvj0Nqm7YFkukqA%20r2ZYxQowrGWiCJQcIa2eSgGucpptknw/ZwB9UTbHj3YziYl0P+9RAt7hVaZwmeA6I3y4QEg90f0i%200AHfKHRsif6rH/anuN6g1Z6od2tYg8ckV/iXG2qWAEcZT8WgY1SRdvEK4GhB9miWkcTQf5canwMn%202Jl0sgAoaWS0fu4IUVOkdWwF1rNOST2cbUao3bvKF3zAUd43kSFYliCjKKNjhPPcJckvMcxmJcc5%20/sw2E+Dgq0n7zfmEvBSTUIzRobvC88B2JaWWz4wwvHFTrrTP/aLQcUSR7qSdJ5SU0XxmAhxK2OJx%20AJRTSSuGs8BJJqTFdMBB7lP03+Y3VcLBV4LufNdF0k1KbJN2Ab2i0DHLGWmvo8LrSpiY5GR+UwEi%20piSUHQTza1ChukknJ+SyRaFDdQd9sZgZZHVCQA6j8k5poLpJwAyVWJopytwBP1l0OYKsmRQHByci%20IdCpCCHvpM8VZ3TYuvzLrRptbDegOJEFLnM2RVNnbKkakU6HfkEhyHH1wU28jokMvYzBlPQfmLKU%20mqAZaC0yOUuJDkicpzv04AJTKV3qoGQ4dlpLFY9poI3lBr2MI7yRkm5DeM1mioA2ljdMR+LYKYlt%20DIJ2JgednGP+2pEJA+wgubcwgBddhjpAP8a9hxg/c924T/61tUMDeFGrDtzSZSilRSY6KsazDEEV%20LO/XfBlqYZxlX1Xy+Ss+Bl/AmOHcVq9hsS5DGTtnO1ZO9/5mL0NBuP2nYzBHucW6DFWgyALmWeLX%20pWxAseg4ZhiZ55eyASY6llnyV1OPOdOPkkON+UhAresGpzS9vkMqjPND2KpGDx0MdkxT6YxlheHq%20+ysxLqWWCu9/XDPqZzT5Ux5R5M+0ewU+4wZCwlZda/pSqPs/1Jh8ZOZ8c4EAAAAldEVYdGRhdGU6%20Y3JlYXRlADIwMjEtMDEtMjFUMTM6MTM6NDQrMDM6MDDezu9AAAAAJXRFWHRkYXRlOm1vZGlmeQAy%20MDIxLTAxLTIxVDEzOjEzOjQ0KzAzOjAwr5NX/AAAABl0RVh0U29mdHdhcmUAQWRvYmUgSW1hZ2VS%20ZWFkeXHJZTwAAAAASUVORK5CYII='%20/%3e%3c/svg%3e";
// src/assets/frontend/Sm/time/en_US/images/logo-mobile.png
var logo_mobile_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIcAAAAqCAYAAAHuYnisAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTM4IDc5LjE1OTgyNCwgMjAxNi8wOS8xNC0wMTowOTowMSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6MTY5REYyODQ1QkJCMTFFQjkwQ0E5RDUyMzAxQkY3MzkiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6MTY5REYyODM1QkJCMTFFQjkwQ0E5RDUyMzAxQkY3MzkiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTcgKFdpbmRvd3MpIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6QTNDMjQ4NEY1QkI5MTFFQjgwODJDMUMwRkFCMEQ1QTMiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6QTNDMjQ4NTA1QkI5MTFFQjgwODJDMUMwRkFCMEQ1QTMiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz4soz/EAAAIaUlEQVR42mL8////UwYGBl4G/IAPSn/CKvsfAtBpbGxJIP4LxGpQPgx/YAKaw4hmLja+HxA/A+KvQCwLsx9KCzAxEAc2YhGDW0asIfjAJ0aQv5Ccxw8NvP9oNoL4HED8A5spAAEECphPaHgTlK6E0srQAITJY+iBxQAoxD8A8QEiYwoZ/4fFjiw0fBzICBNGYgPWG0vUwwELMTZBAxaXIQh/Ifn3NJTdhSM1I6sHA4AAgoU0IbAHjd+ARQ1KYGORwwvQY8sZKv4JW0yi6YGB1Wji/6D8W1DaGYs5yPxPsFRCKQhFy9OgOPwNxBJ49KxDK6kYqeEQENiB5hg2AokuCCWRISU0bHHLhyR+Gk2uC09UPcCS9gimEYAAYgQXBYQL+U94+MgVAQOWCuEzERXJZxYiFDFgUYNPz0sS1aMU84xoBQU2Pr5KSRuJLYYltBjxYLhDGAkkLGJC5Aoa/w2pqZ2FgbrAA0qLotV7hIpuqtTAh5HY2wmoBZUvx4G4nxYhYgf1fScRallxBgtScwK9dERPE5+Q5ND5/5Fqxk/QZgkuszBrTSpFDXrCliZD72cmLKHBgCWhfSLAP4/E/oLFx/gwRtT8x1NWYGv5oav7j4NPFAAIIGLbI8Q0J/YQkG8gYEY9lqYHDDcS0PuJmPqMCPCJmmlVlMgOEi7QgEeujsSqkGzABM1sfFiqJhf0DIYmz42kDwT0cXgalnSLsMij10hbseifjcbfj8Z3QbIDW5UqTaDK/Yxevn8mMzC/USFCRIBYAYgfQPleWNSkILFBgdpEoh1PCRTt7UDMDmX/ZMCTb51x5FN8mJdAd4WXiP7OKyT1K4jogzkTcNN/ItwNx9QsQygBsVjKIpDbwpHEi8kwN4jIyp+BmqMj1ABL0Pjf0dp8INBHhrnrsFTPQyJAQCAZiQ0aVbJC4sfQ0N5PSI2iTyx4qjEuLLUFL7TlhS3EuXBUf7zQgpudQPU4D4jn4pBbikcfF5Id5FS/jOgNMwY8YzHYAC8OPeQ2zJDN8MUin4ptPIdWDTOAACJmMIIQOAAdC/5EpjwI/AONGeORPwXEGnjkpYA4F4grKfEICwPlLTwuAi1FQvLEAFMikjw7pX4ZTIWp5EA7gB6BIUqkukU4xCuJLAz5KHYpUgFSRsSIOTb508gTTmh6MCakSBx0ZyCyZ00JhgMmpM7YRBJ7jzB99nhSmiyBlLiNxLgrJ1E9Oyl+YoLW05/BHRgSh5GgmJLOXDUaPxhLJw8ZrCLR/E5SmucsA1xmPUfjg3qra/F07x+QaL4E2qAmOvgFxI2DJTDkgPg1UiGrhSYfgMR+TYb50tDhg0s45H8iDzwNdNUKGmouJFJtExk1BicQKw6VdsZ/LP2PdByDQEtIHAjOAmIjIJ4BxLuBeD4QpxKqWonto/ASUU0RGpDBJY8MnkDFnmCpQnlJqFqFofL7iK1mB7rMgIE7QKyClM+RaRC4QYaZb0mpSQZTczwHS15HH7QZFs1xYsBONP5XAu0RagE+pEGe/4Opo4Z74IW2Bfig7LWexSH+h14OwFaAMmMZ+kNux3/G085nxDKWwQVtsvMSiHFQlXoGi3gVEf0L0JAkGwP+NT+E+1tYqhgPMnuJuMBpPPLORJhBaD4Gtlapi9JxP2zZ5DeBzhmp4COd8j7Fs3/YAoOVhG48sU1uXADdrj0EIoYRT4HLRWlgAARo51paowiCcCWrqINvIoIPFA/mshdBBSGCvyAHQTAXQTxoxIuiguALFAU9JhIwIIQQjXgQcvAgBPTkQdibCgqePCkoy8jGB4N2MTVsb+909Uz3dHY3mQ+KyWS3p7u6a6uqq6qn/1934C1Tkpe3vevPZcQySFQtYB7WF8RDIegH+yR9kag7qhm5jav6uGDZbsKx31ByfRpdsCZhN/qhKxzbuPK0X9BozjaY5hpy7Hdlt7nESZ5RtZ3TgqY0bTByco95Jkr9cUb67wvap/xvHpr1Vfj8TWQzZw2287KgmqAfdEXsoTBXlvbA7AU25PgFYx70gOUaJDxEENdnRBIPvsHNUair/fpAC2YDZO4VY66+SEGdNFNQk5y9yNBXLWWcn4lM7f+QGl+l0UQjoC+bkDHKCMYbGkfVkgffYOdIrZRM6K7HAQ2n9DfcAa2JvF8U9FXz+QOIq0FN4AqOrpEQ+gImGhaWeiCwU77NDBNBQY3y0PCMk9BamSbjJWmEnR55QF9ntWG7bVp/3XZ83XIWDsQWg+k4SpOvs9cTBnODWONx/EmOZZvDLlFbf77chWMHXWc1n6NgjGs+OwX6upBp8hkCyHtmJh+20nV3aVY87Nboeo5ZRBSCQykmh/PLEmGreBz7gGQStpfC4Q+YwubOS51Q7scZZxVD3i88j/c2xKU9g3Q/Q8KNW/Dvgj7StvhOKRzFgCsFOCPoIP29C1qPVqk4uwhjvUpaD30ePKN8jO7Ryd4saK+gw2BOVxo99hIx3gsag7hoPw2PKF7BLf5jQZ8WccxeBbEUjlZcIhOSljnFqOUN4EPrkz3Gb4U0TJpvFJXC0Qosp31CZkQFbklvMm2fQhwZ7iUEZJbStuu/Sp+jHdct293qUX51xTt/bYTDlFJHr7mIMoAwQ4yg7tg+Dd/IfOTBa0HvLPmsd1Aw2DlS32WjwxFBc5KdCgzC8VPqfBDa3+bCYQ6a77RbC3xRISbskkRfkp+5As2jcKb2mAme1+zicHu7MeOYqxrhwDiE6Z2OCQ/yXMk8+IZujsKsPkcFspfE9SnfzVsjHOToK1CuCOdTsRAfVUYf4nSG7445aA117H0F8uCM0ufQ4zzwxbQJni/VCciqOSJLP8LG7jcs+mooO44wB186LJDm4M4KP4P2ly3Z+l/yXP2Gzpdvhv8BzgByxrEaJ9gAAAAASUVORK5CYII=";
// src/components/Layout/Header/Header.jsx
var Header = () => {
	const [mobileSearch, setMobileSearch] = useState(false);
	const [mobileSidebar, setMobileSidebar] = useState(false);
	const searchRef = useRef();
	const navigate = useNavigate();
	const handleSearch = (e) => {
		e.preventDefault();
		navigate(`/watches?keyword=${searchRef.current.value}`);
		searchRef.current.value = "";
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("header", {
		className: "page-header",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "header-container header-style-1",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "header-top",
					children: /* @__PURE__ */ jsx("div", {
						className: "container",
						children: /* @__PURE__ */ jsxs("div", {
							className: "row",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "col-lg-3",
									children: /* @__PURE__ */ jsxs("div", {
										className: "language-currency",
										children: [/* @__PURE__ */ jsx("div", {
											className: "box-style",
											children: /* @__PURE__ */ jsxs("div", {
												className: "switcher currency switcher-currency",
												id: "switcher-currency",
												children: [/* @__PURE__ */ jsx("strong", {
													className: "label switcher-label",
													children: /* @__PURE__ */ jsx("span", { children: "Currency" })
												}), /* @__PURE__ */ jsxs("div", {
													className: "switcher-content",
													children: [/* @__PURE__ */ jsx("div", {
														className: "action-switcher",
														id: "switcher-currency-trigger",
														children: /* @__PURE__ */ jsx("div", {
															className: "heading-switcher language-USD",
															children: /* @__PURE__ */ jsx("span", { children: "USD" })
														})
													}), /* @__PURE__ */ jsx("div", {
														className: "dropdown-switcher",
														children: /* @__PURE__ */ jsx("ul", {
															className: "list-item",
															children: /* @__PURE__ */ jsx("li", {
																className: "currency-EUR switcher-option p-3",
																children: "EUR - Euro"
															})
														})
													})]
												})]
											})
										}), /* @__PURE__ */ jsx("div", {
											className: "box-style",
											children: /* @__PURE__ */ jsxs("div", {
												className: "switcher language switcher-language",
												"data-ui-id": "language-switcher",
												id: "switcher-language",
												children: [/* @__PURE__ */ jsx("strong", {
													className: "label switcher-label",
													children: /* @__PURE__ */ jsx("span", { children: "Language" })
												}), /* @__PURE__ */ jsxs("div", {
													className: "switcher-content",
													children: [/* @__PURE__ */ jsx("div", {
														className: "action-switcher",
														id: "switcher-language-trigger",
														children: /* @__PURE__ */ jsx("div", {
															className: "heading-switcher view-default",
															style: {
																backgroundRepeat: "no-repeat",
																backgroundImage: "url(\"./images/flags/flag_default.svg\")"
															},
															children: /* @__PURE__ */ jsx("span", { children: "English" })
														})
													}), /* @__PURE__ */ jsx("div", {
														className: "dropdown-switcher",
														children: /* @__PURE__ */ jsxs("ul", {
															className: "list-item",
															children: [
																/* @__PURE__ */ jsx("li", {
																	className: "view-belgium switcher-option",
																	children: /* @__PURE__ */ jsx("div", {
																		className: "oidjiswjrwee p-3",
																		children: /* @__PURE__ */ jsx("span", {
																			style: {
																				backgroundRepeat: "no-repeat",
																				backgroundImage: "url(\"./images/flags/flag_belgium.svg\")"
																			},
																			children: "Belgium"
																		})
																	})
																}),
																/* @__PURE__ */ jsx("li", {
																	className: "view-french switcher-option",
																	children: /* @__PURE__ */ jsx("div", {
																		className: "oidjiswjrwee p-3",
																		children: /* @__PURE__ */ jsx("span", {
																			style: {
																				backgroundRepeat: "no-repeat",
																				backgroundImage: "url(\"./images/flags/flag_french.svg\")"
																			},
																			children: "French"
																		})
																	})
																}),
																/* @__PURE__ */ jsx("li", {
																	className: "view-honduras switcher-option",
																	children: /* @__PURE__ */ jsx("div", {
																		className: "oidjiswjrwee p-3",
																		children: /* @__PURE__ */ jsx("span", {
																			style: {
																				backgroundRepeat: "no-repeat",
																				backgroundImage: "url(\"./images/flags/flag_honduras.svg\")"
																			},
																			children: "Honduras"
																		})
																	})
																})
															]
														})
													})]
												})]
											})
										})]
									})
								}),
								/* @__PURE__ */ jsx("div", {
									className: "col-lg-6",
									children: /* @__PURE__ */ jsx("div", {
										className: "header-support",
										children: /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("span", {
											style: { color: "#999999" },
											children: "FREE SHIPPING ON ALL ORDERS OVER $99.00"
										}) })
									})
								}),
								/* @__PURE__ */ jsx("div", {
									className: "col-lg-3",
									children: /* @__PURE__ */ jsx("div", {
										className: "customer-action",
										children: /* @__PURE__ */ jsx("div", {
											className: "customer-links d-flex align-items-center justify-content-end",
											"data-move": "customer-mobile",
											children: /* @__PURE__ */ jsx(Link, {
												to: "/wishlist",
												children: /* @__PURE__ */ jsxs("div", {
													className: "hiujoijqoweqwe position-relative",
													children: [/* @__PURE__ */ jsx("i", { class: "bi mr-4 text-white bi-heart" }), /* @__PURE__ */ jsx("div", { className: "oiejrwerewr d-flex align-items-center justify-content-center text-white position-absolute" })]
												})
											})
										})
									})
								})
							]
						})
					})
				}),
				/* @__PURE__ */ jsx("div", {
					className: "header-middle",
					children: /* @__PURE__ */ jsx("div", {
						className: "container",
						children: /* @__PURE__ */ jsxs("div", {
							className: "row",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "left-container col-md-4",
									children: /* @__PURE__ */ jsx("div", {
										className: "search-container",
										children: /* @__PURE__ */ jsx("div", {
											id: "sm_searchbox9827378041735373248",
											className: "block block-search search-pro",
											children: /* @__PURE__ */ jsx("div", {
												className: "block block-content",
												children: /* @__PURE__ */ jsxs("form", {
													onSubmit: handleSearch,
													className: "form minisearch",
													children: [/* @__PURE__ */ jsx("div", {
														className: "field search",
														children: /* @__PURE__ */ jsx("div", {
															className: "control",
															children: /* @__PURE__ */ jsx("input", {
																type: "text",
																name: "search",
																ref: searchRef,
																placeholder: "Enter keywords to search...",
																className: "input-text input-searchbox",
																autoComplete: "off"
															})
														})
													}), /* @__PURE__ */ jsx("div", {
														className: "actions",
														children: /* @__PURE__ */ jsx("button", {
															type: "submit",
															title: "Search",
															className: "btn-searchbox",
															children: /* @__PURE__ */ jsx("span", { children: "Search" })
														})
													})]
												})
											})
										})
									})
								}),
								/* @__PURE__ */ jsx("div", {
									className: "middle-container logo-container col-md-4",
									children: /* @__PURE__ */ jsxs("h1", {
										className: "logo-content",
										children: [/* @__PURE__ */ jsx("strong", { children: "SM Time - Modern Magento 2 Watch store Theme " }), /* @__PURE__ */ jsx(Link, {
											className: "logo",
											to: "/",
											title: "SM Time - Modern Magento 2 Watch store Theme",
											children: /* @__PURE__ */ jsx("img", {
												src: logo_default,
												alt: "SM Time - Modern Magento 2 Watch store Theme",
												width: 135,
												height: 42
											})
										})]
									})
								}),
								/* @__PURE__ */ jsx("div", {
									className: "right-container col-md-4",
									children: /* @__PURE__ */ jsxs("div", {
										className: "right-content",
										children: [/* @__PURE__ */ jsx("div", {
											className: "hotline-header",
											children: /* @__PURE__ */ jsxs("div", {
												className: "hotline-header-box",
												children: [/* @__PURE__ */ jsx("p", {
													className: "hotline-text",
													children: "Call us free:"
												}), /* @__PURE__ */ jsx("p", {
													className: "hotline-numb text-theme-color",
													children: "1-888-546-789"
												})]
											})
										}), /* @__PURE__ */ jsx("div", {
											className: "minicart-header",
											"data-move": "minicart-mobile",
											children: /* @__PURE__ */ jsx("div", {
												"data-block": "minicart",
												className: "minicart-wrapper",
												children: /* @__PURE__ */ jsxs(Link, {
													className: "action showcart",
													to: "/cart",
													"data-bind": "scope: 'minicart_content'",
													children: [
														/* @__PURE__ */ jsx("span", {
															className: "text",
															children: "My Cart"
														}),
														/* @__PURE__ */ jsx("span", {
															className: "counter qty empty",
															"data-bind": "css: { empty: !!getCartParam('summary_count') == false }, blockLoader: isLoading"
														}),
														/* @__PURE__ */ jsx("span", {
															className: "price-minicart",
															children: /* @__PURE__ */ jsx("div", {
																className: "subtotal",
																children: /* @__PURE__ */ jsx("div", {
																	className: "amount price-container",
																	children: /* @__PURE__ */ jsx("span", {
																		className: "price-wrapper",
																		children: /* @__PURE__ */ jsx("span", {
																			className: "price",
																			children: "$0.00"
																		})
																	})
																})
															})
														})
													]
												})
											})
										})]
									})
								})
							]
						})
					})
				}),
				/* @__PURE__ */ jsx("div", {
					className: "header-bottom ontop-element",
					children: /* @__PURE__ */ jsx("div", {
						className: "container",
						children: /* @__PURE__ */ jsx("div", {
							className: "desktop-menu",
							children: /* @__PURE__ */ jsx("div", {
								className: "horizontal-block",
								children: /* @__PURE__ */ jsx("div", {
									className: "horizontal-menu",
									children: /* @__PURE__ */ jsx("div", {
										className: "horizontal-megamenu-block",
										children: /* @__PURE__ */ jsx("nav", {
											className: "sm_megamenu_wrapper_horizontal_menu sambar",
											id: "sm_megamenu_menu676fb1c068a6c",
											children: /* @__PURE__ */ jsx("div", {
												className: "sambar-inner",
												children: /* @__PURE__ */ jsx("div", {
													className: "mega-content",
													children: /* @__PURE__ */ jsxs("ul", {
														className: "horizontal-type sm-megamenu-hover sm_megamenu_menu sm_megamenu_menu_black",
														"data-jsapi": "on",
														children: [
															/* @__PURE__ */ jsx("li", {
																className: "home-item other-toggle sm_megamenu_lv1 sm_megamenu_drop",
																children: /* @__PURE__ */ jsx(NavLink, {
																	className: "sm_megamenu_head sm_megamenu_drop",
																	to: "/",
																	end: true,
																	children: /* @__PURE__ */ jsx("span", {
																		className: "sm_megamenu_icon sm_megamenu_nodesc",
																		children: /* @__PURE__ */ jsx("span", {
																			className: "sm_megamenu_title",
																			children: "Home"
																		})
																	})
																})
															}),
															/* @__PURE__ */ jsx("li", {
																className: "other-toggle sm_megamenu_lv1 sm_megamenu_drop parent ",
																children: /* @__PURE__ */ jsx(NavLink, {
																	className: "sm_megamenu_head sm_megamenu_drop ",
																	to: "/blog",
																	id: "sm_megamenu_19",
																	children: /* @__PURE__ */ jsx("span", {
																		className: "sm_megamenu_icon sm_megamenu_nodesc",
																		children: /* @__PURE__ */ jsx("span", {
																			className: "sm_megamenu_title",
																			children: "Blog"
																		})
																	})
																})
															}),
															/* @__PURE__ */ jsx("li", {
																className: "other-toggle sm_megamenu_lv1 sm_megamenu_drop parent ",
																children: /* @__PURE__ */ jsx(NavLink, {
																	className: "sm_megamenu_head sm_megamenu_drop ",
																	to: "/watches",
																	id: "sm_megamenu_15",
																	children: /* @__PURE__ */ jsx("span", {
																		className: "sm_megamenu_icon sm_megamenu_nodesc",
																		children: /* @__PURE__ */ jsx("span", {
																			className: "sm_megamenu_title",
																			children: "Shop"
																		})
																	})
																})
															}),
															/* @__PURE__ */ jsx("li", {
																className: "other-toggle sm_megamenu_lv1 sm_megamenu_drop parent ",
																children: /* @__PURE__ */ jsx(NavLink, {
																	className: "sm_megamenu_head sm_megamenu_drop ",
																	to: "/about-us",
																	id: "sm_megamenu_17",
																	children: /* @__PURE__ */ jsx("span", {
																		className: "sm_megamenu_icon sm_megamenu_nodesc",
																		children: /* @__PURE__ */ jsx("span", {
																			className: "sm_megamenu_title",
																			children: "About Us"
																		})
																	})
																})
															}),
															/* @__PURE__ */ jsx("li", {
																className: "other-toggle sm_megamenu_lv1 sm_megamenu_drop parent ",
																children: /* @__PURE__ */ jsx(NavLink, {
																	className: "sm_megamenu_head sm_megamenu_drop ",
																	to: "/contact-us",
																	id: "sm_megamenu_18",
																	children: /* @__PURE__ */ jsx("span", {
																		className: "sm_megamenu_icon sm_megamenu_nodesc",
																		children: /* @__PURE__ */ jsx("span", {
																			className: "sm_megamenu_title",
																			children: "Contact Us"
																		})
																	})
																})
															})
														]
													})
												})
											})
										})
									})
								})
							})
						})
					})
				})
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "header-mobile",
			id: "sm-header-mobile",
			"data-menutype": "megamenu",
			"data-breakpoint": 1023,
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "mobile-top",
					children: /* @__PURE__ */ jsx("div", {
						className: "container",
						children: /* @__PURE__ */ jsxs("div", {
							className: "mobile-header-content",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "mobile-menu",
									children: /* @__PURE__ */ jsxs("div", {
										onClick: () => setMobileSidebar(!mobileSidebar),
										id: "btn-nav-mobile",
										children: [
											/* @__PURE__ */ jsx("span", { className: "s-top" }),
											/* @__PURE__ */ jsx("span", { className: "s-middle" }),
											/* @__PURE__ */ jsx("span", { className: "s-bottom" })
										]
									})
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mobile-logo",
									children: /* @__PURE__ */ jsx(Link, {
										to: "/",
										children: /* @__PURE__ */ jsx("img", {
											src: logo_mobile_default,
											alt: "SM Time - Modern Magento 2 Watch store Theme",
											width: 157,
											height: 35
										})
									})
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mobile-cart",
									children: /* @__PURE__ */ jsxs("div", {
										id: "minicart-mobile",
										className: "minicart-mobile",
										children: [
											/* @__PURE__ */ jsx("span", {
												className: "hidden",
												children: "Cart Mobile"
											}),
											/* @__PURE__ */ jsx("i", {
												onClick: () => setMobileSearch(!mobileSearch),
												className: "bi bi-search",
												style: { marginRight: "5px" }
											}),
											/* @__PURE__ */ jsx(Link, {
												to: "/checkout",
												children: /* @__PURE__ */ jsx("i", { className: "bi bi-cart" })
											})
										]
									})
								})
							]
						})
					})
				}),
				mobileSearch && /* @__PURE__ */ jsx("div", {
					className: "mobile-bottom",
					children: /* @__PURE__ */ jsx("div", {
						className: "container",
						children: /* @__PURE__ */ jsx("div", {
							className: "block-search-mobile",
							children: /* @__PURE__ */ jsx("div", {
								className: "block-content",
								children: /* @__PURE__ */ jsxs("form", {
									className: "form minisearch",
									id: "search_mini_form_mobile",
									action: "http://magento2.magentech.com/themes/sm_time/pub/default/catalogsearch/result/",
									method: "get",
									children: [/* @__PURE__ */ jsx("div", {
										className: "field search",
										children: /* @__PURE__ */ jsxs("div", {
											className: "control",
											children: [/* @__PURE__ */ jsx("input", {
												id: "search-mobile",
												"data-mage-init": "{\"quickSearch\":{\n                                    \"formSelector\":\"#search_mini_form_mobile\",\n                                    \"url\":\"http://magento2.magentech.com/themes/sm_time/pub/default/search/ajax/suggest/\",\n                                    \"destinationSelector\":\"#search_autocomplete_mobile\"}\n                                }",
												type: "text",
												name: "q",
												defaultValue: "",
												placeholder: "Search entire store here...",
												className: "input-text",
												maxLength: 128,
												"aria-haspopup": "false",
												"aria-autocomplete": "both",
												autoComplete: "off"
											}), /* @__PURE__ */ jsx("div", {
												id: "search_autocomplete_mobile",
												className: "search-autocomplete"
											})]
										})
									}), /* @__PURE__ */ jsx("div", {
										className: "actions",
										children: /* @__PURE__ */ jsx("button", {
											type: "submit",
											title: "Search",
											className: "action search",
											children: /* @__PURE__ */ jsx("span", { children: "Search" })
										})
									})]
								})
							})
						})
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: mobileSidebar ? "sidebar-nav-mobile sidebar-nav-mobile-show" : "sidebar-nav-mobile",
					children: [/* @__PURE__ */ jsx("nav", { children: /* @__PURE__ */ jsxs("div", {
						className: "nav nav-tabs",
						id: "nav-tab",
						role: "tablist",
						children: [
							/* @__PURE__ */ jsx("a", {
								className: "nav-item nav-link active",
								id: "menu-mobile-tab",
								"data-toggle": "tab",
								href: "/",
								role: "tab",
								"aria-controls": "menu-mobile",
								"aria-selected": "true",
								children: "Menu"
							}),
							/* @__PURE__ */ jsx("a", {
								className: "nav-item nav-link",
								id: "my-account-mobile-tab",
								"data-toggle": "tab",
								href: "/",
								role: "tab",
								"aria-controls": "account-mobile",
								"aria-selected": "false",
								children: "Account"
							}),
							/* @__PURE__ */ jsx("a", {
								className: "nav-item nav-link",
								id: "setting-mobile-tab",
								"data-toggle": "tab",
								href: "/",
								role: "tab",
								"aria-controls": "setting-mobile",
								"aria-selected": "false",
								children: "Setting"
							})
						]
					}) }), /* @__PURE__ */ jsxs("div", {
						className: "tab-content-mobile",
						id: "nav-tabContent",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "tab-panel fade show active",
								id: "menu-mobile",
								role: "tabpanel",
								"aria-labelledby": "menu-mobile-tab",
								children: /* @__PURE__ */ jsx("div", {
									className: "nav-mobile-container sidebar-type",
									children: /* @__PURE__ */ jsx("nav", {
										id: "navigation-mobile",
										className: "navigation-mobile"
									})
								})
							}),
							/* @__PURE__ */ jsx("div", {
								className: "tab-panel fade",
								id: "account-mobile",
								role: "tabpanel",
								"aria-labelledby": "account-mobile-tab",
								children: /* @__PURE__ */ jsx("div", {
									id: "customer-mobile",
									children: /* @__PURE__ */ jsx("span", {
										className: "hidden",
										children: "Mobile Customer"
									})
								})
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "tab-panel fade",
								id: "setting-mobile",
								role: "tabpanel",
								"aria-labelledby": "setting-mobile-tab",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "switcher language switcher-language",
									"data-ui-id": "language-switcher",
									id: "switcher-language-nav",
									children: [/* @__PURE__ */ jsx("strong", {
										className: "label switcher-label",
										children: /* @__PURE__ */ jsx("span", { children: "Language" })
									}), /* @__PURE__ */ jsxs("div", {
										className: "switcher-content",
										children: [/* @__PURE__ */ jsx("div", {
											className: "action-switcher",
											id: "switcher-language-trigger-nav",
											children: /* @__PURE__ */ jsx("div", {
												className: "heading-switcher view-default",
												style: {
													backgroundRepeat: "no-repeat",
													backgroundImage: "url(\"static/version1702456145/frontend/Sm/time/en_US/images/flags/flag_default.svg\")"
												},
												children: /* @__PURE__ */ jsx("span", { children: "English" })
											})
										}), /* @__PURE__ */ jsx("div", {
											className: "dropdown-switcher",
											children: /* @__PURE__ */ jsxs("ul", {
												className: "list-item",
												children: [
													/* @__PURE__ */ jsx("li", {
														className: "view-belgium switcher-option",
														children: /* @__PURE__ */ jsx("div", {
															class: "oidjiswjrwee p-3",
															children: /* @__PURE__ */ jsx("span", {
																style: {
																	backgroundRepeat: "no-repeat",
																	backgroundImage: "url(\"static/version1702456145/frontend/Sm/time/en_US/images/flags/flag_belgium.svg\")"
																},
																children: "Belgium"
															})
														})
													}),
													/* @__PURE__ */ jsx("li", {
														className: "view-french switcher-option",
														children: /* @__PURE__ */ jsx("div", {
															class: "oidjiswjrwee p-3",
															children: /* @__PURE__ */ jsx("span", {
																style: {
																	backgroundRepeat: "no-repeat",
																	backgroundImage: "url(\"static/version1702456145/frontend/Sm/time/en_US/images/flags/flag_french.svg\")"
																},
																children: "French"
															})
														})
													}),
													/* @__PURE__ */ jsx("li", {
														className: "view-honduras switcher-option",
														children: /* @__PURE__ */ jsx("div", {
															class: "oidjiswjrwee p-3",
															children: /* @__PURE__ */ jsx("span", {
																style: {
																	backgroundRepeat: "no-repeat",
																	backgroundImage: "url(\"static/version1702456145/frontend/Sm/time/en_US/images/flags/flag_honduras.svg\")"
																},
																children: "Honduras"
															})
														})
													})
												]
											})
										})]
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "switcher currency switcher-currency",
									id: "switcher-currency-nav",
									children: [/* @__PURE__ */ jsx("strong", {
										className: "label switcher-label",
										children: /* @__PURE__ */ jsx("span", { children: "Currency" })
									}), /* @__PURE__ */ jsxs("div", {
										className: "switcher-content",
										children: [/* @__PURE__ */ jsx("div", {
											className: "action-switcher",
											id: "switcher-currency-trigger-nav",
											children: /* @__PURE__ */ jsx("div", {
												className: "heading-switcher language-USD",
												children: /* @__PURE__ */ jsx("span", { children: "USD" })
											})
										}), /* @__PURE__ */ jsx("div", {
											className: "dropdown-switcher",
											children: /* @__PURE__ */ jsx("ul", {
												className: "list-item",
												children: /* @__PURE__ */ jsx("li", {
													className: "currency-EUR switcher-option p-3",
													children: "EUR - Euro"
												})
											})
										})]
									})]
								})]
							})
						]
					})]
				})
			]
		})]
	}), mobileSidebar ? /* @__PURE__ */ jsx("div", {
		onClick: () => setMobileSidebar(false),
		className: mobileSidebar ? "nav-overlay nav-overlay-show" : "nav-overlay",
		children: /* @__PURE__ */ jsx("span", {
			className: "hidden",
			children: "Overlay"
		})
	}) : ""] });
};
// src/components/Layout/Footer/Footer.jsx
var Footer = () => {
	return /* @__PURE__ */ jsx("footer", {
		className: "page-footer",
		children: /* @__PURE__ */ jsxs("div", {
			className: "footer-style-1",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "footer-top margin-b100",
					children: [/* @__PURE__ */ jsx("div", {
						className: "container",
						children: /* @__PURE__ */ jsx("div", {
							className: "newsletter-box margin-b100",
							children: /* @__PURE__ */ jsxs("div", {
								className: "row",
								children: [/* @__PURE__ */ jsx("div", {
									className: "col-lg-6",
									children: /* @__PURE__ */ jsxs("div", {
										className: "newsletter-title-footer",
										children: [/* @__PURE__ */ jsx("div", {
											className: "newsletter-title second-font",
											children: "SIGN UP NEWSLETTER"
										}), /* @__PURE__ */ jsx("div", {
											className: "newsletter-subtitle",
											children: "LOREM IPSUM IS SIMPLY DUMMY TEXT OF THE PRINTING AND TYPESETTING INDUSTRY"
										})]
									})
								}), /* @__PURE__ */ jsx("div", {
									className: "col-lg-6",
									children: /* @__PURE__ */ jsx("div", {
										className: "subcribe-footer-content",
										children: /* @__PURE__ */ jsx("div", {
											className: "block-subscribe-footer",
											children: /* @__PURE__ */ jsx("form", {
												className: "form subscribe",
												noValidate: "",
												action: "http://magento2.magentech.com/themes/sm_time/pub/default/newsletter/subscriber/new/",
												method: "post",
												"data-mage-init": "{\"validation\": {\"errorClass\": \"mage-error\"}}",
												id: "newsletter-footer-validate-detail",
												children: /* @__PURE__ */ jsxs("div", {
													className: "newsletter-content",
													children: [/* @__PURE__ */ jsx("div", {
														className: "input-box",
														children: /* @__PURE__ */ jsx("input", {
															name: "email",
															type: "email"
														})
													}), /* @__PURE__ */ jsx("div", {
														className: "action-button",
														children: /* @__PURE__ */ jsx("button", {
															className: "action subscribe primary",
															title: "Subscribe",
															type: "submit",
															children: /* @__PURE__ */ jsx("span", { children: "Subscribe" })
														})
													})]
												})
											})
										})
									})
								})]
							})
						})
					}), /* @__PURE__ */ jsx("div", {
						className: "services-list clearfix",
						children: /* @__PURE__ */ jsx("div", {
							className: "container",
							children: /* @__PURE__ */ jsxs("ul", {
								className: "row",
								children: [
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("div", {
										className: "item second-font",
										children: [/* @__PURE__ */ jsx("div", {
											className: "item-icon",
											children: /* @__PURE__ */ jsx("img", {
												src: "/images/media/wysiwyg/services/icon-1.png",
												alt: "Service",
												width: 50,
												height: 50
											})
										}), /* @__PURE__ */ jsx("div", {
											className: "item-info",
											children: /* @__PURE__ */ jsx("div", {
												className: "item-title",
												children: "Free Shipping On All Orders"
											})
										})]
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("div", {
										className: "item second-font",
										children: [/* @__PURE__ */ jsx("div", {
											className: "item-icon",
											children: /* @__PURE__ */ jsx("img", {
												src: "/images/media/wysiwyg/services/icon-2.png",
												alt: "Service",
												width: 50,
												height: 50
											})
										}), /* @__PURE__ */ jsx("div", {
											className: "item-info",
											children: /* @__PURE__ */ jsx("div", {
												className: "item-title",
												children: "Free Return And Exchange"
											})
										})]
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("div", {
										className: "item second-font",
										children: [/* @__PURE__ */ jsx("div", {
											className: "item-icon",
											children: /* @__PURE__ */ jsx("img", {
												src: "/images/media/wysiwyg/services/icon-3.png",
												alt: "Service",
												width: 50,
												height: 50
											})
										}), /* @__PURE__ */ jsx("div", {
											className: "item-info",
											children: /* @__PURE__ */ jsx("div", {
												className: "item-title",
												children: "100% Genuine Commitment"
											})
										})]
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("div", {
										className: "item second-font",
										children: [/* @__PURE__ */ jsx("div", {
											className: "item-icon",
											children: /* @__PURE__ */ jsx("img", {
												src: "/images/media/wysiwyg/services/icon-4.png",
												alt: "Service",
												width: 50,
												height: 50
											})
										}), /* @__PURE__ */ jsx("div", {
											className: "item-info",
											children: /* @__PURE__ */ jsx("div", {
												className: "item-title",
												children: "24/7 Customer Support"
											})
										})]
									}) })
								]
							})
						})
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "footer-middle",
					children: /* @__PURE__ */ jsxs("div", {
						className: "container",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "footer-logo",
								children: /* @__PURE__ */ jsx("img", {
									src: logo_default,
									alt: "logo footer",
									width: 188,
									height: 48
								})
							}),
							/* @__PURE__ */ jsx("div", {
								className: "footer-links second-font",
								children: /* @__PURE__ */ jsxs("ul", { children: [
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/about-us",
										children: "About Us"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/contact-us",
										children: "Contact Us"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/",
										children: "Information"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/",
										children: "Extras"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/blog",
										children: "Latest Post"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/",
										children: "Privacy Policy"
									}) })
								] })
							}),
							/* @__PURE__ */ jsx("div", {
								className: "social-footer1",
								children: /* @__PURE__ */ jsxs("ul", { children: [
									/* @__PURE__ */ jsx("li", {
										className: "facebook",
										children: /* @__PURE__ */ jsx("a", {
											className: "icon-facebook1",
											title: "Facebook",
											href: "https://github.com/avikmajumder17",
											children: /* @__PURE__ */ jsx("span", {
												className: "hidden",
												children: "Facebook"
											})
										})
									}),
									/* @__PURE__ */ jsx("li", {
										className: "youtube",
										children: /* @__PURE__ */ jsx("a", {
											className: "icon-youtube",
											title: "Youtube",
											href: "https://github.com/avikmajumder17",
											children: /* @__PURE__ */ jsx("span", {
												className: "hidden",
												children: "Youtube"
											})
										})
									}),
									/* @__PURE__ */ jsx("li", {
										className: "twitter",
										children: /* @__PURE__ */ jsx("a", {
											className: "icon-twitter1",
											title: "Twitter",
											href: "https://github.com/avikmajumder17",
											children: /* @__PURE__ */ jsx("span", {
												className: "hidden",
												children: "Twitter"
											})
										})
									}),
									/* @__PURE__ */ jsx("li", {
										className: "google",
										children: /* @__PURE__ */ jsx("a", {
											className: "icon-google-plus",
											title: "Google",
											href: "https://github.com/avikmajumder17",
											children: /* @__PURE__ */ jsx("span", {
												className: "hidden",
												children: "Google"
											})
										})
									}),
									/* @__PURE__ */ jsx("li", {
										className: "instagram",
										children: /* @__PURE__ */ jsx("a", {
											className: "icon-instagram2",
											title: "Instagram",
											href: "https://github.com/avikmajumder17",
											children: /* @__PURE__ */ jsx("span", {
												className: "hidden",
												children: "Instagram"
											})
										})
									}),
									/* @__PURE__ */ jsx("li", {
										className: "linkedin",
										children: /* @__PURE__ */ jsx("a", {
											className: "icon-linkedin2",
											title: "Linkedin",
											href: "https://github.com/avikmajumder17",
											children: /* @__PURE__ */ jsx("span", {
												className: "hidden",
												children: "Linkedin"
											})
										})
									})
								] })
							})
						]
					})
				}),
				/* @__PURE__ */ jsx("div", {
					className: "footer-bottom",
					children: /* @__PURE__ */ jsx("div", {
						className: "container",
						children: /* @__PURE__ */ jsx("div", {
							className: "footer-copyright",
							children: /* @__PURE__ */ jsxs("address", { children: ["SM Time © 2021 Demo Store. All Rights Reserved. Designed by", /* @__PURE__ */ jsx("a", {
								title: "MagenTech.Com",
								target: "_blank",
								rel: "noreferrer",
								href: "https://github.com/avikmajumder17",
								children: "Avik Majumder"
							})] })
						})
					})
				})
			]
		})
	});
};
// src/root.jsx
var root_exports = /* @__PURE__ */ __exportAll({ default: () => root_default });
var Root = () => {
	return /* @__PURE__ */ jsxs("html", {
		lang: "en",
		children: [/* @__PURE__ */ jsxs("head", { children: [
			/* @__PURE__ */ jsx("meta", { charset: "UTF-8" }),
			/* @__PURE__ */ jsx("link", {
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			}),
			/* @__PURE__ */ jsx("meta", {
				name: "viewport",
				content: "width=device-width, initial-scale=1.0"
			}),
			/* @__PURE__ */ jsx("title", { children: "Watch Ecom Vite Project" }),
			/* @__PURE__ */ jsx(Meta, {}),
			/* @__PURE__ */ jsx(Link, {})
		] }), /* @__PURE__ */ jsxs("body", { children: [
			/* @__PURE__ */ jsx(Header, {}),
			/* @__PURE__ */ jsx(Outlet, {}),
			/* @__PURE__ */ jsx(Footer, {}),
			/* @__PURE__ */ jsx(ScrollRestoration, {}),
			/* @__PURE__ */ jsx(Scripts, {})
		] })]
	});
};
var root_default = UNSAFE_withComponentProps(Root);
// src/pages/Home/Home.jsx
var Home_exports = /* @__PURE__ */ __exportAll({ default: () => Home_default });
var Home = () => {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("main", {
		id: "maincontent",
		className: "page-main banner-slider",
		children: /* @__PURE__ */ jsx("div", {
			className: "columns",
			children: /* @__PURE__ */ jsxs("div", {
				className: "column main",
				children: [
					/* @__PURE__ */ jsx("input", {
						name: "form_key",
						type: "hidden",
						defaultValue: "7AnBfPMIIvdzylxO"
					}),
					/* @__PURE__ */ jsx("div", {
						id: "authenticationPopup",
						"data-bind": "scope:'authenticationPopup', style: {display: 'none'}"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "home-page-1 enable-vertical-menu",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "clearfix",
								children: /* @__PURE__ */ jsx("div", {
									className: "slidershow-content",
									style: { marginBottom: 30 },
									children: /* @__PURE__ */ jsx("div", { className: "slider-show slider-style-1 hover-to-show banner-slider" })
								})
							}),
							/* @__PURE__ */ jsx("div", {
								className: "container",
								children: /* @__PURE__ */ jsx("div", {
									className: "categories-slider margin-b85",
									children: /* @__PURE__ */ jsx("div", {
										className: "nav-style-1 absolute-nav nav-top hover-to-show",
										children: /* @__PURE__ */ jsxs("div", {
											className: "block block-categories",
											children: [/* @__PURE__ */ jsx("div", {
												className: "block-title",
												children: /* @__PURE__ */ jsx("strong", { children: "Popular categories" })
											}), /* @__PURE__ */ jsx("div", {
												className: "block-content",
												children: /* @__PURE__ */ jsx("div", {
													className: "loading-content",
													children: /* @__PURE__ */ jsx("span", {
														className: "hidden",
														children: "Loading..."
													})
												})
											})]
										})
									})
								})
							}),
							/* @__PURE__ */ jsx("div", {
								className: "container",
								children: /* @__PURE__ */ jsxs("div", {
									className: "block-style-1 block-brand brand-style-1 nav-style-1 nav-top margin-b70",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "block-title",
											children: "SHOP BY BRANDS"
										}),
										/* @__PURE__ */ jsx("div", {
											className: "block-sub-title",
											children: "LOREM IPSUM IS SIMPLY DUMMY TEXT OF THE PRINTING AND TYPESETTING INDUSTRY"
										}),
										/* @__PURE__ */ jsx("div", {
											className: "block-content",
											children: /* @__PURE__ */ jsx("div", {
												className: "simple-listing",
												children: /* @__PURE__ */ jsxs("div", {
													className: "row",
													children: [
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-4 col-md-4 col-lg-3 col-spe",
															children: /* @__PURE__ */ jsx("a", {
																title: "Brand",
																href: "/",
																children: /* @__PURE__ */ jsx("img", {
																	className: "mark-lazy",
																	src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/brand/item-1.jpg",
																	"data-src": "",
																	alt: "Brand"
																})
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-4 col-md-4 col-lg-3 col-spe",
															children: /* @__PURE__ */ jsx("a", {
																title: "Brand",
																href: "/",
																children: /* @__PURE__ */ jsx("img", {
																	className: "mark-lazy",
																	src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/brand/item-2.jpg",
																	"data-src": "",
																	alt: "Brand"
																})
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-4 col-md-4 col-lg-3 col-spe",
															children: /* @__PURE__ */ jsx("a", {
																title: "Brand",
																href: "/",
																children: /* @__PURE__ */ jsx("img", {
																	className: "mark-lazy",
																	src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/brand/item-3.jpg",
																	"data-src": "",
																	alt: "Brand"
																})
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-4 col-md-4 col-lg-3 col-spe",
															children: /* @__PURE__ */ jsx("a", {
																title: "Brand",
																href: "/",
																children: /* @__PURE__ */ jsx("img", {
																	className: "mark-lazy",
																	src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/brand/item-4.jpg",
																	"data-src": "",
																	alt: "Brand"
																})
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-4 col-md-4 col-lg-3 col-spe",
															children: /* @__PURE__ */ jsx("a", {
																title: "Brand",
																href: "/",
																children: /* @__PURE__ */ jsx("img", {
																	className: "mark-lazy",
																	src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/brand/item-5.jpg",
																	"data-src": "",
																	alt: "Brand"
																})
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-4 col-md-4 col-lg-3 col-spe",
															children: /* @__PURE__ */ jsx("a", {
																title: "Brand",
																href: "/",
																children: /* @__PURE__ */ jsx("img", {
																	className: "mark-lazy",
																	src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/brand/item-6.jpg",
																	"data-src": "",
																	alt: "Brand"
																})
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-4 col-md-4 col-lg-3 col-spe",
															children: /* @__PURE__ */ jsx("a", {
																title: "Brand",
																href: "/",
																children: /* @__PURE__ */ jsx("img", {
																	className: "mark-lazy",
																	src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/brand/item-7.jpg",
																	"data-src": "",
																	alt: "Brand"
																})
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-4 col-md-4 col-lg-3 col-spe",
															children: /* @__PURE__ */ jsx("a", {
																title: "Brand",
																href: "/",
																children: /* @__PURE__ */ jsx("img", {
																	className: "mark-lazy",
																	src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/brand/item-8.jpg",
																	"data-src": "",
																	alt: "Brand"
																})
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-4 col-md-4 col-lg-3 col-spe",
															children: /* @__PURE__ */ jsx("a", {
																title: "Brand",
																href: "/",
																children: /* @__PURE__ */ jsx("img", {
																	className: "mark-lazy",
																	src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/brand/item-9.jpg",
																	"data-src": "",
																	alt: "Brand"
																})
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-4 col-md-4 col-lg-3 col-spe",
															children: /* @__PURE__ */ jsx("a", {
																title: "Brand",
																href: "/",
																children: /* @__PURE__ */ jsx("img", {
																	className: "mark-lazy",
																	src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/brand/item-10.jpg",
																	"data-src": "",
																	alt: "Brand"
																})
															})
														})
													]
												})
											})
										})
									]
								})
							}),
							/* @__PURE__ */ jsx("div", {
								className: "container",
								children: /* @__PURE__ */ jsx("div", {
									className: "banner-full",
									children: /* @__PURE__ */ jsx("div", {
										className: "banner-image margin-b85",
										children: /* @__PURE__ */ jsx("a", {
											title: "Banner Image",
											href: "/",
											children: /* @__PURE__ */ jsx("img", {
												className: "mark-lazy lazyload",
												src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/banner/item-1.jpg",
												alt: "Banner",
												width: 1530,
												height: 100
											})
										})
									})
								})
							}),
							/* @__PURE__ */ jsx("div", {
								className: "container",
								children: /* @__PURE__ */ jsx("div", {
									className: "sm-filterproducts fix-shadow block-style-1 nav-style-1 absolute-nav hover-to-show margin-b20",
									children: /* @__PURE__ */ jsxs("div", {
										className: "block",
										children: [/* @__PURE__ */ jsx("div", {
											className: "block-title",
											children: "BEST SELLERS"
										}), /* @__PURE__ */ jsx("div", {
											className: "block-sub-title",
											children: "LOREM IPSUM IS SIMPLY DUMMY TEXT OF THE PRINTING AND TYPESETTING INDUSTRY"
										})]
									})
								})
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "multi-lines-box margin-b85",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "multi-lines",
										children: "\xA0"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "multi-lines",
										children: "\xA0"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "multi-lines",
										children: "\xA0"
									})
								]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "container",
								children: /* @__PURE__ */ jsxs("div", {
									className: "block-style-1 block-collection collection-style-1 nav-style-1 nav-top hover-to-show margin-b100",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "block-title",
											children: "OUR COLLECTION"
										}),
										/* @__PURE__ */ jsx("div", {
											className: "block-sub-title",
											children: "LOREM IPSUM IS SIMPLY DUMMY TEXT OF THE PRINTING AND TYPESETTING INDUSTRY"
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "block-content",
											children: [/* @__PURE__ */ jsx("div", {
												className: "simple-listing",
												children: /* @__PURE__ */ jsxs("div", {
													className: "row",
													children: [
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-6 col-md-4 col-lg-3",
															children: /* @__PURE__ */ jsxs("div", {
																className: "collection-box",
																children: [/* @__PURE__ */ jsx("a", {
																	title: "Collection",
																	href: "/",
																	children: /* @__PURE__ */ jsx("img", {
																		className: "mark-lazy",
																		src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/collection/item-1.jpg",
																		"data-src": "",
																		alt: "Collection"
																	})
																}), /* @__PURE__ */ jsxs("div", {
																	className: "collection-text",
																	children: [
																		/* @__PURE__ */ jsx("p", { children: "Hublot Spirit Of Big Bang Moonphase Titanium" }),
																		/* @__PURE__ */ jsx("p", {
																			className: "collection-price",
																			children: "$720.00"
																		}),
																		/* @__PURE__ */ jsx("a", {
																			href: "/",
																			children: "VIEW DETAIL"
																		})
																	]
																})]
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-6 col-md-4 col-lg-3",
															children: /* @__PURE__ */ jsxs("div", {
																className: "collection-box",
																children: [/* @__PURE__ */ jsx("a", {
																	title: "Collection",
																	href: "/",
																	children: /* @__PURE__ */ jsx("img", {
																		className: "mark-lazy",
																		src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/collection/item-2.jpg",
																		"data-src": "",
																		alt: "Collection 2"
																	})
																}), /* @__PURE__ */ jsxs("div", {
																	className: "collection-text",
																	children: [
																		/* @__PURE__ */ jsx("p", { children: "Hublot Spirit Of Big Bang Moonphase Titanium" }),
																		/* @__PURE__ */ jsx("p", {
																			className: "collection-price",
																			children: "$690.00"
																		}),
																		/* @__PURE__ */ jsx("a", {
																			href: "/",
																			children: "VIEW DETAIL"
																		})
																	]
																})]
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-6 col-md-4 col-lg-3",
															children: /* @__PURE__ */ jsxs("div", {
																className: "collection-box",
																children: [/* @__PURE__ */ jsx("a", {
																	title: "Collection",
																	href: "/",
																	children: /* @__PURE__ */ jsx("img", {
																		className: "mark-lazy",
																		src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/collection/item-3.jpg",
																		"data-src": "",
																		alt: "Collection 3"
																	})
																}), /* @__PURE__ */ jsxs("div", {
																	className: "collection-text",
																	children: [
																		/* @__PURE__ */ jsx("p", { children: "Hublot Spirit Of Big Bang Moonphase Titanium" }),
																		/* @__PURE__ */ jsx("p", {
																			className: "collection-price",
																			children: "$880.00"
																		}),
																		/* @__PURE__ */ jsx("a", {
																			href: "/",
																			children: "VIEW DETAIL"
																		})
																	]
																})]
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-6 col-md-4 col-lg-3",
															children: /* @__PURE__ */ jsxs("div", {
																className: "collection-box",
																children: [/* @__PURE__ */ jsx("a", {
																	title: "Collection",
																	href: "/",
																	children: /* @__PURE__ */ jsx("img", {
																		className: "mark-lazy",
																		src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/collection/item-4.jpg",
																		"data-src": "",
																		alt: "Collection 4"
																	})
																}), /* @__PURE__ */ jsxs("div", {
																	className: "collection-text",
																	children: [
																		/* @__PURE__ */ jsx("p", { children: "Hublot Spirit Of Big Bang Moonphase Titanium" }),
																		/* @__PURE__ */ jsx("p", {
																			className: "collection-price",
																			children: "$960.00"
																		}),
																		/* @__PURE__ */ jsx("a", {
																			href: "/",
																			children: "VIEW DETAIL"
																		})
																	]
																})]
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-6 col-md-4 col-lg-3",
															children: /* @__PURE__ */ jsxs("div", {
																className: "collection-box",
																children: [/* @__PURE__ */ jsx("a", {
																	title: "Collection",
																	href: "/",
																	children: /* @__PURE__ */ jsx("img", {
																		className: "mark-lazy",
																		src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/collection/item-5.jpg",
																		"data-src": "",
																		alt: "Collection 5"
																	})
																}), /* @__PURE__ */ jsxs("div", {
																	className: "collection-text",
																	children: [
																		/* @__PURE__ */ jsx("p", { children: "Hublot Spirit Of Big Bang Moonphase Titanium" }),
																		/* @__PURE__ */ jsx("p", {
																			className: "collection-price",
																			children: "$680.00"
																		}),
																		/* @__PURE__ */ jsx("a", {
																			href: "/",
																			children: "VIEW DETAIL"
																		})
																	]
																})]
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-6 col-md-4 col-lg-3",
															children: /* @__PURE__ */ jsxs("div", {
																className: "collection-box",
																children: [/* @__PURE__ */ jsx("a", {
																	title: "Collection",
																	href: "/",
																	children: /* @__PURE__ */ jsx("img", {
																		className: "mark-lazy",
																		src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/collection/item-6.jpg",
																		"data-src": "",
																		alt: "Collection 6"
																	})
																}), /* @__PURE__ */ jsxs("div", {
																	className: "collection-text",
																	children: [
																		/* @__PURE__ */ jsx("p", { children: "Hublot Spirit Of Big Bang Moonphase Titanium" }),
																		/* @__PURE__ */ jsx("p", {
																			className: "collection-price",
																			children: "$660.00"
																		}),
																		/* @__PURE__ */ jsx("a", {
																			href: "/",
																			children: "VIEW DETAIL"
																		})
																	]
																})]
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-6 col-md-4 col-lg-3",
															children: /* @__PURE__ */ jsxs("div", {
																className: "collection-box",
																children: [/* @__PURE__ */ jsx("a", {
																	title: "Collection",
																	href: "/",
																	children: /* @__PURE__ */ jsx("img", {
																		className: "mark-lazy",
																		src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/collection/item-7.jpg",
																		"data-src": "",
																		alt: "Collection 7"
																	})
																}), /* @__PURE__ */ jsxs("div", {
																	className: "collection-text",
																	children: [
																		/* @__PURE__ */ jsx("p", { children: "Hublot Spirit Of Big Bang Moonphase Titanium" }),
																		/* @__PURE__ */ jsx("p", {
																			className: "collection-price",
																			children: "$880.00"
																		}),
																		/* @__PURE__ */ jsx("a", {
																			href: "/",
																			children: "VIEW DETAIL"
																		})
																	]
																})]
															})
														}),
														/* @__PURE__ */ jsx("div", {
															className: "item col-xs-6 col-sm-6 col-md-4 col-lg-3",
															children: /* @__PURE__ */ jsxs("div", {
																className: "collection-box",
																children: [/* @__PURE__ */ jsx("a", {
																	title: "Collection",
																	href: "/",
																	children: /* @__PURE__ */ jsx("img", {
																		className: "mark-lazy",
																		src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/collection/item-8.jpg",
																		"data-src": "",
																		alt: "Collection 8"
																	})
																}), /* @__PURE__ */ jsxs("div", {
																	className: "collection-text",
																	children: [
																		/* @__PURE__ */ jsx("p", { children: "Hublot Spirit Of Big Bang Moonphase Titanium" }),
																		/* @__PURE__ */ jsx("p", {
																			className: "collection-price",
																			children: "$860.00"
																		}),
																		/* @__PURE__ */ jsx("a", {
																			href: "/",
																			children: "VIEW DETAIL"
																		})
																	]
																})]
															})
														})
													]
												})
											}), /* @__PURE__ */ jsx("div", {
												className: "second-font btn-view-more",
												children: /* @__PURE__ */ jsx("a", {
													href: "/",
													children: "VIEW MORE"
												})
											})]
										})
									]
								})
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "multi-lines-box margin-b100",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "multi-lines",
										children: "\xA0"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "multi-lines",
										children: "\xA0"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "multi-lines",
										children: "\xA0"
									})
								]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "container",
								children: /* @__PURE__ */ jsx("div", {
									className: "block-news",
									children: /* @__PURE__ */ jsx("div", {
										className: "block-style-1 nav-style-1 absolute-nav hover-to-show margin-b100",
										children: /* @__PURE__ */ jsxs("div", {
											className: "block",
											children: [
												/* @__PURE__ */ jsx("div", {
													className: "block-title",
													children: "LATEST POST"
												}),
												/* @__PURE__ */ jsx("div", {
													className: "block-sub-title",
													children: "LOREM IPSUM IS SIMPLY DUMMY TEXT OF THE PRINTING AND TYPESETTING INDUSTRY"
												}),
												/* @__PURE__ */ jsx("div", {
													className: "block-content",
													children: /* @__PURE__ */ jsx("div", {
														className: "block block-slider-post",
														children: /* @__PURE__ */ jsx("div", {
															className: "block-title",
															children: /* @__PURE__ */ jsx("strong", { children: "Latest Blog Posts" })
														})
													})
												})
											]
										})
									})
								})
							})
						]
					})
				]
			})
		})
	}), /* @__PURE__ */ jsx("div", {
		className: "page-bottom",
		children: /* @__PURE__ */ jsxs("div", {
			className: "content",
			children: [/* @__PURE__ */ jsx("div", {
				className: "display-popup",
				style: { display: "none" },
				children: /* @__PURE__ */ jsx("div", {
					id: "newsletter-popup",
					children: /* @__PURE__ */ jsx("form", {
						className: "form subscribe",
						noValidate: "",
						action: "http://magento2.magentech.com/themes/sm_time/pub/default/newsletter/subscriber/new/",
						method: "post",
						"data-mage-init": "{\"validation\": {\"errorClass\": \"mage-error\"}}",
						id: "newsletter-popup-validate-detail",
						children: /* @__PURE__ */ jsxs("div", {
							className: "w-newsletter clearfix",
							children: [/* @__PURE__ */ jsx("div", {
								className: "newsletter-image",
								children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("a", {
									title: "Image Newsletter",
									href: "/",
									children: /* @__PURE__ */ jsx("img", {
										src: "media/wysiwyg/newsletter/image-newsletter-popup.jpg",
										alt: "Newsletter",
										width: 355,
										height: 370
									})
								}) })
							}), /* @__PURE__ */ jsxs("div", {
								className: "newsletter-info",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "news-top-title text-theme-color",
										children: "Daily Promotion"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "news-bottom-title",
										children: "SIGN UP NEWSLETTER"
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "form-newsletter-popup",
										children: [/* @__PURE__ */ jsx("div", {
											className: "input-box",
											children: /* @__PURE__ */ jsx("input", {
												name: "email",
												type: "email",
												className: "input-text"
											})
										}), /* @__PURE__ */ jsx("div", {
											className: "action-newsletter",
											children: /* @__PURE__ */ jsx("button", {
												className: "action subscribe primary",
												title: "Subscribe",
												type: "submit",
												children: /* @__PURE__ */ jsx("span", { children: "Subscribe" })
											})
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "subscribe-bottom",
										children: [/* @__PURE__ */ jsx("div", {
											id: "uniform-dont-show-again",
											className: "checker",
											children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("input", {
												id: "dont-show-again",
												type: "checkbox"
											}) })
										}), /* @__PURE__ */ jsx("label", {
											htmlFor: "dont-show-again",
											children: "Don't show this popup again"
										})]
									})
								]
							})]
						})
					})
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: "back2top",
				children: [/* @__PURE__ */ jsx("div", {
					className: "b-icon",
					children: "↑"
				}), /* @__PURE__ */ jsx("div", {
					className: "b-text",
					children: "Back to Top"
				})]
			})]
		})
	})] });
};
var Home_default = UNSAFE_withComponentProps(Home);
// src/components/Elements/BestSeller.jsx
var BestSeller = () => {
	const [bestSellers, setBestSellers] = useState([]);
	useEffect(() => {
		async function fetchBestSellerProduct() {
			const data = await (await fetch(`http://localhost:8000/bestSellerProducts`)).json();
			setBestSellers(data);
		}
		fetchBestSellerProduct();
	}, []);
	return /* @__PURE__ */ jsx("div", {
		className: "product-sidebar hidden-rating",
		children: /* @__PURE__ */ jsxs("div", {
			className: "block block-list-products",
			children: [/* @__PURE__ */ jsx("div", {
				className: "block-title",
				children: /* @__PURE__ */ jsx("strong", { children: "Best sellers" })
			}), /* @__PURE__ */ jsx("div", {
				className: "block-content",
				children: /* @__PURE__ */ jsx("div", {
					id: "filterproducts_0",
					className: "product-type-list",
					children: /* @__PURE__ */ jsx("div", {
						className: "products list items product-items filterproducts",
						children: bestSellers.map((bestSeller) => /* @__PURE__ */ jsx("div", {
							className: "item product product-item",
							children: /* @__PURE__ */ jsxs("div", {
								className: "product-item-info",
								"data-container": "product-grid",
								children: [/* @__PURE__ */ jsx("div", {
									className: "image-product",
									children: /* @__PURE__ */ jsx("a", {
										href: "default/short-sleeves-shirt-merino-wool-baselayer-top.html",
										className: "product photo product-item-photo",
										tabIndex: -1,
										children: /* @__PURE__ */ jsx("span", {
											className: "product-image-container product-image-container-140",
											style: { width: 110 },
											children: /* @__PURE__ */ jsx("span", {
												className: "product-image-wrapper",
												children: /* @__PURE__ */ jsx("img", {
													className: "product-image-photo lazyload",
													src: bestSeller.image,
													"data-src": "",
													loading: "lazy",
													width: 110,
													height: 110,
													alt: bestSeller.name
												})
											})
										})
									})
								}), /* @__PURE__ */ jsxs("div", {
									className: "product details product-item-details",
									children: [
										/* @__PURE__ */ jsx("strong", {
											className: "product name product-item-name",
											children: /* @__PURE__ */ jsx("a", {
												className: "product-item-link",
												href: "default/short-sleeves-shirt-merino-wool-baselayer-top.html",
												children: bestSeller.name
											})
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "product-reviews-summary short",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "rating-summary",
												children: [/* @__PURE__ */ jsx("span", {
													className: "label",
													children: /* @__PURE__ */ jsx("span", { children: "Rating:" })
												}), /* @__PURE__ */ jsx("div", {
													className: "rating-result",
													id: "rating-result_140",
													title: "80%",
													children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("span", { children: "80%" }) })
												})]
											}), /* @__PURE__ */ jsx("div", {
												className: "reviews-actions",
												children: /* @__PURE__ */ jsxs("a", {
													className: "action view",
													href: "default/short-sleeves-shirt-merino-wool-baselayer-top.html#reviews",
													children: ["1 \xA0", /* @__PURE__ */ jsx("span", { children: "Review " })]
												})
											})]
										}),
										/* @__PURE__ */ jsx("div", {
											className: "price-box price-final_price",
											"data-role": "priceBox",
											"data-product-id": 140,
											"data-price-box": "product-id-140",
											children: /* @__PURE__ */ jsx("span", {
												className: "price-container price-final_price tax weee",
												children: /* @__PURE__ */ jsx("span", {
													id: "product-price-140",
													"data-price-amount": 270,
													"data-price-type": "finalPrice",
													className: "price-wrapper ",
													children: /* @__PURE__ */ jsxs("span", {
														className: "price",
														children: ["$", bestSeller.price]
													})
												})
											})
										})
									]
								})]
							})
						}))
					})
				})
			})]
		})
	});
};
// src/components/Elements/BreadCrumbs.jsx
var BreadCrumbs = ({ product }) => {
	return /* @__PURE__ */ jsx("div", {
		className: "title-breadcrumbs",
		children: /* @__PURE__ */ jsx("div", {
			className: "container",
			children: /* @__PURE__ */ jsx("div", {
				className: "breadcrumbs",
				children: /* @__PURE__ */ jsx("div", {
					className: "container",
					children: /* @__PURE__ */ jsxs("ul", {
						className: "items",
						children: [
							/* @__PURE__ */ jsx("li", {
								className: "item home",
								children: /* @__PURE__ */ jsx("a", {
									href: "default/index.html",
									title: "Go to Home Page",
									children: "Home"
								})
							}),
							/* @__PURE__ */ jsx("li", {
								className: "item category96",
								children: /* @__PURE__ */ jsx("a", {
									href: "default/categories-demo.html",
									title: "",
									children: "Categories Demo"
								})
							}),
							/* @__PURE__ */ jsx("li", {
								className: "item category99",
								children: /* @__PURE__ */ jsx("a", {
									href: "default/categories-demo/right-sidebar.html",
									title: "",
									children: "Right Sidebar"
								})
							}),
							/* @__PURE__ */ jsx("li", {
								className: "item product",
								children: /* @__PURE__ */ jsx("strong", { children: product.name })
							})
						]
					})
				})
			})
		})
	});
};
// src/pages/Shop/Shop.jsx
var Shop_exports = /* @__PURE__ */ __exportAll({ default: () => Shop_default });
var Shop = () => {
	const [manufacturers, setManufacturers] = useState([]);
	const [colors, setColors] = useState([]);
	const [productSizes, setProductSizes] = useState([]);
	const search = useLocation().search;
	console.log(search);
	useEffect(() => {
		const fetchManufacturers = async () => {
			const data = await (await fetch("http://localhost:8000/manufacturer")).json();
			setManufacturers(data);
		};
		fetchManufacturers();
	}, []);
	useEffect(() => {
		const fetchColors = async () => {
			const data = await (await fetch("http://localhost:8000/color")).json();
			setColors(data);
		};
		fetchColors();
	}, []);
	useEffect(() => {
		const fetchProductSizes = async () => {
			const data = await (await fetch("http://localhost:8000/size")).json();
			setProductSizes(data);
		};
		fetchProductSizes();
	}, []);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("div", {
			className: "title-breadcrumbs",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container",
				children: [/* @__PURE__ */ jsx("div", {
					className: "page-title-wrapper",
					children: /* @__PURE__ */ jsx("h1", {
						className: "page-title",
						id: "page-title-heading",
						"aria-labelledby": "page-title-heading toolbar-amount",
						children: /* @__PURE__ */ jsx("span", {
							className: "base",
							"data-ui-id": "page-title-wrapper",
							children: "Men's Watches"
						})
					})
				}), /* @__PURE__ */ jsx("div", {
					className: "breadcrumbs",
					children: /* @__PURE__ */ jsx("div", {
						className: "container",
						children: /* @__PURE__ */ jsxs("ul", {
							className: "items",
							children: [/* @__PURE__ */ jsx("li", {
								className: "item home",
								children: /* @__PURE__ */ jsx(Link, {
									to: "/",
									title: "Go to Home Page",
									children: "Home"
								})
							}), /* @__PURE__ */ jsx("li", {
								className: "item category12",
								children: /* @__PURE__ */ jsx("strong", { children: "Men's Watches" })
							})]
						})
					})
				})]
			})
		}),
		/* @__PURE__ */ jsxs("main", {
			id: "maincontent",
			className: "page-main",
			children: [/* @__PURE__ */ jsx("div", {
				className: "category-view",
				children: /* @__PURE__ */ jsx("div", {
					className: "category-image",
					children: /* @__PURE__ */ jsx("img", {
						src: "../media/catalog/category/menwatches_1.png",
						alt: "Men's Watches",
						title: "Men's Watches",
						className: "image"
					})
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: "columns row flex-row-reverse",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "column col-lg-10 main",
					children: [
						/* @__PURE__ */ jsx("input", {
							name: "form_key",
							type: "hidden",
							defaultValue: "yDWD4CGlrqta0hiR"
						}),
						/* @__PURE__ */ jsx("div", {
							id: "authenticationPopup",
							"data-bind": "scope:'authenticationPopup', style: {display: 'none'}"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "toolbar row align-items-center justify-content-between toolbar-products",
							"data-mage-init": "{\"productListToolbarForm\":{\"mode\":\"product_list_mode\",\"direction\":\"product_list_dir\",\"order\":\"product_list_order\",\"limit\":\"product_list_limit\",\"modeDefault\":\"grid\",\"directionDefault\":\"asc\",\"orderDefault\":\"position\",\"limitDefault\":12,\"url\":\"http:\\/\\/magento2.magentech.com\\/themes\\/sm_time\\/pub\\/default\\/men-watches.html\",\"formKey\":\"yDWD4CGlrqta0hiR\",\"post\":false}}",
							children: [/* @__PURE__ */ jsx("div", {
								className: "col-lg-6",
								children: /* @__PURE__ */ jsx("p", {
									className: "toolbar-amount",
									id: "toolbar-amount"
								})
							}), /* @__PURE__ */ jsx("div", {
								className: "col-lg-6",
								children: /* @__PURE__ */ jsx("div", {
									className: "ionndiewewer d-flex align-items-center justify-content-end",
									children: /* @__PURE__ */ jsx("div", {
										className: "toolbar-sorter mr-5",
										children: /* @__PURE__ */ jsx("label", {
											className: "sorter-label",
											htmlFor: "sorter",
											children: "Sort By"
										})
									})
								})
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "products wrapper grid products-grid product-grid-wrapper",
							children: /* @__PURE__ */ jsx("ol", { className: "products fix-shadow block-style-1 list items shop-items-wrapper product-items" })
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "toolbar toolbar-products",
							"data-mage-init": "{\"productListToolbarForm\":{\"mode\":\"product_list_mode\",\"direction\":\"product_list_dir\",\"order\":\"product_list_order\",\"limit\":\"product_list_limit\",\"modeDefault\":\"grid\",\"directionDefault\":\"asc\",\"orderDefault\":\"position\",\"limitDefault\":12,\"url\":\"http:\\/\\/magento2.magentech.com\\/themes\\/sm_time\\/pub\\/default\\/men-watches.html\",\"formKey\":\"yDWD4CGlrqta0hiR\",\"post\":false}}",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "modes",
									children: [
										/* @__PURE__ */ jsx("strong", {
											className: "modes-label",
											id: "modes-label",
											children: "View as"
										}),
										/* @__PURE__ */ jsx("strong", {
											title: "Grid",
											className: "modes-mode active mode-grid",
											"data-value": "grid",
											children: /* @__PURE__ */ jsx("span", { children: "Grid" })
										}),
										/* @__PURE__ */ jsx("a", {
											className: "modes-mode mode-list",
											title: "List",
											href: "/",
											"data-role": "mode-switcher",
											"data-value": "list",
											id: "mode-list",
											"aria-labelledby": "modes-label mode-list",
											children: /* @__PURE__ */ jsx("span", { children: "List" })
										})
									]
								}),
								/* @__PURE__ */ jsxs("p", {
									className: "toolbar-amount",
									id: "toolbar-amount",
									children: [/* @__PURE__ */ jsx("span", {
										className: "toolbar-number",
										children: "10"
									}), " Items"]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "toolbar-sorter sorter",
									children: [
										/* @__PURE__ */ jsx("label", {
											className: "sorter-label",
											htmlFor: "sorter",
											children: "Sort By"
										}),
										/* @__PURE__ */ jsxs("select", {
											id: "sorter",
											"data-role": "sorter",
											className: "sorter-options",
											children: [
												/* @__PURE__ */ jsx("option", {
													value: "position",
													selected: "selected",
													children: "Position"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "name",
													children: "Product Name "
												}),
												/* @__PURE__ */ jsx("option", {
													value: "price",
													children: "Price "
												})
											]
										}),
										/* @__PURE__ */ jsx("a", {
											title: "Set Descending Direction",
											href: "/",
											className: "action sorter-action sort-asc",
											"data-role": "direction-switcher",
											"data-value": "desc",
											children: /* @__PURE__ */ jsx("span", { children: "Set Descending Direction" })
										})
									]
								})
							]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "sidebar col-lg-2 sidebar-main",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "block filter",
							id: "layered-filter-block",
							"data-mage-init": "{\"collapsible\":{\"openedState\": \"active\", \"collapsible\": true, \"active\": false, \"collateral\": { \"openedState\": \"filter-active\", \"element\": \"body\" } }}",
							children: [/* @__PURE__ */ jsx("div", {
								className: "block-title filter-title",
								"data-count": 0,
								children: /* @__PURE__ */ jsx("strong", {
									"data-role": "title",
									children: "Filter Products By"
								})
							}), /* @__PURE__ */ jsxs("div", {
								className: "block-content filter-content",
								children: [/* @__PURE__ */ jsx("strong", {
									role: "heading",
									"aria-level": 2,
									className: "block-subtitle filter-subtitle",
									children: "Shopping Options"
								}), /* @__PURE__ */ jsxs("div", {
									className: "filter-options",
									id: "narrow-by-list",
									"data-role": "content",
									"data-mage-init": "{\"accordion\":{\"openedState\": \"active\", \"collapsible\": true, \"active\": false, \"multipleCollapsible\": false}}",
									children: [
										/* @__PURE__ */ jsxs("div", {
											"data-role": "collapsible",
											className: "filter-options-item mb-5",
											children: [/* @__PURE__ */ jsx("div", {
												"data-role": "title",
												className: "filter-options-title",
												children: "Price"
											}), /* @__PURE__ */ jsxs("div", {
												"data-role": "content",
												className: "sfrewergrtrer p-3 row align-items-center justify-content-around",
												children: [
													/* @__PURE__ */ jsx("div", {
														className: "dejhiwrre col-lg-5",
														children: /* @__PURE__ */ jsx("label", {
															htmlFor: "",
															children: "Min"
														})
													}),
													/* @__PURE__ */ jsx("div", {
														className: "dejhiwrre col-lg-2",
														children: "-"
													}),
													/* @__PURE__ */ jsx("div", {
														className: "dejhiwrre col-lg-5",
														children: /* @__PURE__ */ jsx("label", {
															htmlFor: "",
															children: "Max"
														})
													})
												]
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											"data-role": "collapsible",
											className: "filter-options-item",
											children: [/* @__PURE__ */ jsx("div", {
												"data-role": "title",
												className: "filter-options-title",
												children: "Manufacturer"
											}), /* @__PURE__ */ jsx("div", {
												"data-role": "content",
												className: "filter-options-content",
												children: /* @__PURE__ */ jsx("ol", {
													className: "items",
													children: manufacturers.map((manufacturer) => /* @__PURE__ */ jsx("li", {
														className: "my item",
														children: /* @__PURE__ */ jsx("label", {
															className: "mnfrer w-100",
															htmlFor: `mnfrer-${manufacturer.id}`,
															children: manufacturer.mnuftrer
														})
													}, manufacturer.id))
												})
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											"data-role": "collapsible",
											className: "filter-options-item",
											children: [/* @__PURE__ */ jsx("div", {
												"data-role": "title",
												className: "filter-options-title",
												children: "Color"
											}), /* @__PURE__ */ jsx("div", {
												"data-role": "content",
												className: "filter-options-content",
												children: /* @__PURE__ */ jsx("div", {
													className: "ioendewrer p-4 d-flex flex-wrap justify-content-between",
													children: colors.map((color) => /* @__PURE__ */ jsx("div", {
														className: `color-${color.id} m-2`,
														children: /* @__PURE__ */ jsx("label", {
															className: "bc p-4",
															htmlFor: `clor-${color.id}`,
															style: { backgroundColor: `${color.colorCode}` }
														})
													}, color.id))
												})
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											"data-role": "collapsible",
											className: "filter-options-item",
											children: [/* @__PURE__ */ jsx("div", {
												"data-role": "title",
												className: "filter-options-title",
												children: "Size"
											}), /* @__PURE__ */ jsx("div", {
												"data-role": "content",
												className: "filter-options-content",
												children: /* @__PURE__ */ jsx("ol", {
													className: "dikenwihijner items",
													children: productSizes.map((pSize) => /* @__PURE__ */ jsx("li", {
														className: "my item",
														children: /* @__PURE__ */ jsxs("label", {
															className: "color w-100",
															htmlFor: `color-${pSize.id}`,
															children: [pSize.productSize, " cm"]
														})
													}, pSize.id))
												})
											})]
										})
									]
								})]
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "banner-image",
							children: /* @__PURE__ */ jsx("a", {
								title: "Banner Image",
								href: "/",
								children: /* @__PURE__ */ jsx("img", {
									className: "mark-lazy lazyload w-100 h-100",
									style: { maxHeight: "100%" },
									src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/banner/banner-sidebar.jpg",
									"data-src": "",
									alt: "Banner"
								})
							})
						}),
						/* @__PURE__ */ jsx(BestSeller, {}),
						/* @__PURE__ */ jsx("div", {
							className: "sidebar sidebar-additional",
							children: /* @__PURE__ */ jsxs("div", {
								className: "block block-compare",
								"data-bind": "scope: 'compareProducts'",
								"data-role": "compare-products-sidebar",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "block-title",
										children: [/* @__PURE__ */ jsx("strong", {
											id: "block-compare-heading",
											role: "heading",
											"aria-level": 2,
											children: "Compare Products"
										}), /* @__PURE__ */ jsx("span", {
											className: "counter qty no-display",
											"data-bind": "text: compareProducts().countCaption, css: {'no-display': !compareProducts().count}"
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "block-content no-display",
										"aria-labelledby": "block-compare-heading",
										"data-bind": "css: {'no-display': !compareProducts().count}",
										children: [/* @__PURE__ */ jsx("ol", {
											id: "compare-items",
											className: "product-items product-items-names",
											"data-bind": "foreach: compareProducts().items",
											children: /* @__PURE__ */ jsxs("li", {
												className: "product-item",
												children: [
													/* @__PURE__ */ jsx("input", {
														type: "hidden",
														className: "compare-item-id",
														"data-bind": "value: id"
													}),
													/* @__PURE__ */ jsx("strong", {
														className: "product-item-name",
														children: /* @__PURE__ */ jsx("a", {
															href: "/",
															"aria-label": "Home",
															className: "product-item-link"
														})
													}),
													/* @__PURE__ */ jsx("a", {
														href: "/",
														title: "Remove This Item",
														className: "action delete",
														children: /* @__PURE__ */ jsx("span", { children: "Remove This Item" })
													})
												]
											})
										}), /* @__PURE__ */ jsxs("div", {
											className: "actions-toolbar",
											children: [/* @__PURE__ */ jsx("div", {
												className: "primary",
												children: /* @__PURE__ */ jsx("a", {
													href: "/",
													"data-bind": "attr: {'href': compareProducts().listUrl}",
													className: "action compare primary",
													children: /* @__PURE__ */ jsx("span", { children: "Compare" })
												})
											}), /* @__PURE__ */ jsx("div", {
												className: "secondary",
												children: /* @__PURE__ */ jsx("a", {
													href: "/",
													id: "compare-clear-all",
													className: "action clear",
													children: /* @__PURE__ */ jsx("span", { children: "Clear All" })
												})
											})]
										})]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "empty",
										children: "You have no items to compare."
									})
								]
							})
						})
					]
				})]
			})]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "page-bottom",
			children: /* @__PURE__ */ jsxs("div", {
				className: "content",
				children: [/* @__PURE__ */ jsx("div", {
					className: "display-popup",
					style: { display: "none" },
					children: /* @__PURE__ */ jsx("div", {
						id: "newsletter-popup",
						children: /* @__PURE__ */ jsx("form", {
							className: "form subscribe",
							noValidate: "",
							action: "http://magento2.magentech.com/themes/sm_time/pub/default/newsletter/subscriber/new/",
							method: "post",
							"data-mage-init": "{\"validation\": {\"errorClass\": \"mage-error\"}}",
							id: "newsletter-popup-validate-detail",
							children: /* @__PURE__ */ jsxs("div", {
								className: "w-newsletter clearfix",
								children: [/* @__PURE__ */ jsx("div", {
									className: "newsletter-image",
									children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("a", {
										title: "Image Newsletter",
										href: "/",
										children: /* @__PURE__ */ jsx("img", {
											src: "../media/wysiwyg/newsletter/image-newsletter-popup.jpg",
											alt: "Newsletter",
											width: 355,
											height: 370
										})
									}) })
								}), /* @__PURE__ */ jsxs("div", {
									className: "newsletter-info",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "news-top-title text-theme-color",
											children: "Daily Promotion"
										}),
										/* @__PURE__ */ jsx("div", {
											className: "news-bottom-title",
											children: "SIGN UP NEWSLETTER"
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "form-newsletter-popup",
											children: [/* @__PURE__ */ jsx("div", {
												className: "input-box",
												children: /* @__PURE__ */ jsx("input", {
													name: "email",
													type: "email",
													className: "input-text"
												})
											}), /* @__PURE__ */ jsx("div", {
												className: "action-newsletter",
												children: /* @__PURE__ */ jsx("button", {
													className: "action subscribe primary",
													title: "Subscribe",
													type: "submit",
													children: /* @__PURE__ */ jsx("span", { children: "Subscribe" })
												})
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "subscribe-bottom",
											children: [/* @__PURE__ */ jsx("div", {
												id: "uniform-dont-show-again",
												className: "checker",
												children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("input", {
													id: "dont-show-again",
													type: "checkbox"
												}) })
											}), /* @__PURE__ */ jsx("label", {
												htmlFor: "dont-show-again",
												children: "Don't show this popup again"
											})]
										})
									]
								})]
							})
						})
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "back2top",
					children: [/* @__PURE__ */ jsx("div", {
						className: "b-icon",
						children: "↑"
					}), /* @__PURE__ */ jsx("div", {
						className: "b-text",
						children: "Back to Top"
					})]
				})]
			})
		})
	] });
};
var Shop_default = UNSAFE_withComponentProps(Shop);
// src/pages/ProductDetails/ProductDetail.jsx
var ProductDetail_exports = /* @__PURE__ */ __exportAll({ default: () => ProductDetail_default });
var ProductDetail = () => {
	const [product, setProduct] = useState({});
	const [relatedProducts, setRelatedProducts] = useState([]);
	const { cartList, addToCart, removeFromCart } = useCart();
	const { productsWishlist, addToWishlist, removeFromWishlist } = useWishlist();
	const { id } = useParams();
	useEffect(() => {
		async function fetchProduct() {
			const URL = `http://localhost:8000/products/${id}`;
			const data = await (await fetch(URL)).json();
			setProduct(data);
		}
		fetchProduct();
	}, [id]);
	console.log(product);
	const relatedSettings = {
		dots: false,
		arrows: true,
		infinite: false,
		speed: 500,
		slidesToShow: 5,
		slidesToScroll: 1,
		initialSlide: 0,
		responsive: [
			{
				breakpoint: 1920,
				settings: { slidesToShow: 5 }
			},
			{
				breakpoint: 1681,
				settings: { slidesToShow: 5 }
			},
			{
				breakpoint: 1441,
				settings: { slidesToShow: 5 }
			},
			{
				breakpoint: 1200,
				settings: { slidesToShow: 4 }
			},
			{
				breakpoint: 992,
				settings: { slidesToShow: 3 }
			},
			{
				breakpoint: 768,
				settings: { slidesToShow: 2 }
			},
			{
				breakpoint: 481,
				settings: { slidesToShow: 2 }
			},
			{
				breakpoint: 0,
				settings: { slidesToShow: 1 }
			}
		]
	};
	useEffect(() => {
		async function fetchRelatedProduct() {
			const data = await (await fetch("http://localhost:8000/relatedProducts")).json();
			setRelatedProducts(data);
		}
		fetchRelatedProduct();
	}, []);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(BreadCrumbs, { product }),
		/* @__PURE__ */ jsx("main", {
			id: "maincontent",
			className: "page-main",
			children: /* @__PURE__ */ jsxs("div", {
				className: "columns row",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "column main col-lg-10",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "row",
						children: [/* @__PURE__ */ jsx("div", {
							className: "col-lg-3 mb-3",
							children: /* @__PURE__ */ jsx("img", {
								src: product.image,
								alt: product.name
							})
						}), /* @__PURE__ */ jsx("div", {
							className: "col-lg-9 mb-3",
							children: /* @__PURE__ */ jsxs("div", {
								className: "product-info-main p-i-m",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "page-title-wrapper product",
										children: /* @__PURE__ */ jsx("h1", {
											className: "page-title",
											children: /* @__PURE__ */ jsx("span", {
												className: "base",
												"data-ui-id": "page-title-wrapper",
												itemProp: "name",
												children: product.name
											})
										})
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "product-reviews-summary",
										itemProp: "aggregateRating",
										itemScope: "",
										itemType: "http://schema.org/AggregateRating",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "rating-summary",
											children: [/* @__PURE__ */ jsx("span", {
												className: "label",
												children: /* @__PURE__ */ jsx("span", { children: "Rating:" })
											}), /* @__PURE__ */ jsx("div", {
												className: "rating-result",
												id: "rating-result_136",
												title: "80%",
												children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsxs("span", { children: [
													/* @__PURE__ */ jsx("span", {
														itemProp: "ratingValue",
														children: "80 "
													}),
													"% of",
													" ",
													/* @__PURE__ */ jsx("span", {
														itemProp: "bestRating",
														children: "100"
													})
												] }) })
											})]
										}), /* @__PURE__ */ jsxs("div", {
											className: "reviews-actions",
											children: [/* @__PURE__ */ jsxs("a", {
												className: "action view",
												href: "default/woolly-clothing-merino-wool-crew-neck-tee-shirt.html#reviews",
												children: [
													/* @__PURE__ */ jsx("span", {
														itemProp: "reviewCount",
														children: "1"
													}),
													"\xA0",
													/* @__PURE__ */ jsx("span", { children: "Review " })
												]
											}), /* @__PURE__ */ jsxs("a", {
												className: "action add",
												href: "default/woolly-clothing-merino-wool-crew-neck-tee-shirt.html#review-form",
												children: ["Add Your Review", " "]
											})]
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "product-info-stock-sku",
										children: [/* @__PURE__ */ jsx("div", {
											className: "stock available",
											title: "Availability",
											children: /* @__PURE__ */ jsx("span", { children: "In stock" })
										}), /* @__PURE__ */ jsxs("div", {
											className: "product attribute sku",
											children: [/* @__PURE__ */ jsx("strong", {
												className: "type",
												children: "SKU"
											}), /* @__PURE__ */ jsx("div", {
												className: "value",
												itemProp: "sku",
												children: "MT-8569035"
											})]
										})]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "product attribute overview",
										children: /* @__PURE__ */ jsx("div", {
											className: "value",
											itemProp: "description",
											children: /* @__PURE__ */ jsx("p", { children: product.desc })
										})
									}),
									/* @__PURE__ */ jsx("div", {
										className: "product-info-price",
										children: /* @__PURE__ */ jsx("div", {
											className: "price-box price-final_price",
											"data-role": "priceBox",
											"data-product-id": 136,
											"data-price-box": "product-id-136",
											children: /* @__PURE__ */ jsxs("span", {
												className: "price-container price-final_price tax weee",
												itemProp: "offers",
												itemScope: "",
												itemType: "http://schema.org/Offer",
												children: [
													/* @__PURE__ */ jsx("span", {
														id: "product-price-136",
														"data-price-amount": 510,
														"data-price-type": "finalPrice",
														className: "price-wrapper ",
														children: /* @__PURE__ */ jsxs("span", {
															className: "price",
															children: ["$", product.price]
														})
													}),
													/* @__PURE__ */ jsx("meta", {
														itemProp: "price",
														content: 510
													}),
													/* @__PURE__ */ jsx("meta", {
														itemProp: "priceCurrency",
														content: "USD"
													})
												]
											})
										})
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "product-add-form",
										children: [
											/* @__PURE__ */ jsx("input", {
												type: "hidden",
												name: "product",
												defaultValue: 136
											}),
											/* @__PURE__ */ jsx("input", {
												type: "hidden",
												name: "selected_configurable_option",
												defaultValue: ""
											}),
											/* @__PURE__ */ jsx("input", {
												type: "hidden",
												name: "related_product",
												id: "related-products-field",
												defaultValue: ""
											}),
											/* @__PURE__ */ jsx("input", {
												type: "hidden",
												name: "item",
												defaultValue: 136
											}),
											/* @__PURE__ */ jsx("input", {
												name: "form_key",
												type: "hidden",
												defaultValue: "yDWD4CGlrqta0hiR"
											}),
											/* @__PURE__ */ jsx("div", {
												className: "box-tocart",
												children: /* @__PURE__ */ jsxs("div", {
													className: "fieldset",
													children: [/* @__PURE__ */ jsxs("div", {
														className: "field qty",
														children: [/* @__PURE__ */ jsx("label", {
															className: "label",
															htmlFor: "qty",
															children: /* @__PURE__ */ jsx("span", { children: "Qty" })
														}), /* @__PURE__ */ jsx("div", {
															className: "control",
															children: /* @__PURE__ */ jsx("input", {
																type: "number",
																name: "qty",
																id: "qty",
																min: 0,
																defaultValue: 1,
																title: "Qty",
																className: "input-text qty",
																"data-validate": "{\"required-number\":true,\"validate-item-quantity\":{\"maxAllowed\":10000}}"
															})
														})]
													}), /* @__PURE__ */ jsx("span", {
														className: "dohweirewre",
														children: cartList.find((item) => item.id === product.id) ? /* @__PURE__ */ jsx("button", {
															onClick: () => removeFromCart(product),
															className: "action btn btn-danger",
															children: /* @__PURE__ */ jsx("span", { children: "Remove from Cart" })
														}) : /* @__PURE__ */ jsx("button", {
															onClick: () => addToCart(product),
															className: "action primary tocart",
															children: /* @__PURE__ */ jsx("span", { children: "Add to Cart" })
														})
													})]
												})
											})
										]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "product-social-links",
										children: /* @__PURE__ */ jsxs("div", {
											className: "product-addto-links",
											children: [productsWishlist.find((item) => item.id === product.id) ? /* @__PURE__ */ jsxs("button", {
												onClick: () => removeFromWishlist(product),
												className: "action towishlist",
												children: [
													/* @__PURE__ */ jsx("i", { class: "bi bi-heart-fill" }),
													" ",
													/* @__PURE__ */ jsx("span", { children: "Remove from Wish List" })
												]
											}) : /* @__PURE__ */ jsxs("button", {
												onClick: () => addToWishlist(product),
												className: "action towishlist",
												children: [
													/* @__PURE__ */ jsx("i", { class: "bi bi-heart" }),
													" ",
													/* @__PURE__ */ jsx("span", { children: "Add to Wish List" })
												]
											}), /* @__PURE__ */ jsx("button", {
												className: "action tocompare",
												children: /* @__PURE__ */ jsx("span", { children: "Add to Compare" })
											})]
										})
									})
								]
							})
						})]
					}), /* @__PURE__ */ jsx("div", {
						className: "product info detailed",
						children: /* @__PURE__ */ jsxs("div", {
							className: "product data items default-style",
							"data-mage-init": "{\"tabs\":{\"openedState\":\"active\"}}",
							children: [/* @__PURE__ */ jsxs("ul", {
								className: "resp-tabs-list",
								children: [
									/* @__PURE__ */ jsx("li", {
										className: "data item title",
										"aria-labelledby": "tab-label-description-title",
										"data-role": "collapsible",
										id: "tab-label-description",
										children: /* @__PURE__ */ jsxs("a", {
											className: "data switch",
											tabIndex: -1,
											"data-toggle": "switch",
											href: "/",
											id: "tab-label-description-title",
											children: ["Details", " "]
										})
									}),
									/* @__PURE__ */ jsx("li", {
										className: "data item title",
										"aria-labelledby": "tab-label-additional-title",
										"data-role": "collapsible",
										id: "tab-label-additional",
										children: /* @__PURE__ */ jsxs("a", {
											className: "data switch",
											tabIndex: -1,
											"data-toggle": "switch",
											href: "/",
											id: "tab-label-additional-title",
											children: ["More Information", " "]
										})
									}),
									/* @__PURE__ */ jsx("li", {
										className: "data item title",
										"aria-labelledby": "tab-label-reviews-title",
										"data-role": "collapsible",
										id: "tab-label-reviews",
										children: /* @__PURE__ */ jsxs("a", {
											className: "data switch",
											tabIndex: -1,
											"data-toggle": "switch",
											href: "/",
											id: "tab-label-reviews-title",
											children: [
												"Reviews ",
												/* @__PURE__ */ jsx("span", {
													className: "counter",
													children: "1"
												}),
												" "
											]
										})
									}),
									/* @__PURE__ */ jsx("li", {
										id: "tab-label-customtab",
										className: "data item title",
										"aria-labelledby": "tab-label-customtab-title",
										"data-role": "collapsible",
										role: "tab",
										"data-collapsible": "true",
										"aria-controls": "product.info.customtab",
										"aria-selected": "false",
										"aria-expanded": "true",
										tabIndex: 0,
										children: /* @__PURE__ */ jsxs("a", {
											className: "data switch",
											tabIndex: -1,
											"data-toggle": "switch",
											href: "/",
											id: "tab-label-reviews-title",
											children: ["Custom Tabs", " "]
										})
									})
								]
							}), /* @__PURE__ */ jsxs("div", {
								className: "resp-tabs-container",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "data item content resp-tab-content",
										id: "description",
										"data-role": "content",
										children: /* @__PURE__ */ jsx("div", {
											className: "product attribute description",
											children: /* @__PURE__ */ jsxs("div", {
												className: "value",
												children: [
													/* @__PURE__ */ jsx("p", { children: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis auto mr reprehenderit in voluptateveli esse cillum dolore eu fugiat nulla pariatur. Ut enim ad minim veniam, quis nostrud exercitation ullamc laboris nisi ut aliquip ex eacommod consequat. Duis reprehenderit iesse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sede eiusmod tempor incididunt ut labore et doloreme gna aliqua. Duis aute irure dolor in reprehenderit in voluptatevelit esse pariatur." }),
													/* @__PURE__ */ jsx("p", { children: "Duis aute irure reprehenderit in voluptateveli esse cillum dolore eu fugiat nulla pariatur. Ut enim ad minim vexercitation ullamco laboris nisi ut aliquip ex eacommod consequat. Duis reprehenderit in voluptate velit. esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident." }),
													/* @__PURE__ */ jsx("p", { children: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis auto mr reprehenderit in voluptateveli esse cillum dolore eu fugiat nulla pariatur. Ut enim ad minim veniam, quis nostrud exercitation ullamc laboris nisi ut aliquip ex eacommod consequat. Duis reprehenderit iesse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident. Lorem ipsum dolor sit amet, consectetur adipiscing elit," })
												]
											})
										})
									}),
									/* @__PURE__ */ jsx("div", {
										className: "data item content resp-tab-content",
										id: "additional",
										"data-role": "content",
										children: /* @__PURE__ */ jsx("div", {
											className: "additional-attributes-wrapper table-wrapper",
											children: /* @__PURE__ */ jsxs("table", {
												className: "data table additional-attributes",
												id: "product-attribute-specs-table",
												children: [/* @__PURE__ */ jsx("caption", {
													className: "table-caption",
													children: "More Information"
												}), /* @__PURE__ */ jsxs("tbody", { children: [/* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsx("th", {
													className: "col label",
													scope: "row",
													children: "Color"
												}), /* @__PURE__ */ jsx("td", {
													className: "col data",
													"data-th": "Color",
													children: "Yellow"
												})] }), /* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsx("th", {
													className: "col label",
													scope: "row",
													children: "Manufacturer"
												}), /* @__PURE__ */ jsx("td", {
													className: "col data",
													"data-th": "Manufacturer",
													children: "The Back Yard"
												})] })] })]
											})
										})
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "data item content resp-tab-content",
										id: "reviews",
										"data-role": "content",
										children: [/* @__PURE__ */ jsx("div", {
											id: "product-review-container",
											"data-role": "product-review"
										}), /* @__PURE__ */ jsxs("div", {
											className: "block review-add",
											children: [/* @__PURE__ */ jsx("div", {
												className: "block-title",
												children: /* @__PURE__ */ jsx("strong", { children: "Write Your Own Review" })
											}), /* @__PURE__ */ jsx("div", {
												className: "block-content",
												children: /* @__PURE__ */ jsxs("form", {
													action: "http://magento2.magentech.com/themes/sm_time/pub/default/review/product/post/id/136/",
													className: "review-form",
													method: "post",
													id: "review-form",
													"data-role": "product-review-form",
													"data-bind": "scope: 'review-form'",
													children: [
														/* @__PURE__ */ jsx("input", {
															name: "form_key",
															type: "hidden",
															defaultValue: "yDWD4CGlrqta0hiR"
														}),
														/* @__PURE__ */ jsxs("fieldset", {
															className: "fieldset review-fieldset",
															"data-hasrequired": "* Required Fields",
															children: [
																/* @__PURE__ */ jsxs("legend", {
																	className: "legend review-legend",
																	children: [/* @__PURE__ */ jsx("span", { children: "You're reviewing:" }), /* @__PURE__ */ jsx("strong", { children: "Hublot Spirit Of Big Bang Moonphase Titanium" })]
																}),
																/* @__PURE__ */ jsx("br", {}),
																/* @__PURE__ */ jsx("span", { id: "input-message-box" }),
																/* @__PURE__ */ jsxs("fieldset", {
																	className: "field required review-field-ratings",
																	children: [
																		/* @__PURE__ */ jsx("legend", {
																			className: "label",
																			children: /* @__PURE__ */ jsx("span", { children: "Your Rating" })
																		}),
																		/* @__PURE__ */ jsx("br", {}),
																		/* @__PURE__ */ jsxs("div", {
																			className: "control",
																			children: [/* @__PURE__ */ jsxs("div", {
																				className: "nested",
																				id: "product-review-table",
																				children: [
																					/* @__PURE__ */ jsxs("div", {
																						className: "field choice review-field-rating",
																						children: [/* @__PURE__ */ jsx("label", {
																							className: "label",
																							id: "Quality_rating_label",
																							children: /* @__PURE__ */ jsx("span", { children: "Quality" })
																						}), /* @__PURE__ */ jsxs("div", {
																							className: "control review-control-vote",
																							children: [
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[1]",
																									id: "Quality_1",
																									defaultValue: 1,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Quality_rating_label Quality_1_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-1",
																									htmlFor: "Quality_1",
																									title: "1 star",
																									id: "Quality_1_label",
																									children: /* @__PURE__ */ jsx("span", { children: "1 star" })
																								}),
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[1]",
																									id: "Quality_2",
																									defaultValue: 2,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Quality_rating_label Quality_2_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-2",
																									htmlFor: "Quality_2",
																									title: "2 stars",
																									id: "Quality_2_label",
																									children: /* @__PURE__ */ jsx("span", { children: "2 stars" })
																								}),
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[1]",
																									id: "Quality_3",
																									defaultValue: 3,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Quality_rating_label Quality_3_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-3",
																									htmlFor: "Quality_3",
																									title: "3 stars",
																									id: "Quality_3_label",
																									children: /* @__PURE__ */ jsx("span", { children: "3 stars" })
																								}),
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[1]",
																									id: "Quality_4",
																									defaultValue: 4,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Quality_rating_label Quality_4_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-4",
																									htmlFor: "Quality_4",
																									title: "4 stars",
																									id: "Quality_4_label",
																									children: /* @__PURE__ */ jsx("span", { children: "4 stars" })
																								}),
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[1]",
																									id: "Quality_5",
																									defaultValue: 5,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Quality_rating_label Quality_5_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-5",
																									htmlFor: "Quality_5",
																									title: "5 stars",
																									id: "Quality_5_label",
																									children: /* @__PURE__ */ jsx("span", { children: "5 stars" })
																								})
																							]
																						})]
																					}),
																					/* @__PURE__ */ jsxs("div", {
																						className: "field choice review-field-rating",
																						children: [/* @__PURE__ */ jsx("label", {
																							className: "label",
																							id: "Value_rating_label",
																							children: /* @__PURE__ */ jsx("span", { children: "Value" })
																						}), /* @__PURE__ */ jsxs("div", {
																							className: "control review-control-vote",
																							children: [
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[2]",
																									id: "Value_1",
																									defaultValue: 6,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Value_rating_label Value_1_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-1",
																									htmlFor: "Value_1",
																									title: "1 star",
																									id: "Value_1_label",
																									children: /* @__PURE__ */ jsx("span", { children: "1 star" })
																								}),
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[2]",
																									id: "Value_2",
																									defaultValue: 7,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Value_rating_label Value_2_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-2",
																									htmlFor: "Value_2",
																									title: "2 stars",
																									id: "Value_2_label",
																									children: /* @__PURE__ */ jsx("span", { children: "2 stars" })
																								}),
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[2]",
																									id: "Value_3",
																									defaultValue: 8,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Value_rating_label Value_3_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-3",
																									htmlFor: "Value_3",
																									title: "3 stars",
																									id: "Value_3_label",
																									children: /* @__PURE__ */ jsx("span", { children: "3 stars" })
																								}),
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[2]",
																									id: "Value_4",
																									defaultValue: 9,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Value_rating_label Value_4_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-4",
																									htmlFor: "Value_4",
																									title: "4 stars",
																									id: "Value_4_label",
																									children: /* @__PURE__ */ jsx("span", { children: "4 stars" })
																								}),
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[2]",
																									id: "Value_5",
																									defaultValue: 10,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Value_rating_label Value_5_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-5",
																									htmlFor: "Value_5",
																									title: "5 stars",
																									id: "Value_5_label",
																									children: /* @__PURE__ */ jsx("span", { children: "5 stars" })
																								})
																							]
																						})]
																					}),
																					/* @__PURE__ */ jsxs("div", {
																						className: "field choice review-field-rating",
																						children: [/* @__PURE__ */ jsx("label", {
																							className: "label",
																							id: "Price_rating_label",
																							children: /* @__PURE__ */ jsx("span", { children: "Price" })
																						}), /* @__PURE__ */ jsxs("div", {
																							className: "control review-control-vote",
																							children: [
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[3]",
																									id: "Price_1",
																									defaultValue: 11,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Price_rating_label Price_1_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-1",
																									htmlFor: "Price_1",
																									title: "1 star",
																									id: "Price_1_label",
																									children: /* @__PURE__ */ jsx("span", { children: "1 star" })
																								}),
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[3]",
																									id: "Price_2",
																									defaultValue: 12,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Price_rating_label Price_2_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-2",
																									htmlFor: "Price_2",
																									title: "2 stars",
																									id: "Price_2_label",
																									children: /* @__PURE__ */ jsx("span", { children: "2 stars" })
																								}),
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[3]",
																									id: "Price_3",
																									defaultValue: 13,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Price_rating_label Price_3_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-3",
																									htmlFor: "Price_3",
																									title: "3 stars",
																									id: "Price_3_label",
																									children: /* @__PURE__ */ jsx("span", { children: "3 stars" })
																								}),
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[3]",
																									id: "Price_4",
																									defaultValue: 14,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Price_rating_label Price_4_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-4",
																									htmlFor: "Price_4",
																									title: "4 stars",
																									id: "Price_4_label",
																									children: /* @__PURE__ */ jsx("span", { children: "4 stars" })
																								}),
																								/* @__PURE__ */ jsx("input", {
																									type: "radio",
																									name: "ratings[3]",
																									id: "Price_5",
																									defaultValue: 15,
																									className: "radio",
																									"data-validate": "{'rating-required':true}",
																									"aria-labelledby": "Price_rating_label Price_5_label"
																								}),
																								/* @__PURE__ */ jsx("label", {
																									className: "rating-5",
																									htmlFor: "Price_5",
																									title: "5 stars",
																									id: "Price_5_label",
																									children: /* @__PURE__ */ jsx("span", { children: "5 stars" })
																								})
																							]
																						})]
																					})
																				]
																			}), /* @__PURE__ */ jsx("input", {
																				type: "hidden",
																				name: "validate_rating",
																				className: "validate-rating",
																				defaultValue: ""
																			})]
																		})
																	]
																}),
																/* @__PURE__ */ jsxs("div", {
																	className: "field review-field-nickname required",
																	children: [/* @__PURE__ */ jsx("label", {
																		htmlFor: "nickname_field",
																		className: "label",
																		children: /* @__PURE__ */ jsx("span", { children: "Nickname" })
																	}), /* @__PURE__ */ jsx("div", {
																		className: "control",
																		children: /* @__PURE__ */ jsx("input", {
																			type: "text",
																			name: "nickname",
																			id: "nickname_field",
																			className: "input-text",
																			"data-validate": "{required:true}",
																			"data-bind": "value: nickname()"
																		})
																	})]
																}),
																/* @__PURE__ */ jsxs("div", {
																	className: "field review-field-summary required",
																	children: [/* @__PURE__ */ jsx("label", {
																		htmlFor: "summary_field",
																		className: "label",
																		children: /* @__PURE__ */ jsx("span", { children: "Summary" })
																	}), /* @__PURE__ */ jsx("div", {
																		className: "control",
																		children: /* @__PURE__ */ jsx("input", {
																			type: "text",
																			name: "title",
																			id: "summary_field",
																			className: "input-text",
																			"data-validate": "{required:true}",
																			"data-bind": "value: review().title"
																		})
																	})]
																}),
																/* @__PURE__ */ jsxs("div", {
																	className: "field review-field-text required",
																	children: [/* @__PURE__ */ jsx("label", {
																		htmlFor: "review_field",
																		className: "label",
																		children: /* @__PURE__ */ jsx("span", { children: "Review" })
																	}), /* @__PURE__ */ jsx("div", {
																		className: "control",
																		children: /* @__PURE__ */ jsx("textarea", {
																			name: "detail",
																			id: "review_field",
																			cols: 5,
																			rows: 3,
																			"data-validate": "{required:true}",
																			"data-bind": "value: review().detail",
																			defaultValue: ""
																		})
																	})]
																})
															]
														}),
														/* @__PURE__ */ jsx("div", {
															className: "actions-toolbar review-form-actions",
															children: /* @__PURE__ */ jsx("div", {
																className: "primary actions-primary",
																children: /* @__PURE__ */ jsx("button", {
																	type: "submit",
																	className: "action submit primary",
																	children: /* @__PURE__ */ jsx("span", { children: "Submit Review" })
																})
															})
														})
													]
												})
											})]
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "data item content resp-tab-content",
										id: "customtab",
										"data-role": "content",
										children: ["Write your content here...", " "]
									})
								]
							})]
						})
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "sidebar sidebar-main col-lg-2",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "banner-image",
							children: /* @__PURE__ */ jsx("a", {
								title: "Banner Image",
								href: "/",
								children: /* @__PURE__ */ jsx("img", {
									className: "mark-lazy lazyload w-100 h-100",
									style: { maxHeight: "100%" },
									src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/banner/banner-sidebar.jpg",
									"data-src": "",
									alt: "Banner"
								})
							})
						}),
						/* @__PURE__ */ jsx(BestSeller, {}),
						/* @__PURE__ */ jsx("div", {
							className: "sidebar sidebar-additional",
							children: /* @__PURE__ */ jsxs("div", {
								className: "block block-compare",
								"data-bind": "scope: 'compareProducts'",
								"data-role": "compare-products-sidebar",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "block-title",
										children: [/* @__PURE__ */ jsx("strong", {
											id: "block-compare-heading",
											role: "heading",
											"aria-level": 2,
											children: "Compare Products"
										}), /* @__PURE__ */ jsx("span", {
											className: "counter qty no-display",
											"data-bind": "text: compareProducts().countCaption, css: {'no-display': !compareProducts().count}"
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "block-content no-display",
										"aria-labelledby": "block-compare-heading",
										"data-bind": "css: {'no-display': !compareProducts().count}",
										children: [/* @__PURE__ */ jsx("ol", {
											id: "compare-items",
											className: "product-items product-items-names",
											"data-bind": "foreach: compareProducts().items",
											children: /* @__PURE__ */ jsxs("li", {
												className: "product-item",
												children: [
													/* @__PURE__ */ jsx("input", {
														type: "hidden",
														className: "compare-item-id",
														"data-bind": "value: id"
													}),
													/* @__PURE__ */ jsx("strong", {
														className: "product-item-name",
														children: /* @__PURE__ */ jsx("a", {
															className: "product-item-link",
															href: "/",
															"aria-label": "Home"
														})
													}),
													/* @__PURE__ */ jsx("a", {
														href: "/",
														title: "Remove This Item",
														className: "action delete",
														children: /* @__PURE__ */ jsx("span", { children: "Remove This Item" })
													})
												]
											})
										}), /* @__PURE__ */ jsxs("div", {
											className: "actions-toolbar",
											children: [/* @__PURE__ */ jsx("div", {
												className: "primary",
												children: /* @__PURE__ */ jsx("a", {
													href: "/",
													className: "action compare primary",
													children: /* @__PURE__ */ jsx("span", { children: "Compare" })
												})
											}), /* @__PURE__ */ jsx("div", {
												className: "secondary",
												children: /* @__PURE__ */ jsx("a", {
													id: "compare-clear-all",
													href: "/",
													className: "action clear",
													children: /* @__PURE__ */ jsx("span", { children: "Clear All" })
												})
											})]
										})]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "empty",
										children: "You have no items to compare."
									})
								]
							})
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "page-bottom",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "content",
				children: [/* @__PURE__ */ jsx("div", {
					className: "display-popup",
					style: { display: "none" },
					children: /* @__PURE__ */ jsx("div", {
						id: "newsletter-popup",
						children: /* @__PURE__ */ jsx("form", {
							className: "form subscribe",
							noValidate: "",
							action: "http://magento2.magentech.com/themes/sm_time/pub/default/newsletter/subscriber/new/",
							method: "post",
							"data-mage-init": "{\"validation\": {\"errorClass\": \"mage-error\"}}",
							id: "newsletter-popup-validate-detail",
							children: /* @__PURE__ */ jsxs("div", {
								className: "w-newsletter clearfix",
								children: [/* @__PURE__ */ jsx("div", {
									className: "newsletter-image",
									children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("a", {
										title: "Image Newsletter",
										href: "/",
										children: /* @__PURE__ */ jsx("img", {
											src: "media/wysiwyg/newsletter/image-newsletter-popup.jpg",
											alt: "Newsletter",
											width: 355,
											height: 370
										})
									}) })
								}), /* @__PURE__ */ jsxs("div", {
									className: "newsletter-info",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "news-top-title text-theme-color",
											children: "Daily Promotion"
										}),
										/* @__PURE__ */ jsx("div", {
											className: "news-bottom-title",
											children: "SIGN UP NEWSLETTER"
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "form-newsletter-popup",
											children: [/* @__PURE__ */ jsx("div", {
												className: "input-box",
												children: /* @__PURE__ */ jsx("input", {
													name: "email",
													type: "email",
													className: "input-text"
												})
											}), /* @__PURE__ */ jsx("div", {
												className: "action-newsletter",
												children: /* @__PURE__ */ jsx("button", {
													className: "action subscribe primary",
													title: "Subscribe",
													type: "submit",
													children: /* @__PURE__ */ jsx("span", { children: "Subscribe" })
												})
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "subscribe-bottom",
											children: [/* @__PURE__ */ jsx("div", {
												id: "uniform-dont-show-again",
												className: "checker",
												children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("input", {
													id: "dont-show-again",
													type: "checkbox"
												}) })
											}), /* @__PURE__ */ jsx("label", {
												htmlFor: "dont-show-again",
												children: "Don't show this popup again"
											})]
										})
									]
								})]
							})
						})
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "back2top",
					children: [/* @__PURE__ */ jsx("div", {
						className: "b-icon",
						children: "↑"
					}), /* @__PURE__ */ jsx("div", {
						className: "b-text",
						children: "Back to Top"
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "container",
				children: /* @__PURE__ */ jsx("div", {
					className: "product-slider normal-block remove-border-product margin-b20",
					children: /* @__PURE__ */ jsxs("div", {
						className: "block-style-1 fix-shadow bottom-product-slider nav-style-1 absolute-nav hover-to-show",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "block-title",
								children: /* @__PURE__ */ jsx("strong", {
									id: "block-related-heading",
									role: "heading",
									"aria-level": 2,
									children: "RELATED PRODUCTS"
								})
							}),
							/* @__PURE__ */ jsx("div", {
								className: "block-sub-title",
								children: "LOREM IPSUM IS SIMPLY DUMMY TEXT OF THE PRINTING AND TYPESETTING INDUSTRY"
							}),
							/* @__PURE__ */ jsx("div", {
								className: "block-content ceertgwerwer_slider content",
								"aria-labelledby": "block-related-heading",
								children: /* @__PURE__ */ jsx("div", {
									className: "products-grid products-related",
									children: /* @__PURE__ */ jsx(Slider, {
										...relatedSettings,
										className: "products list items product-items",
										children: relatedProducts.map((relatedProduct) => /* @__PURE__ */ jsx("div", {
											className: "item product product-item",
											children: /* @__PURE__ */ jsxs("div", {
												className: "product-item-info",
												"data-container": "product-grid",
												children: [/* @__PURE__ */ jsxs("div", {
													className: "image-product",
													children: [/* @__PURE__ */ jsx(Link, {
														to: "",
														className: "product photo product-item-photo",
														children: /* @__PURE__ */ jsx("span", {
															className: "product-image-container",
															children: /* @__PURE__ */ jsx("span", {
																className: "",
																children: /* @__PURE__ */ jsx("img", {
																	className: "product-image-photo lazyload w-100 h-100 position-relative",
																	style: { maxHeight: "100%" },
																	src: relatedProduct.image,
																	"data-src": "",
																	loading: "lazy",
																	alt: relatedProduct.name
																})
															})
														})
													}), relatedProduct.isNew && /* @__PURE__ */ jsx("div", {
														className: "product-labels",
														children: /* @__PURE__ */ jsx("div", {
															className: "product-label new-label",
															children: "New"
														})
													})]
												}), /* @__PURE__ */ jsxs("div", {
													className: "product details product-item-details",
													children: [
														/* @__PURE__ */ jsx("strong", {
															className: "product name product-item-name",
															children: /* @__PURE__ */ jsx(Link, {
																to: "",
																className: "product-item-link",
																title: relatedProduct.name,
																children: relatedProduct.name
															})
														}),
														/* @__PURE__ */ jsxs("div", {
															className: "product-reviews-summary short",
															children: [/* @__PURE__ */ jsxs("div", {
																className: "rating-summary",
																children: [/* @__PURE__ */ jsx("span", {
																	className: "label",
																	children: /* @__PURE__ */ jsx("span", { children: "Rating:" })
																}), /* @__PURE__ */ jsx("div", {
																	className: "rating-result",
																	title: `${relatedProduct.rating}%`,
																	children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsxs("span", { children: [relatedProduct.rating, "%"] }) })
																})]
															}), /* @__PURE__ */ jsx("div", {
																className: "reviews-actions",
																children: /* @__PURE__ */ jsxs("a", {
																	className: "action view",
																	href: `${relatedProduct.url}#reviews`,
																	children: ["1 ", /* @__PURE__ */ jsx("span", { children: "Review" })]
																})
															})]
														}),
														/* @__PURE__ */ jsx("div", {
															className: "price-box price-final_price",
															"data-role": "priceBox",
															children: /* @__PURE__ */ jsx("span", {
																className: "price-container price-final_price tax weee",
																children: /* @__PURE__ */ jsx("span", {
																	className: "price-wrapper",
																	children: /* @__PURE__ */ jsxs("span", {
																		className: "price",
																		children: ["$", relatedProduct.price.toFixed(2)]
																	})
																})
															})
														}),
														/* @__PURE__ */ jsxs("div", {
															className: "product-item-actions",
															children: [/* @__PURE__ */ jsx("div", {
																className: "actions-primary",
																children: /* @__PURE__ */ jsx("button", {
																	className: "action tocart primary",
																	type: "button",
																	title: "Add to Cart",
																	children: /* @__PURE__ */ jsx("span", { children: "Add to Cart" })
																})
															}), /* @__PURE__ */ jsxs("div", {
																className: "actions-secondary",
																"data-role": "add-to-links",
																children: [/* @__PURE__ */ jsx("a", {
																	href: "/",
																	className: "action towishlist",
																	title: "Add to Wish List",
																	children: /* @__PURE__ */ jsx("span", { children: "Add to Wish List" })
																}), /* @__PURE__ */ jsx("a", {
																	href: "/",
																	className: "action tocompare",
																	title: "Add to Compare",
																	children: /* @__PURE__ */ jsx("span", { children: "Add to Compare" })
																})]
															})]
														})
													]
												})]
											})
										}, relatedProduct.id))
									})
								})
							})
						]
					})
				})
			})]
		})
	] });
};
var ProductDetail_default = UNSAFE_withComponentProps(ProductDetail);
// src/pages/Wishlist/Wishlist.jsx
var Wishlist_exports = /* @__PURE__ */ __exportAll({ default: () => Wishlist_default });
var Wishlist = () => {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
		className: "title-breadcrumbs",
		children: /* @__PURE__ */ jsx("div", {
			className: "container",
			children: /* @__PURE__ */ jsx("div", {
				className: "page-title-wrapper",
				children: /* @__PURE__ */ jsx("h1", {
					className: "page-title",
					children: /* @__PURE__ */ jsx("span", {
						className: "base",
						children: "Wishlist"
					})
				})
			})
		})
	}), /* @__PURE__ */ jsx("main", {
		id: "maincontent",
		className: "page-main",
		children: /* @__PURE__ */ jsxs("div", {
			className: "columns container",
			children: [/* @__PURE__ */ jsx("div", {
				className: "column main",
				children: productsWishlist.length > 0 ? /* @__PURE__ */ jsx("div", {
					className: "oijdojoewrwer",
					children: /* @__PURE__ */ jsx("ol", {
						className: "products block-style-1 list row items shop-items-wrapper product-items",
						children: productsWishlist.map((product) => /* @__PURE__ */ jsx("li", {
							className: "item product col-lg-3 product-item mb-5",
							children: /* @__PURE__ */ jsx("div", {
								className: "product-item-box",
								children: /* @__PURE__ */ jsxs("div", {
									className: "sdfewfcsdreqwewr",
									"data-container": "product-grid",
									children: [/* @__PURE__ */ jsx("div", {
										className: "image-product",
										children: /* @__PURE__ */ jsx(Link, {
											to: "",
											className: "product photo product-item-photo",
											children: /* @__PURE__ */ jsx("img", {
												className: "product-image-photo position-relative",
												src: product.image,
												loading: "lazy",
												width: 350,
												height: 350,
												alt: "Hublot Spirit Of Big Bang Moonphase Titanium Blue"
											})
										})
									}), /* @__PURE__ */ jsxs("div", {
										className: "product details product-item-details",
										children: [
											/* @__PURE__ */ jsx("strong", {
												className: "product name product-item-name",
												children: /* @__PURE__ */ jsx(Link, {
													className: "product-item-link",
													to: "",
													children: product.name
												})
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "product-reviews-summary short",
												children: [/* @__PURE__ */ jsxs("div", {
													className: "rating-summary",
													children: [/* @__PURE__ */ jsx("span", {
														className: "label",
														children: /* @__PURE__ */ jsx("span", { children: "Rating:" })
													}), /* @__PURE__ */ jsx("div", {
														className: "rating-result",
														id: "rating-result_137",
														title: "60%",
														children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("span", { children: "60%" }) })
													})]
												}), /* @__PURE__ */ jsx("div", {
													className: "reviews-actions",
													children: /* @__PURE__ */ jsxs(Link, {
														className: "action view",
														to: "",
														children: [
															product.reviews,
															" \xA0",
															/* @__PURE__ */ jsx("span", { children: "Review " })
														]
													})
												})]
											}),
											/* @__PURE__ */ jsx("div", {
												className: "price-box price-final_price",
												"data-role": "priceBox",
												"data-product-id": 137,
												"data-price-box": "product-id-137",
												children: /* @__PURE__ */ jsx("span", {
													className: "price-container price-final_price tax weee",
													children: /* @__PURE__ */ jsx("span", {
														id: "product-price-137",
														"data-price-amount": 315,
														"data-price-type": "finalPrice",
														className: "price-wrapper ",
														children: /* @__PURE__ */ jsxs("span", {
															className: "price",
															children: ["$", product.price]
														})
													})
												})
											}),
											/* @__PURE__ */ jsx("div", {
												className: "product actions product-item-actions",
												children: /* @__PURE__ */ jsx("div", {
													className: "actions-primary w-100",
													children: /* @__PURE__ */ jsx("button", {
														onClick: () => removeFromWishlist(product),
														title: "Remove from Cart",
														className: "action tocart btn-danger w-100",
														children: /* @__PURE__ */ jsx("span", { children: "Remove from wishlist" })
													})
												})
											})
										]
									})]
								})
							})
						}))
					})
				}) : /* @__PURE__ */ jsxs("div", {
					className: "cart-empty",
					children: [/* @__PURE__ */ jsx("p", { children: "You have no items in your wishlist." }), /* @__PURE__ */ jsxs("p", { children: [
						"Click ",
						/* @__PURE__ */ jsx(Link, {
							to: "/",
							children: "here"
						}),
						" to continue shopping or add to ",
						/* @__PURE__ */ jsx(Link, {
							to: "/cart",
							children: "cart"
						}),
						" page."
					] })]
				})
			}), productsWishlist.length > 0 && /* @__PURE__ */ jsx("div", {
				className: "dewtygttrr text-right w-100",
				children: /* @__PURE__ */ jsx("button", {
					className: "btn btn-dark",
					children: "Add to Shopping Cart"
				})
			})]
		})
	})] });
};
var Wishlist_default = UNSAFE_withComponentProps(Wishlist);
// src/pages/Cart/Cart.jsx
var Cart_exports = /* @__PURE__ */ __exportAll({ default: () => Cart_default });
var Cart = () => {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
		className: "title-breadcrumbs",
		children: /* @__PURE__ */ jsx("div", {
			className: "container",
			children: /* @__PURE__ */ jsx("div", {
				className: "page-title-wrapper",
				children: /* @__PURE__ */ jsx("h1", {
					className: "page-title",
					children: /* @__PURE__ */ jsx("span", {
						className: "base",
						"data-ui-id": "page-title-wrapper",
						children: "Shopping Cart"
					})
				})
			})
		})
	}), /* @__PURE__ */ jsx("main", {
		id: "maincontent",
		className: "page-main",
		children: /* @__PURE__ */ jsx("div", {
			className: "columns container",
			children: /* @__PURE__ */ jsx("div", {
				className: "column main",
				children: cartList.length ? /* @__PURE__ */ jsxs("div", {
					className: "oijdojoewrwer row",
					children: [/* @__PURE__ */ jsx("ol", {
						className: "products col-lg-9 block-style-1 list row items shop-items-wrapper product-items",
						children: cartList.map((cartListItem) => /* @__PURE__ */ jsx("li", {
							className: "item product col-lg-3 product-item mb-5",
							children: /* @__PURE__ */ jsx("div", {
								className: "product-item-box",
								children: /* @__PURE__ */ jsxs("div", {
									className: "sdfewfcsdreqwewr",
									"data-container": "product-grid",
									children: [/* @__PURE__ */ jsx("div", {
										className: "image-product",
										children: /* @__PURE__ */ jsx(Link, {
											to: `/watches/${cartListItem.id}`,
											className: "product photo product-item-photo",
											children: /* @__PURE__ */ jsx("img", {
												className: "product-image-photo position-relative",
												src: cartListItem.image,
												loading: "lazy",
												width: 350,
												height: 350,
												alt: "Hublot Spirit Of Big Bang Moonphase Titanium Blue"
											})
										})
									}), /* @__PURE__ */ jsxs("div", {
										className: "product details product-item-details",
										children: [
											/* @__PURE__ */ jsx("strong", {
												className: "product name product-item-name",
												children: /* @__PURE__ */ jsx(Link, {
													className: "product-item-link",
													to: `/watches/${cartListItem.id}`,
													children: cartListItem.name
												})
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "product-reviews-summary short",
												children: [/* @__PURE__ */ jsxs("div", {
													className: "rating-summary",
													children: [/* @__PURE__ */ jsx("span", {
														className: "label",
														children: /* @__PURE__ */ jsx("span", { children: "Rating:" })
													}), /* @__PURE__ */ jsx("div", {
														className: "rating-result",
														id: "rating-result_137",
														title: "60%",
														children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("span", { children: "60%" }) })
													})]
												}), /* @__PURE__ */ jsx("div", {
													className: "reviews-actions",
													children: /* @__PURE__ */ jsxs(Link, {
														className: "action view",
														to: `/watches/${cartListItem.id}`,
														children: [
															cartListItem.reviews,
															" \xA0",
															/* @__PURE__ */ jsx("span", { children: "Review " })
														]
													})
												})]
											}),
											/* @__PURE__ */ jsx("div", {
												className: "price-box price-final_price",
												children: /* @__PURE__ */ jsx("span", {
													className: "price-container price-final_price tax weee",
													children: /* @__PURE__ */ jsx("span", {
														className: "price-wrapper",
														children: /* @__PURE__ */ jsxs("span", {
															className: "price",
															children: ["$", cartListItem.price]
														})
													})
												})
											}),
											/* @__PURE__ */ jsx("div", {
												className: "product actions product-item-actions",
												children: /* @__PURE__ */ jsx("div", {
													className: "actions-primary",
													children: /* @__PURE__ */ jsx("button", {
														onClick: () => removeFromCart(cartListItem),
														title: "Remove from Cart",
														className: "action tocart btn-danger",
														children: /* @__PURE__ */ jsx("span", { children: "Remove from Cart" })
													})
												})
											})
										]
									})]
								})
							})
						}))
					}), /* @__PURE__ */ jsx("div", {
						className: "col-lg-3",
						children: /* @__PURE__ */ jsxs("div", {
							className: "oijewjewrrr",
							children: [/* @__PURE__ */ jsx("h2", {
								className: "mb-4",
								children: /* @__PURE__ */ jsx("strong", { children: "In Your Shopping Cart" })
							}), /* @__PURE__ */ jsxs("div", {
								className: "diuhejiojweerr p-3",
								children: [cartList.map((item) => /* @__PURE__ */ jsxs("div", {
									className: "ioejijrwerer py-3 row",
									children: [/* @__PURE__ */ jsx("div", {
										className: "col-lg-9",
										children: /* @__PURE__ */ jsxs("div", {
											className: "d-flex",
											children: [/* @__PURE__ */ jsx("div", {
												className: "dikehrewr mr-3",
												children: /* @__PURE__ */ jsx("img", {
													src: item.image,
													alt: ""
												})
											}), /* @__PURE__ */ jsxs("div", {
												className: "dewhirewrewr",
												children: [/* @__PURE__ */ jsx("h4", {
													className: "mb-2",
													children: item.name
												}), /* @__PURE__ */ jsx("p", {
													className: "mb-0",
													children: "Qty: 1"
												})]
											})]
										})
									}), /* @__PURE__ */ jsx("div", {
										className: "col-lg-3",
										children: /* @__PURE__ */ jsx("div", {
											className: "doewjojrwer text-right",
											children: /* @__PURE__ */ jsx("p", {
												className: "mb-0",
												children: /* @__PURE__ */ jsxs("strong", { children: ["$", item.price] })
											})
										})
									})]
								})), /* @__PURE__ */ jsxs("table", {
									className: "table",
									children: [
										/* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsx("td", { children: "Subtotal" }), /* @__PURE__ */ jsxs("td", {
											className: "text-right",
											children: ["$", total]
										})] }),
										/* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsx("td", { children: "GST" }), /* @__PURE__ */ jsx("td", {
											className: "text-right",
											children: "18%"
										})] }),
										/* @__PURE__ */ jsxs("tr", { children: [/* @__PURE__ */ jsx("td", { children: "Grandtotal" }), /* @__PURE__ */ jsx("td", {
											className: "text-right",
											children: `$${(total * 18 / 100 + total).toFixed(2)}`
										})] })
									]
								})]
							})]
						})
					})]
				}) : /* @__PURE__ */ jsxs("div", {
					className: "cart-empty",
					children: [/* @__PURE__ */ jsx("p", { children: "You have no items in your shopping cart." }), /* @__PURE__ */ jsxs("p", { children: [
						"Click ",
						/* @__PURE__ */ jsx(Link, {
							to: "/",
							children: "here"
						}),
						" to continue shopping."
					] })]
				})
			})
		})
	})] });
};
var Cart_default = UNSAFE_withComponentProps(Cart);
// src/pages/Checkout/Checkout.jsx
var Checkout_exports = /* @__PURE__ */ __exportAll({ default: () => Checkout_default });
var Checkout = () => {
	return /* @__PURE__ */ jsx("div", { children: "Checkout" });
};
var Checkout_default = UNSAFE_withComponentProps(Checkout);
// src/pages/ContactUs/ContactUs.jsx
var ContactUs_exports = /* @__PURE__ */ __exportAll({ default: () => ContactUs_default });
var ContactUs = () => {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("div", {
			className: "title-breadcrumbs",
			children: /* @__PURE__ */ jsx("div", {
				className: "container",
				children: /* @__PURE__ */ jsx("div", {
					className: "page-title-wrapper",
					children: /* @__PURE__ */ jsx("h1", {
						className: "page-title",
						children: /* @__PURE__ */ jsx("span", {
							className: "base",
							"data-ui-id": "page-title-wrapper",
							children: "Contact Us"
						})
					})
				})
			})
		}),
		/* @__PURE__ */ jsxs("main", {
			id: "maincontent",
			className: "page-main",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "page messages",
				children: [/* @__PURE__ */ jsx("div", { "data-placeholder": "messages" }), /* @__PURE__ */ jsxs("div", {
					"data-bind": "scope: 'messages'",
					children: [/* @__PURE__ */ jsx("div", {
						"aria-atomic": "true",
						role: "alert",
						"data-bind": "foreach: { data: cookieMessages, as: 'message' }",
						className: "messages",
						children: /* @__PURE__ */ jsx("div", {
							"data-bind": "attr: {\n      class: 'message-' + message.type + ' ' + message.type + ' message',\n      'data-ui-id': 'message-' + message.type\n  }",
							children: /* @__PURE__ */ jsx("div", { "data-bind": "html: $parent.prepareMessageForHtml(message.text)" })
						})
					}), /* @__PURE__ */ jsx("div", {
						"aria-atomic": "true",
						role: "alert",
						className: "messages",
						"data-bind": "foreach: {\n  data: messages().messages, as: 'message'\n    }",
						children: /* @__PURE__ */ jsx("div", {
							"data-bind": "attr: {\n      class: 'message-' + message.type + ' ' + message.type + ' message',\n      'data-ui-id': 'message-' + message.type\n  }",
							children: /* @__PURE__ */ jsx("div", { "data-bind": "html: $parent.prepareMessageForHtml(message.text)" })
						})
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "columns",
				children: /* @__PURE__ */ jsxs("div", {
					className: "column main",
					children: [
						/* @__PURE__ */ jsx("input", {
							name: "form_key",
							type: "hidden",
							defaultValue: "yDWD4CGlrqta0hiR"
						}),
						/* @__PURE__ */ jsx("div", {
							id: "authenticationPopup",
							"data-bind": "scope:'authenticationPopup', style: {display: 'none'}"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "contact-us-container",
							children: [/* @__PURE__ */ jsx("div", {
								className: "google-map",
								children: /* @__PURE__ */ jsx("div", {
									className: "map",
									children: /* @__PURE__ */ jsx("iframe", {
										src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8352535722393!2d144.95373531573256!3d-37.8173276797518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sEnvato!5e0!3m2!1svi!2s!4v1558405327045!5m2!1svi!2s",
										width: 600,
										height: 450,
										style: { border: 0 },
										allowFullScreen: "",
										title: "Company Location On Map"
									})
								})
							}), /* @__PURE__ */ jsxs("div", {
								className: "row",
								children: [/* @__PURE__ */ jsx("div", {
									className: "col-lg-8",
									children: /* @__PURE__ */ jsxs("div", {
										className: "block-contact-form",
										children: [/* @__PURE__ */ jsx("div", {
											className: "bonus-title second-font",
											children: /* @__PURE__ */ jsx("strong", { children: "Write to Us" })
										}), /* @__PURE__ */ jsx("div", {
											className: "bonus-content",
											children: /* @__PURE__ */ jsxs("form", {
												className: "form contact",
												action: "http://magento2.magentech.com/themes/sm_time/pub/default/contact/index/post/",
												id: "contact-form",
												method: "post",
												"data-hasrequired": "* Required Fields",
												"data-mage-init": "{\"validation\":{}}",
												children: [/* @__PURE__ */ jsxs("fieldset", {
													className: "fieldset",
													children: [
														/* @__PURE__ */ jsxs("div", {
															className: "field name required",
															children: [/* @__PURE__ */ jsx("label", {
																className: "label second-font",
																htmlFor: "name",
																children: /* @__PURE__ */ jsx("span", { children: "Name" })
															}), /* @__PURE__ */ jsx("div", {
																className: "control",
																children: /* @__PURE__ */ jsx("input", {
																	name: "name",
																	id: "name",
																	title: "Name",
																	defaultValue: "",
																	className: "input-text",
																	type: "text",
																	"data-validate": "{required:true}"
																})
															})]
														}),
														/* @__PURE__ */ jsxs("div", {
															className: "field email required",
															children: [/* @__PURE__ */ jsx("label", {
																className: "label second-font",
																htmlFor: "email",
																children: /* @__PURE__ */ jsx("span", { children: "Email" })
															}), /* @__PURE__ */ jsx("div", {
																className: "control",
																children: /* @__PURE__ */ jsx("input", {
																	name: "email",
																	id: "email",
																	title: "Email",
																	defaultValue: "",
																	className: "input-text",
																	type: "email",
																	"data-validate": "{required:true, 'validate-email':true}"
																})
															})]
														}),
														/* @__PURE__ */ jsxs("div", {
															className: "field telephone",
															children: [/* @__PURE__ */ jsx("label", {
																className: "label second-font",
																htmlFor: "telephone",
																children: /* @__PURE__ */ jsx("span", { children: "Phone Number" })
															}), /* @__PURE__ */ jsx("div", {
																className: "control",
																children: /* @__PURE__ */ jsx("input", {
																	name: "telephone",
																	id: "telephone",
																	title: "Phone Number",
																	defaultValue: "",
																	className: "input-text",
																	type: "text"
																})
															})]
														}),
														/* @__PURE__ */ jsxs("div", {
															className: "field comment required",
															children: [/* @__PURE__ */ jsx("label", {
																className: "label second-font",
																htmlFor: "comment",
																children: /* @__PURE__ */ jsx("span", { children: "What’s on your mind?" })
															}), /* @__PURE__ */ jsx("div", {
																className: "control",
																children: /* @__PURE__ */ jsx("textarea", {
																	name: "comment",
																	id: "comment",
																	title: "What’s on your mind?",
																	className: "input-text",
																	cols: 5,
																	rows: 3,
																	"data-validate": "{required:true}",
																	defaultValue: ""
																})
															})]
														})
													]
												}), /* @__PURE__ */ jsx("div", {
													className: "actions-toolbar",
													children: /* @__PURE__ */ jsxs("div", {
														className: "primary",
														children: [/* @__PURE__ */ jsx("input", {
															type: "hidden",
															name: "hideit",
															id: "hideit",
															defaultValue: ""
														}), /* @__PURE__ */ jsx("button", {
															type: "submit",
															title: "Send Messenger",
															className: "action submit primary second-font",
															children: /* @__PURE__ */ jsx("span", { children: "Send Messenger" })
														})]
													})
												})]
											})
										})]
									})
								}), /* @__PURE__ */ jsx("div", {
									className: "col-lg-4",
									children: /* @__PURE__ */ jsxs("div", {
										className: "contact-us-info",
										children: [/* @__PURE__ */ jsx("div", {
											className: "bonus-title second-font",
											children: /* @__PURE__ */ jsx("strong", { children: "Contact Us" })
										}), /* @__PURE__ */ jsxs("div", {
											className: "bonus-content",
											children: [/* @__PURE__ */ jsxs("ul", {
												className: "info-contact second-font",
												children: [
													/* @__PURE__ */ jsxs("li", {
														className: "address",
														children: [
															"5611 Wellington Road, Suite 115, Gainesville,",
															/* @__PURE__ */ jsx("br", {}),
															"VA 20155"
														]
													}),
													/* @__PURE__ */ jsx("li", {
														className: "phone",
														children: "888 9344 6000 - 888 1234 6789"
													}),
													/* @__PURE__ */ jsx("li", {
														className: "email",
														children: "time-store@magentech.com"
													}),
													/* @__PURE__ */ jsx("li", {
														className: "time",
														children: "7 Days a week from 10-00 am to 6-00 pm"
													})
												]
											}), /* @__PURE__ */ jsxs("ul", {
												className: "contact-social",
												children: [
													/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
														className: "icon-facebook",
														title: "Facebook",
														href: "https://github.com/avikmajumder17",
														children: /* @__PURE__ */ jsx("span", {
															className: "hidden",
															children: "Facebook"
														})
													}) }),
													/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
														className: "icon-twitter",
														title: "Twitter",
														href: "https://github.com/avikmajumder17",
														children: /* @__PURE__ */ jsx("span", {
															className: "hidden",
															children: "Twitter"
														})
													}) }),
													/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
														className: "icon-instagram2",
														title: "Instagram",
														href: "https://github.com/avikmajumder17",
														children: /* @__PURE__ */ jsx("span", {
															className: "hidden",
															children: "Instagram"
														})
													}) }),
													/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
														className: "icon-youtube1",
														title: "Youtube",
														href: "https://github.com/avikmajumder17",
														children: /* @__PURE__ */ jsx("span", {
															className: "hidden",
															children: "Youtube"
														})
													}) }),
													/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
														className: "icon-linkedin",
														title: "Linkedin",
														href: "https://github.com/avikmajumder17",
														children: /* @__PURE__ */ jsx("span", {
															className: "hidden",
															children: "Linkedin"
														})
													}) })
												]
											})]
										})]
									})
								})]
							})]
						})
					]
				})
			})]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "page-bottom",
			children: /* @__PURE__ */ jsxs("div", {
				className: "content",
				children: [/* @__PURE__ */ jsx("div", {
					className: "display-popup",
					style: { display: "none" },
					children: /* @__PURE__ */ jsx("div", {
						id: "newsletter-popup",
						children: /* @__PURE__ */ jsx("form", {
							className: "form subscribe",
							noValidate: "",
							action: "http://magento2.magentech.com/themes/sm_time/pub/default/newsletter/subscriber/new/",
							method: "post",
							"data-mage-init": "{\"validation\": {\"errorClass\": \"mage-error\"}}",
							id: "newsletter-popup-validate-detail",
							children: /* @__PURE__ */ jsxs("div", {
								className: "w-newsletter clearfix",
								children: [/* @__PURE__ */ jsx("div", {
									className: "newsletter-image",
									children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("a", {
										title: "Image Newsletter",
										href: "/",
										children: /* @__PURE__ */ jsx("img", {
											src: "media/wysiwyg/newsletter/image-newsletter-popup.jpg",
											alt: "Newsletter",
											width: 355,
											height: 370
										})
									}) })
								}), /* @__PURE__ */ jsxs("div", {
									className: "newsletter-info",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "news-top-title text-theme-color",
											children: "Daily Promotion"
										}),
										/* @__PURE__ */ jsx("div", {
											className: "news-bottom-title",
											children: "SIGN UP NEWSLETTER"
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "form-newsletter-popup",
											children: [/* @__PURE__ */ jsx("div", {
												className: "input-box",
												children: /* @__PURE__ */ jsx("input", {
													name: "email",
													type: "email",
													className: "input-text"
												})
											}), /* @__PURE__ */ jsx("div", {
												className: "action-newsletter",
												children: /* @__PURE__ */ jsx("button", {
													className: "action subscribe primary",
													title: "Subscribe",
													type: "submit",
													children: /* @__PURE__ */ jsx("span", { children: "Subscribe" })
												})
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "subscribe-bottom",
											children: [/* @__PURE__ */ jsx("div", {
												id: "uniform-dont-show-again",
												className: "checker",
												children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("input", {
													id: "dont-show-again",
													type: "checkbox"
												}) })
											}), /* @__PURE__ */ jsx("label", {
												htmlFor: "dont-show-again",
												children: "Don't show this popup again"
											})]
										})
									]
								})]
							})
						})
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "back2top",
					children: [/* @__PURE__ */ jsx("div", {
						className: "b-icon",
						children: "↑"
					}), /* @__PURE__ */ jsx("div", {
						className: "b-text",
						children: "Back to Top"
					})]
				})]
			})
		})
	] });
};
var ContactUs_default = UNSAFE_withComponentProps(ContactUs);
// src/pages/AboutUs/AboutUs.jsx
var AboutUs_exports = /* @__PURE__ */ __exportAll({ default: () => AboutUs_default });
var AboutUs = () => {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
		className: "title-breadcrumbs",
		children: /* @__PURE__ */ jsx("div", {
			className: "container",
			children: /* @__PURE__ */ jsx("div", {
				className: "breadcrumbs",
				children: /* @__PURE__ */ jsx("div", {
					className: "container",
					children: /* @__PURE__ */ jsxs("ul", {
						className: "items",
						children: [/* @__PURE__ */ jsx("li", {
							className: "item home",
							children: /* @__PURE__ */ jsx(Link, {
								to: "/",
								title: "Go to Home Page",
								children: "Home"
							})
						}), /* @__PURE__ */ jsx("li", {
							className: "item category95",
							children: /* @__PURE__ */ jsx("strong", { children: "About Us" })
						})]
					})
				})
			})
		})
	}), /* @__PURE__ */ jsxs("main", {
		id: "maincontent",
		className: "page-main",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "page messages",
			children: [/* @__PURE__ */ jsx("div", { "data-placeholder": "messages" }), /* @__PURE__ */ jsxs("div", {
				"data-bind": "scope: 'messages'",
				children: [/* @__PURE__ */ jsx("div", {
					"aria-atomic": "true",
					role: "alert",
					"data-bind": "foreach: { data: cookieMessages, as: 'message' }",
					className: "messages",
					children: /* @__PURE__ */ jsx("div", {
						"data-bind": "attr: {\n      class: 'message-' + message.type + ' ' + message.type + ' message',\n      'data-ui-id': 'message-' + message.type\n  }",
						children: /* @__PURE__ */ jsx("div", { "data-bind": "html: $parent.prepareMessageForHtml(message.text)" })
					})
				}), /* @__PURE__ */ jsx("div", {
					"aria-atomic": "true",
					role: "alert",
					className: "messages",
					"data-bind": "foreach: {\n  data: messages().messages, as: 'message'\n    }",
					children: /* @__PURE__ */ jsx("div", {
						"data-bind": "attr: {\n      class: 'message-' + message.type + ' ' + message.type + ' message',\n      'data-ui-id': 'message-' + message.type\n  }",
						children: /* @__PURE__ */ jsx("div", { "data-bind": "html: $parent.prepareMessageForHtml(message.text)" })
					})
				})]
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "category-view",
			children: /* @__PURE__ */ jsx("div", {
				className: "category-cms",
				children: /* @__PURE__ */ jsxs("div", {
					className: "about-container",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "about-image",
							children: /* @__PURE__ */ jsx("img", {
								src: "./images/media/wysiwyg/about-us/about-image.jpg",
								alt: "About"
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "row",
							children: [/* @__PURE__ */ jsx("div", {
								className: "col-lg-8",
								children: /* @__PURE__ */ jsxs("div", {
									className: "block-welcome",
									children: [/* @__PURE__ */ jsx("div", {
										className: "bonus-title second-font",
										children: /* @__PURE__ */ jsx("strong", { children: "Welcome to SM Time" })
									}), /* @__PURE__ */ jsxs("div", {
										className: "bonus-content",
										children: [
											/* @__PURE__ */ jsx("p", { children: "Nulla auctor mauris ut dui luctus semper. In hac habitasse platea dictumst. Duis pellentesque ligula a risus suscipit dignissim. Nunc non nisl lacus. Integer pharetra lacinia dapibus. Donec eu dolor dui, vel posuere mauris. Nulla auctor mauris ut dui luctus semper. metus eget con sequat ornare, augue dolor blandit purus, vitae lacinia nisi tellus in erat. Nulla ac justo eget massa aliquet sodales." }),
											/* @__PURE__ */ jsx("p", { children: "Pellentesque semper congue sodales. In consequat, metus eget con sequat ornare, augue dolor blandit purus, vitae lacinia nisi tellus in erat. Nulla ac justo eget massa aliquet sodales. Maecenas mattis male suada sem, in fringilla massa dapibus quis. Suspendisse aliquam leo id neque auctor molestie. Etiam at nulla tellus." }),
											/* @__PURE__ */ jsx("p", { children: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt." })
										]
									})]
								})
							}), /* @__PURE__ */ jsx("div", {
								className: "col-lg-4",
								children: /* @__PURE__ */ jsxs("div", {
									className: "block-whychoose",
									children: [/* @__PURE__ */ jsx("div", {
										className: "bonus-title second-font",
										children: /* @__PURE__ */ jsx("strong", { children: "Why Choose Us" })
									}), /* @__PURE__ */ jsx("div", {
										className: "bonus-content",
										children: /* @__PURE__ */ jsxs("div", {
											id: "accordionExample",
											className: "accordion",
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "card",
													children: [/* @__PURE__ */ jsx("div", {
														id: "headingOne",
														className: "card-header",
														children: /* @__PURE__ */ jsxs("a", {
															className: "title-collapse collapsed",
															"data-toggle": "collapse",
															"data-target": "#collapseOne",
															"aria-expanded": "false",
															"aria-controls": "collapseOne",
															href: "/",
															children: [
																" ",
																"Shipping & Returns",
																" "
															]
														})
													}), /* @__PURE__ */ jsx("div", {
														id: "collapseOne",
														className: "collapse",
														"aria-labelledby": "headingOne",
														"data-parent": "#accordionExample",
														children: /* @__PURE__ */ jsx("div", {
															className: "card-body",
															children: "Nulla auctor mauris ut dui luctus semper. In hac habitasse platea dictumst. Duis pellentesque ligula a risus suscipit dignissim. Nunc non nisl lacus. Integer pharetra lacinia dapibus."
														})
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "card",
													children: [/* @__PURE__ */ jsx("div", {
														id: "headingTwo",
														className: "card-header",
														children: /* @__PURE__ */ jsxs("a", {
															className: "title-collapse collapsed",
															"data-toggle": "collapse",
															"data-target": "#collapseTwo",
															"aria-expanded": "false",
															"aria-controls": "collapseTwo",
															href: "/",
															children: [
																" ",
																"Secure Shopping",
																" "
															]
														})
													}), /* @__PURE__ */ jsx("div", {
														id: "collapseTwo",
														className: "collapse",
														"aria-labelledby": "headingTwo",
														"data-parent": "#accordionExample",
														children: /* @__PURE__ */ jsx("div", {
															className: "card-body",
															children: "Nulla auctor mauris ut dui luctus semper. In hac habitasse platea dictumst. Duis pellentesque ligula a risus suscipit dignissim. Nunc non nisl lacus. Integer pharetra lacinia dapibus."
														})
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "card",
													children: [/* @__PURE__ */ jsx("div", {
														id: "headingThree",
														className: "card-header",
														children: /* @__PURE__ */ jsxs("a", {
															className: "title-collapse collapsed",
															"data-toggle": "collapse",
															"data-target": "#collapseThree",
															"aria-expanded": "false",
															"aria-controls": "collapseThree",
															href: "/",
															children: [
																" ",
																"International Shipping",
																" "
															]
														})
													}), /* @__PURE__ */ jsx("div", {
														id: "collapseThree",
														className: "collapse",
														"aria-labelledby": "headingThree",
														"data-parent": "#accordionExample",
														children: /* @__PURE__ */ jsx("div", {
															className: "card-body",
															children: "Nulla auctor mauris ut dui luctus semper. In hac habitasse platea dictumst. Duis pellentesque ligula a risus suscipit dignissim. Nunc non nisl lacus. Integer pharetra lacinia dapibus."
														})
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "card",
													children: [/* @__PURE__ */ jsx("div", {
														id: "headingFour",
														className: "card-header",
														children: /* @__PURE__ */ jsxs("a", {
															className: "title-collapse collapsed",
															"data-toggle": "collapse",
															"data-target": "#collapseFour",
															"aria-expanded": "false",
															"aria-controls": "collapseFour",
															href: "/",
															children: [
																" ",
																"Affiliates",
																" "
															]
														})
													}), /* @__PURE__ */ jsx("div", {
														id: "collapseFour",
														className: "collapse",
														"aria-labelledby": "headingFour",
														"data-parent": "#accordionExample",
														children: /* @__PURE__ */ jsx("div", {
															className: "card-body",
															children: "Nulla auctor mauris ut dui luctus semper. In hac habitasse platea dictumst. Duis pellentesque ligula a risus suscipit dignissim. Nunc non nisl lacus. Integer pharetra lacinia dapibus."
														})
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "card",
													children: [/* @__PURE__ */ jsx("div", {
														id: "headingFive",
														className: "card-header",
														children: /* @__PURE__ */ jsxs("a", {
															className: "title-collapse collapsed",
															"data-toggle": "collapse",
															"data-target": "#collapseFive",
															"aria-expanded": "false",
															"aria-controls": "collapseFive",
															href: "/",
															children: [
																" ",
																"Group Sales",
																" "
															]
														})
													}), /* @__PURE__ */ jsx("div", {
														id: "collapseFive",
														className: "collapse",
														"aria-labelledby": "headingFive",
														"data-parent": "#accordionExample",
														children: /* @__PURE__ */ jsx("div", {
															className: "card-body",
															children: "Nulla auctor mauris ut dui luctus semper. In hac habitasse platea dictumst. Duis pellentesque ligula a risus suscipit dignissim. Nunc non nisl lacus. Integer pharetra lacinia dapibus."
														})
													})]
												})
											]
										})
									})]
								})
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "multi-lines-box margin-b85",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "multi-lines",
									children: "\xA0"
								}),
								/* @__PURE__ */ jsx("div", {
									className: "multi-lines",
									children: "\xA0"
								}),
								/* @__PURE__ */ jsx("div", {
									className: "multi-lines",
									children: "\xA0"
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "our-member block-style-1",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "block-title",
									children: "OUR TEAMS"
								}),
								/* @__PURE__ */ jsx("div", {
									className: "block-sub-title",
									children: "LOREM IPSUM IS SIMPLY DUMMY TEXT OF THE PRINTING AND TYPESETTING INDUSTRY"
								}),
								/* @__PURE__ */ jsx("div", {
									className: "bonus-content",
									children: /* @__PURE__ */ jsx("div", { className: "nav-style-1 hover-to-show absolute-nav our-teams-slider" })
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "multi-lines-box margin-b85",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "multi-lines",
									children: "\xA0"
								}),
								/* @__PURE__ */ jsx("div", {
									className: "multi-lines",
									children: "\xA0"
								}),
								/* @__PURE__ */ jsx("div", {
									className: "multi-lines",
									children: "\xA0"
								})
							]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "our-client-say",
							children: /* @__PURE__ */ jsx("div", { className: "nav-style-1 hover-to-show absolute-nav" })
						})
					]
				})
			})
		})]
	})] });
};
var AboutUs_default = UNSAFE_withComponentProps(AboutUs);
// src/pages/Blog/Blog.jsx
var Blog_exports = /* @__PURE__ */ __exportAll({ default: () => Blog_default });
var Blog = () => {
	const [blogs, setBlogs] = useState([]);
	const [blogsCategories, setBlogsCategories] = useState([]);
	const [blogsTags, setBlogsTags] = useState([]);
	const [currentPage, setCurrentPage] = useState(1);
	const blogsPerPage = 4;
	useEffect(() => {
		const fetchBlogs = async () => {
			const data = await (await fetch("http://localhost:8000/blogPosts")).json();
			setBlogs(data);
		};
		fetchBlogs();
	}, []);
	useEffect(() => {
		const fetchBlogsCategoriesTags = async () => {
			const data = await (await fetch("http://localhost:8000/blogAttributes")).json();
			setBlogsCategories(data.blogCategory);
			setBlogsTags(data.tags);
		};
		fetchBlogsCategoriesTags();
	}, []);
	const indexOfLastBlog = currentPage * blogsPerPage;
	const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
	const currentBlogs = blogs.slice(indexOfFirstBlog, indexOfLastBlog);
	const totalPages = Math.ceil(blogs.length / blogsPerPage);
	let pages = [];
	for (let i = 0; i < totalPages; i++) pages.push(i + 1);
	const handlePrev = () => {
		currentPage > 1 && setCurrentPage(currentPage - 1);
	};
	const handlePageSwitch = (pageNum) => {
		setCurrentPage(pageNum);
	};
	const handleNext = () => {
		currentPage < totalPages && setCurrentPage(currentPage + 1);
	};
	return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
		className: "title-breadcrumbs",
		children: /* @__PURE__ */ jsxs("div", {
			className: "container",
			children: [/* @__PURE__ */ jsx("div", {
				className: "page-title-wrapper",
				children: /* @__PURE__ */ jsx("h1", {
					className: "page-title",
					children: /* @__PURE__ */ jsx("span", {
						className: "base",
						"data-ui-id": "page-title-wrapper",
						children: "Blogs"
					})
				})
			}), /* @__PURE__ */ jsx("div", {
				className: "breadcrumbs",
				children: /* @__PURE__ */ jsx("div", {
					className: "container",
					children: /* @__PURE__ */ jsxs("ul", {
						className: "items",
						children: [/* @__PURE__ */ jsx("li", {
							className: "item home",
							children: /* @__PURE__ */ jsx(Link, {
								to: "/",
								title: "Go to Home Page",
								children: "Home"
							})
						}), /* @__PURE__ */ jsx("li", {
							className: "item blog",
							children: /* @__PURE__ */ jsx("strong", { children: "Blogs" })
						})]
					})
				})
			})]
		})
	}), /* @__PURE__ */ jsx("main", {
		id: "maincontent",
		className: "page-main",
		children: /* @__PURE__ */ jsxs("div", {
			className: "row",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "column col-lg-9 main srefdftrtyurtr",
				children: [/* @__PURE__ */ jsx("div", {
					className: "post-list-wrapper",
					children: /* @__PURE__ */ jsx("ol", {
						className: "post-list",
						children: currentBlogs.map((blog) => /* @__PURE__ */ jsxs("li", {
							className: "post-holder post-holder-10",
							children: [/* @__PURE__ */ jsx("div", {
								className: "post-content post-custom",
								children: /* @__PURE__ */ jsxs("div", {
									className: "post-description clearfix",
									children: [/* @__PURE__ */ jsx("div", {
										className: "post-ftimg-hld",
										children: /* @__PURE__ */ jsx(Link, {
											to: `/blog/${blog.slug}`,
											children: /* @__PURE__ */ jsx("img", {
												src: blog.img,
												alt: blog.title
											})
										})
									}), /* @__PURE__ */ jsxs("div", {
										className: "post-info-blog",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "post-header",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "post-title-holder clearfix",
												children: [/* @__PURE__ */ jsx("h2", {
													className: "post-title",
													children: /* @__PURE__ */ jsx(Link, {
														className: "post-item-link",
														to: `/blog/${blog.slug}`,
														children: blog.title
													})
												}), /* @__PURE__ */ jsxs("div", {
													className: "addthis_toolbox addthis_default_style",
													url: "/",
													title: "The Hair Hack I Never Knew",
													media: "../media/magefan_blog/fashion-1.jpg",
													children: [
														/* @__PURE__ */ jsx("a", {
															className: "addthis_button_facebook",
															href: "/",
															"aria-label": "Share on Facebook"
														}),
														/* @__PURE__ */ jsx("a", {
															className: "addthis_button_twitter",
															href: "/",
															"aria-label": "Share on Twitter"
														}),
														/* @__PURE__ */ jsx("a", {
															className: "addthis_button_email",
															href: "/",
															"aria-label": "Share via Email"
														}),
														/* @__PURE__ */ jsx("a", {
															className: "addthis_button_compact",
															href: "/",
															"aria-label": "More share options"
														})
													]
												})]
											}), /* @__PURE__ */ jsx("div", {
												className: "post-info",
												children: /* @__PURE__ */ jsxs("div", {
													className: "item post-posed-date",
													children: [
														/* @__PURE__ */ jsx("i", { className: "mf-blog-icon mfbi-calendar mr-1" }),
														/* @__PURE__ */ jsx("span", {
															className: "label",
															children: "Posted:"
														}),
														/* @__PURE__ */ jsxs("span", {
															className: "value",
															children: [
																blog.month,
																" ",
																blog.date
															]
														})
													]
												})
											})]
										}), /* @__PURE__ */ jsx("div", {
											className: "post-text-hld clearfix",
											children: /* @__PURE__ */ jsx("p", { children: `${blog?.desc?.substring(0, 200)}...` })
										})]
									})]
								})
							}), /* @__PURE__ */ jsx("div", { className: "post-footer" })]
						}, blog.id))
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "qawcweeqweeee d-flex align-items-center justify-content-center",
					children: [
						/* @__PURE__ */ jsx("button", {
							onClick: handlePrev,
							className: "btn dweqrwrewr btn-main",
							children: "Prev"
						}),
						/* @__PURE__ */ jsx("div", {
							className: "doejwower",
							children: pages.map((page) => /* @__PURE__ */ jsx("button", {
								onClick: () => handlePageSwitch(page),
								className: `btn ${currentPage === page ? "btn-main-active" : "btn-main"} mx-3`,
								children: page
							}))
						}),
						/* @__PURE__ */ jsx("button", {
							onClick: handleNext,
							className: "btn dweqrwrewr btn-main",
							children: "Next"
						})
					]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "sidebar col-lg-3 sidebar-main",
				children: /* @__PURE__ */ jsxs("div", {
					className: "sticky-top",
					children: [/* @__PURE__ */ jsx("div", {
						className: "banner-image",
						children: /* @__PURE__ */ jsx(Link, {
							to: "/watches",
							children: /* @__PURE__ */ jsx("img", {
								className: "mark-lazy lazyload w-100 h-100",
								style: { maxHeight: "100%" },
								src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/banner/banner-sidebar.jpg",
								"data-src": "",
								alt: "Banner"
							})
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "sidebar sidebar-additional",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "widget block block-recent-posts block-list-posts",
								children: [/* @__PURE__ */ jsx("div", {
									className: "block-title",
									children: /* @__PURE__ */ jsx("strong", { children: "Recent Posts" })
								}), /* @__PURE__ */ jsx("div", {
									className: "block-content",
									children: blogs.slice(0, 3).map((rcntBlog) => /* @__PURE__ */ jsxs("div", {
										className: "item clearfix",
										children: [
											/* @__PURE__ */ jsx("div", {
												className: "post-image",
												children: /* @__PURE__ */ jsx(Link, {
													to: `/blog/${rcntBlog.slug}`,
													children: /* @__PURE__ */ jsx("img", {
														"data-width-amp": 300,
														"data-height-amp": 200,
														layout: "responsive",
														src: rcntBlog.img,
														alt: rcntBlog.title
													})
												})
											}),
											/* @__PURE__ */ jsx(Link, {
												to: `/blog/${rcntBlog.slug}`,
												children: rcntBlog.title
											}),
											/* @__PURE__ */ jsx("div", {
												className: "post-item-date",
												children: /* @__PURE__ */ jsxs("span", {
													className: "value",
													children: [
														rcntBlog.month,
														" ",
														rcntBlog.date
													]
												})
											})
										]
									}))
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "widget block block-recent-posts block-list-posts",
								children: [/* @__PURE__ */ jsx("div", {
									className: "block-title",
									children: /* @__PURE__ */ jsx("strong", { children: "Categories" })
								}), /* @__PURE__ */ jsx("div", {
									className: "block-content",
									children: /* @__PURE__ */ jsx("ul", {
										className: "ewsderterewr d-flex flex-wrap mb-0 ps-0",
										children: blogsCategories.map((blogsCategory) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
											to: "",
											children: blogsCategory
										}) }, blogsCategory))
									})
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "widget block block-recent-posts block-list-posts",
								children: [/* @__PURE__ */ jsx("div", {
									className: "block-title",
									children: /* @__PURE__ */ jsx("strong", { children: "Tags" })
								}), /* @__PURE__ */ jsx("div", {
									className: "block-content",
									children: /* @__PURE__ */ jsx("ul", {
										className: "ewsderterewr d-flex flex-wrap mb-0 ps-0",
										children: blogsTags.map((blogsTag) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
											to: "",
											children: blogsTag
										}) }, blogsTag))
									})
								})]
							})
						]
					})]
				})
			})]
		})
	})] }) });
};
var Blog_default = UNSAFE_withComponentProps(Blog);
// src/pages/Blog/BlogDetails.jsx
var BlogDetails_exports = /* @__PURE__ */ __exportAll({ default: () => BlogDetails_default });
var BlogDetails = () => {
	const [blogs, setBlogs] = useState([]);
	const [blogDetails, setBlogDetails] = useState({});
	const { blog_title } = useParams();
	useEffect(() => {
		const fetchBlogs = async () => {
			const data = await (await fetch("http://localhost:8000/blogPosts")).json();
			setBlogs(data);
		};
		fetchBlogs();
	}, []);
	useEffect(() => {
		const fetchBlogs = async () => {
			const data = await (await fetch(`http://localhost:8000/blogPosts?slug=${blog_title}`)).json();
			setBlogDetails(data[0]);
		};
		fetchBlogs();
	}, [blog_title]);
	return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
		className: "title-breadcrumbs ekijwhkirjwer",
		style: { background: `url(${blogDetails.img}) center/cover no-repeat` },
		children: /* @__PURE__ */ jsx("div", {
			className: "container",
			children: /* @__PURE__ */ jsx("div", {
				className: "page-title-wrapper",
				children: /* @__PURE__ */ jsx("h1", {
					className: "page-title",
					children: blogDetails?.title
				})
			})
		})
	}), /* @__PURE__ */ jsx("main", {
		id: "maincontent",
		className: "page-main",
		children: /* @__PURE__ */ jsxs("div", {
			className: "row",
			children: [/* @__PURE__ */ jsx("div", {
				className: "column col-lg-9 main srefdftrtyurtr",
				children: /* @__PURE__ */ jsx("div", {
					className: "post-list-wrapper",
					children: /* @__PURE__ */ jsx("ol", {
						className: "post-list",
						children: /* @__PURE__ */ jsxs("li", {
							className: "post-holder post-holder-10",
							children: [/* @__PURE__ */ jsx("div", {
								className: "post-content post-custom ijehkjhirwer",
								children: /* @__PURE__ */ jsx("div", {
									className: "post-description clearfix",
									children: /* @__PURE__ */ jsxs("div", {
										className: "post-info-blog ml-0",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "post-header",
											children: [/* @__PURE__ */ jsx("div", {
												className: "post-title-holder clearfix",
												children: /* @__PURE__ */ jsxs("div", {
													className: "addthis_toolbox addthis_default_style",
													url: "/",
													title: "The Hair Hack I Never Knew",
													media: "../media/magefan_blog/fashion-1.jpg",
													children: [
														/* @__PURE__ */ jsx("a", {
															className: "addthis_button_facebook",
															href: "/",
															"aria-label": "Share on Facebook"
														}),
														/* @__PURE__ */ jsx("a", {
															className: "addthis_button_twitter",
															href: "/",
															"aria-label": "Share on Twitter"
														}),
														/* @__PURE__ */ jsx("a", {
															className: "addthis_button_email",
															href: "/",
															"aria-label": "Share via Email"
														}),
														/* @__PURE__ */ jsx("a", {
															className: "addthis_button_compact",
															href: "/",
															"aria-label": "More share options"
														})
													]
												})
											}), /* @__PURE__ */ jsx("div", {
												className: "post-info",
												children: /* @__PURE__ */ jsxs("div", {
													className: "item post-posed-date",
													children: [
														/* @__PURE__ */ jsx("i", { className: "mf-blog-icon mfbi-calendar mr-1" }),
														/* @__PURE__ */ jsx("span", {
															className: "label",
															children: "Posted:"
														}),
														/* @__PURE__ */ jsxs("span", {
															className: "value",
															children: [
																blogDetails?.month,
																" ",
																blogDetails?.date
															]
														})
													]
												})
											})]
										}), /* @__PURE__ */ jsx("div", {
											className: "post-text-hld clearfix",
											children: /* @__PURE__ */ jsx("p", { children: blogDetails?.desc })
										})]
									})
								})
							}), /* @__PURE__ */ jsx("div", { className: "post-footer" })]
						})
					})
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: "sidebar col-lg-3 sidebar-main",
				children: [/* @__PURE__ */ jsx("div", {
					className: "banner-image",
					children: /* @__PURE__ */ jsx("a", {
						title: "Banner Image",
						href: "/",
						children: /* @__PURE__ */ jsx("img", {
							className: "mark-lazy lazyload w-100 h-100",
							style: { maxHeight: "100%" },
							src: "http://magento2.magentech.com/themes/sm_time/pub/media/wysiwyg/banner/banner-sidebar.jpg",
							"data-src": "",
							alt: "Banner"
						})
					})
				}), /* @__PURE__ */ jsx("div", {
					className: "sidebar sidebar-additional",
					children: /* @__PURE__ */ jsxs("div", {
						className: "widget block block-recent-posts block-list-posts",
						children: [/* @__PURE__ */ jsx("div", {
							className: "block-title",
							children: /* @__PURE__ */ jsx("strong", { children: "Recent Posts" })
						}), /* @__PURE__ */ jsx("div", {
							className: "block-content",
							children: blogs.slice(0, 3).map((rcntBlog) => /* @__PURE__ */ jsxs("div", {
								className: "item clearfix",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "post-image",
										children: /* @__PURE__ */ jsx(Link, {
											to: `/blog/${rcntBlog.slug}`,
											children: /* @__PURE__ */ jsx("img", {
												"data-width-amp": 300,
												"data-height-amp": 200,
												layout: "responsive",
												src: rcntBlog.img,
												alt: rcntBlog.title
											})
										})
									}),
									/* @__PURE__ */ jsx(Link, {
										to: `/blog/${rcntBlog.slug}`,
										children: rcntBlog?.title
									}),
									/* @__PURE__ */ jsx("div", {
										className: "post-item-date",
										children: /* @__PURE__ */ jsxs("span", {
											className: "value",
											children: [
												rcntBlog?.month,
												" ",
												rcntBlog?.date
											]
										})
									})
								]
							}, rcntBlog.id))
						})]
					})
				})]
			})]
		})
	})] }) });
};
var BlogDetails_default = UNSAFE_withComponentProps(BlogDetails);
// src/pages/Register/Register.jsx
var Register_exports = /* @__PURE__ */ __exportAll({ default: () => Register_default });
var Register = () => {
	async function handleRegister(e) {
		e.preventDefault();
		const userDetails = {
			firstName: e.target.firstname.value,
			lastName: e.target.lastname.value,
			email: e.target.email.value,
			password: e.target.password.value,
			passwordConfirm: e.target.password_confirmation.value
		};
		try {
			await axios.post("https://watch-ecom-backend.onrender.com/api/v1/users/signup", userDetails);
			toast.success("User registration successful");
			e.target.reset();
		} catch (err) {
			toast.error(err.message || "Error occurred");
		}
	}
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("div", {
			className: "title-breadcrumbs",
			children: /* @__PURE__ */ jsx("div", {
				className: "container",
				children: /* @__PURE__ */ jsx("div", {
					className: "page-title-wrapper",
					children: /* @__PURE__ */ jsx("h1", {
						className: "page-title",
						children: /* @__PURE__ */ jsx("span", {
							className: "base",
							"data-ui-id": "page-title-wrapper",
							children: "Create New Customer Account"
						})
					})
				})
			})
		}),
		/* @__PURE__ */ jsxs("main", {
			id: "maincontent",
			className: "page-main",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "page messages",
				children: [/* @__PURE__ */ jsx("div", { "data-placeholder": "messages" }), /* @__PURE__ */ jsxs("div", {
					"data-bind": "scope: 'messages'",
					children: [/* @__PURE__ */ jsx("div", {
						"aria-atomic": "true",
						role: "alert",
						"data-bind": "foreach: { data: cookieMessages, as: 'message' }",
						className: "messages",
						children: /* @__PURE__ */ jsx("div", {
							"data-bind": "attr: {\n      class: 'message-' + message.type + ' ' + message.type + ' message',\n      'data-ui-id': 'message-' + message.type\n  }",
							children: /* @__PURE__ */ jsx("div", { "data-bind": "html: $parent.prepareMessageForHtml(message.text)" })
						})
					}), /* @__PURE__ */ jsx("div", {
						"aria-atomic": "true",
						role: "alert",
						className: "messages",
						"data-bind": "foreach: {\n  data: messages().messages, as: 'message'\n    }",
						children: /* @__PURE__ */ jsx("div", {
							"data-bind": "attr: {\n      class: 'message-' + message.type + ' ' + message.type + ' message',\n      'data-ui-id': 'message-' + message.type\n  }",
							children: /* @__PURE__ */ jsx("div", { "data-bind": "html: $parent.prepareMessageForHtml(message.text)" })
						})
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "columns",
				children: /* @__PURE__ */ jsxs("div", {
					className: "column main",
					children: [
						/* @__PURE__ */ jsx("input", {
							name: "form_key",
							type: "hidden",
							defaultValue: "yDWD4CGlrqta0hiR"
						}),
						/* @__PURE__ */ jsx("div", {
							id: "authenticationPopup",
							"data-bind": "scope:'authenticationPopup', style: {display: 'none'}"
						}),
						/* @__PURE__ */ jsxs("form", {
							onSubmit: handleRegister,
							className: "form create account form-create-account",
							children: [
								/* @__PURE__ */ jsxs("fieldset", {
									className: "fieldset create info",
									children: [
										/* @__PURE__ */ jsx("legend", {
											className: "legend",
											children: /* @__PURE__ */ jsx("span", { children: "Personal Information" })
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "field field-name-firstname required",
											children: [/* @__PURE__ */ jsx("label", {
												className: "label",
												htmlFor: "firstname",
												children: /* @__PURE__ */ jsx("span", { children: "First Name" })
											}), /* @__PURE__ */ jsx("div", {
												className: "control",
												children: /* @__PURE__ */ jsx("input", {
													type: "text",
													id: "firstname",
													name: "firstname",
													title: "First Name",
													className: "input-text required-entry",
													required: true
												})
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "field field-name-lastname required",
											children: [/* @__PURE__ */ jsx("label", {
												className: "label",
												htmlFor: "lastname",
												children: /* @__PURE__ */ jsx("span", { children: "Last Name" })
											}), /* @__PURE__ */ jsx("div", {
												className: "control",
												children: /* @__PURE__ */ jsx("input", {
													type: "text",
													id: "lastname",
													name: "lastname",
													title: "Last Name",
													className: "input-text required-entry",
													required: true
												})
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "field choice newsletter",
											children: [/* @__PURE__ */ jsx("input", {
												type: "checkbox",
												name: "is_subscribed",
												title: "Sign Up for Newsletter",
												defaultValue: 1,
												id: "is_subscribed",
												className: "checkbox"
											}), /* @__PURE__ */ jsx("label", {
												htmlFor: "is_subscribed",
												className: "label",
												children: /* @__PURE__ */ jsx("span", { children: "Sign Up for Newsletter" })
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "field choice",
											children: [
												/* @__PURE__ */ jsx("input", {
													type: "checkbox",
													name: "assistance_allowed_checkbox",
													title: "Allow remote shopping assistance",
													defaultValue: 1,
													id: "assistance_allowed_checkbox",
													className: "checkbox"
												}),
												/* @__PURE__ */ jsx("label", {
													htmlFor: "assistance_allowed_checkbox",
													className: "label",
													children: /* @__PURE__ */ jsx("span", { children: "Allow remote shopping assistance" })
												}),
												/* @__PURE__ */ jsx("input", {
													type: "hidden",
													name: "assistance_allowed",
													defaultValue: ""
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "field-tooltip toggle",
													children: [
														/* @__PURE__ */ jsx("span", {
															id: "tooltip-label",
															className: "label",
															children: /* @__PURE__ */ jsx("span", { children: "Tooltip" })
														}),
														/* @__PURE__ */ jsx("span", {
															id: "tooltip",
															className: "field-tooltip-action action-help",
															tabIndex: 0,
															"data-toggle": "dropdown",
															"aria-labelledby": "tooltip-label",
															"aria-haspopup": "true",
															"aria-expanded": "false",
															role: "button"
														}),
														/* @__PURE__ */ jsx("div", {
															className: "field-tooltip-content",
															"data-target": "dropdown",
															"aria-hidden": "true",
															children: "This allows merchants to \"see what you see\" and take actions on your behalf in order to provide better assistance."
														})
													]
												})
											]
										})
									]
								}),
								/* @__PURE__ */ jsxs("fieldset", {
									className: "fieldset create account",
									"data-hasrequired": "* Required Fields",
									children: [
										/* @__PURE__ */ jsx("legend", {
											className: "legend",
											children: /* @__PURE__ */ jsx("span", { children: "Sign-in Information" })
										}),
										/* @__PURE__ */ jsx("br", {}),
										/* @__PURE__ */ jsxs("div", {
											className: "field required",
											children: [/* @__PURE__ */ jsx("label", {
												htmlFor: "email_address",
												className: "label",
												children: /* @__PURE__ */ jsx("span", { children: "Email" })
											}), /* @__PURE__ */ jsx("div", {
												className: "control",
												children: /* @__PURE__ */ jsx("input", {
													type: "email",
													name: "email",
													autoComplete: "off",
													id: "email_address",
													defaultValue: "",
													title: "Email",
													className: "input-text",
													required: true
												})
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "field password required",
											children: [/* @__PURE__ */ jsx("label", {
												htmlFor: "password",
												className: "label",
												children: /* @__PURE__ */ jsx("span", { children: "Password" })
											}), /* @__PURE__ */ jsxs("div", {
												className: "control",
												children: [/* @__PURE__ */ jsx("input", {
													type: "password",
													name: "password",
													id: "password",
													title: "Password",
													className: "input-text",
													"data-password-min-length": 8,
													"data-password-min-character-sets": 3,
													autoComplete: "off",
													required: true
												}), /* @__PURE__ */ jsx("div", {
													id: "password-strength-meter-container",
													"data-role": "password-strength-meter",
													"aria-live": "polite",
													children: /* @__PURE__ */ jsxs("div", {
														id: "password-strength-meter",
														className: "password-strength-meter",
														children: ["Password Strength:", /* @__PURE__ */ jsxs("span", {
															id: "password-strength-meter-label",
															"data-role": "password-strength-meter-label",
															children: ["No Password", " "]
														})]
													})
												})]
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "field confirmation required",
											children: [/* @__PURE__ */ jsx("label", {
												htmlFor: "password-confirmation",
												className: "label",
												children: /* @__PURE__ */ jsx("span", { children: "Confirm Password" })
											}), /* @__PURE__ */ jsx("div", {
												className: "control",
												children: /* @__PURE__ */ jsx("input", {
													type: "password",
													name: "password_confirmation",
													title: "Confirm Password",
													id: "password-confirmation",
													className: "input-text",
													autoComplete: "off"
												})
											})]
										}),
										/* @__PURE__ */ jsx("div", {
											className: "field choice",
											"data-bind": "scope: 'showPassword'"
										})
									]
								}),
								/* @__PURE__ */ jsx("fieldset", { className: "fieldset additional_info" }),
								/* @__PURE__ */ jsxs("div", {
									className: "actions-toolbar",
									children: [/* @__PURE__ */ jsx("div", {
										className: "primary",
										children: /* @__PURE__ */ jsx("button", {
											type: "submit",
											className: "action submit primary",
											title: "Register",
											id: "send2",
											children: /* @__PURE__ */ jsx("span", { children: "Register" })
										})
									}), /* @__PURE__ */ jsx("div", {
										className: "secondary",
										children: /* @__PURE__ */ jsx("a", {
											className: "action back",
											href: "../login/referer/aHR0cDovL21hZ2VudG8yLm1hZ2VudGVjaC5jb20vdGhlbWV/index.html",
											children: /* @__PURE__ */ jsx("span", { children: "Back" })
										})
									})]
								})
							]
						})
					]
				})
			})]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "page-bottom",
			children: /* @__PURE__ */ jsxs("div", {
				className: "content",
				children: [/* @__PURE__ */ jsx("div", {
					className: "display-popup",
					style: { display: "none" },
					children: /* @__PURE__ */ jsx("div", {
						id: "newsletter-popup",
						children: /* @__PURE__ */ jsx("form", {
							className: "form subscribe",
							noValidate: "",
							action: "http://magento2.magentech.com/themes/sm_time/pub/default/newsletter/subscriber/new/",
							method: "post",
							"data-mage-init": "{\"validation\": {\"errorClass\": \"mage-error\"}}",
							id: "newsletter-popup-validate-detail",
							children: /* @__PURE__ */ jsxs("div", {
								className: "w-newsletter clearfix",
								children: [/* @__PURE__ */ jsx("div", {
									className: "newsletter-image",
									children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("a", {
										title: "Image Newsletter",
										href: "/",
										children: /* @__PURE__ */ jsx("img", {
											src: "../../../../media/wysiwyg/newsletter/image-newsletter-popup.jpg",
											alt: "Newsletter",
											width: 355,
											height: 370
										})
									}) })
								}), /* @__PURE__ */ jsxs("div", {
									className: "newsletter-info",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "news-top-title text-theme-color",
											children: "Daily Promotion"
										}),
										/* @__PURE__ */ jsx("div", {
											className: "news-bottom-title",
											children: "SIGN UP NEWSLETTER"
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "form-newsletter-popup",
											children: [/* @__PURE__ */ jsx("div", {
												className: "input-box",
												children: /* @__PURE__ */ jsx("input", {
													name: "email",
													type: "email",
													className: "input-text"
												})
											}), /* @__PURE__ */ jsx("div", {
												className: "action-newsletter",
												children: /* @__PURE__ */ jsx("button", {
													className: "action subscribe primary",
													title: "Subscribe",
													type: "submit",
													children: /* @__PURE__ */ jsx("span", { children: "Subscribe" })
												})
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "subscribe-bottom",
											children: [/* @__PURE__ */ jsx("div", {
												id: "uniform-dont-show-again",
												className: "checker",
												children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("input", {
													id: "dont-show-again",
													type: "checkbox"
												}) })
											}), /* @__PURE__ */ jsx("label", {
												htmlFor: "dont-show-again",
												children: "Don't show this popup again"
											})]
										})
									]
								})]
							})
						})
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "back2top",
					children: [/* @__PURE__ */ jsx("div", {
						className: "b-icon",
						children: "↑"
					}), /* @__PURE__ */ jsx("div", {
						className: "b-text",
						children: "Back to Top"
					})]
				})]
			})
		})
	] });
};
var Register_default = UNSAFE_withComponentProps(Register);
// src/pages/Login/Login.jsx
var Login_exports = /* @__PURE__ */ __exportAll({ default: () => Login_default });
var Login = () => {
	async function handleLogin(e) {
		e.preventDefault();
		const userDetails = {
			email: e.target.email.value,
			password: e.target.password.value
		};
		try {
			await axios.post(`https://watch-ecom-backend.onrender.com/api/v1/users/login`, userDetails);
			toast.success("User login successful");
			e.target.reset();
		} catch (err) {
			toast.error(err.message || "Error occurred");
		}
	}
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("div", {
			className: "title-breadcrumbs",
			children: /* @__PURE__ */ jsx("div", {
				className: "container",
				children: /* @__PURE__ */ jsx("div", {
					className: "page-title-wrapper",
					children: /* @__PURE__ */ jsx("h1", {
						className: "page-title",
						children: /* @__PURE__ */ jsx("span", {
							className: "base",
							"data-ui-id": "page-title-wrapper",
							children: "Customer Login"
						})
					})
				})
			})
		}),
		/* @__PURE__ */ jsx("main", {
			id: "maincontent",
			className: "page-main",
			children: /* @__PURE__ */ jsx("div", {
				className: "columns",
				children: /* @__PURE__ */ jsx("div", {
					className: "column main",
					children: /* @__PURE__ */ jsxs("div", {
						className: "login-container",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "block block-customer-login",
							children: [/* @__PURE__ */ jsx("div", {
								className: "block-title",
								children: /* @__PURE__ */ jsx("strong", {
									id: "block-customer-login-heading",
									role: "heading",
									"aria-level": 2,
									children: "Registered Customers"
								})
							}), /* @__PURE__ */ jsx("div", {
								className: "block-content",
								"aria-labelledby": "block-customer-login-heading",
								children: /* @__PURE__ */ jsx("form", {
									onSubmit: handleLogin,
									className: "form form-login",
									action: "http://magento2.magentech.com/themes/sm_time/pub/default/customer/account/loginPost/referer/aHR0cDovL21hZ2VudG8yLm1hZ2VudGVjaC5jb20vdGhlbWVzL3NtX3RpbWUvcHViL2RlZmF1bHQvY3VzdG9tZXIvYWNjb3VudC9jcmVhdGUv/",
									id: "login-form",
									"data-mage-init": "{\"validation\":{}}",
									children: /* @__PURE__ */ jsxs("fieldset", {
										className: "fieldset login",
										"data-hasrequired": "* Required Fields",
										children: [
											/* @__PURE__ */ jsx("div", {
												className: "field note",
												children: "If you have an account, sign in with your email address."
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "field email required",
												children: [/* @__PURE__ */ jsx("label", {
													className: "label",
													htmlFor: "email",
													children: /* @__PURE__ */ jsx("span", { children: "Email" })
												}), /* @__PURE__ */ jsx("div", {
													className: "control",
													children: /* @__PURE__ */ jsx("input", {
														name: "email",
														defaultValue: "",
														autoComplete: "off",
														id: "email",
														type: "email",
														className: "input-text",
														title: "Email"
													})
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "field password required",
												children: [/* @__PURE__ */ jsx("label", {
													htmlFor: "pass",
													className: "label",
													children: /* @__PURE__ */ jsx("span", { children: "Password" })
												}), /* @__PURE__ */ jsx("div", {
													className: "control",
													children: /* @__PURE__ */ jsx("input", {
														name: "password",
														type: "password",
														autoComplete: "off",
														className: "input-text",
														id: "pass",
														title: "Password"
													})
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "actions-toolbar",
												children: [/* @__PURE__ */ jsx("div", {
													className: "primary",
													children: /* @__PURE__ */ jsx("button", {
														type: "submit",
														className: "action login primary",
														name: "send",
														id: "send2",
														children: /* @__PURE__ */ jsx("span", { children: "Login" })
													})
												}), /* @__PURE__ */ jsx("div", {
													className: "secondary",
													children: /* @__PURE__ */ jsx("a", {
														className: "action remind",
														href: "../../../forgotpassword/index.html",
														children: /* @__PURE__ */ jsx("span", { children: "Forgot Your Password?" })
													})
												})]
											})
										]
									})
								})
							})]
						}), /* @__PURE__ */ jsxs("div", {
							className: "block block-new-customer",
							children: [/* @__PURE__ */ jsx("div", {
								className: "block-title",
								children: /* @__PURE__ */ jsx("strong", {
									id: "block-new-customer-heading",
									role: "heading",
									"aria-level": 2,
									children: "New Customers"
								})
							}), /* @__PURE__ */ jsxs("div", {
								className: "block-content",
								"aria-labelledby": "block-new-customer-heading",
								children: [/* @__PURE__ */ jsx("p", { children: "Creating an account has many benefits: check out faster, keep more than one address, track orders and more." }), /* @__PURE__ */ jsx("div", {
									className: "actions-toolbar",
									children: /* @__PURE__ */ jsx("div", {
										className: "primary",
										children: /* @__PURE__ */ jsx(Link, {
											to: "/register",
											className: "action create primary",
											children: /* @__PURE__ */ jsx("span", { children: "Register" })
										})
									})
								})]
							})]
						})]
					})
				})
			})
		}),
		/* @__PURE__ */ jsx("div", {
			className: "page-bottom",
			children: /* @__PURE__ */ jsxs("div", {
				className: "content",
				children: [/* @__PURE__ */ jsx("div", {
					className: "display-popup",
					style: { display: "none" },
					children: /* @__PURE__ */ jsx("div", {
						id: "newsletter-popup",
						children: /* @__PURE__ */ jsx("form", {
							className: "form subscribe",
							noValidate: "",
							action: "http://magento2.magentech.com/themes/sm_time/pub/default/newsletter/subscriber/new/",
							method: "post",
							"data-mage-init": "{\"validation\": {\"errorClass\": \"mage-error\"}}",
							id: "newsletter-popup-validate-detail",
							children: /* @__PURE__ */ jsxs("div", {
								className: "w-newsletter clearfix",
								children: [/* @__PURE__ */ jsx("div", {
									className: "newsletter-image",
									children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("a", {
										title: "Image Newsletter",
										href: "/",
										children: /* @__PURE__ */ jsx("img", {
											src: "../../../../../../media/wysiwyg/newsletter/image-newsletter-popup.jpg",
											alt: "Newsletter",
											width: 355,
											height: 370
										})
									}) })
								}), /* @__PURE__ */ jsxs("div", {
									className: "newsletter-info",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "news-top-title text-theme-color",
											children: "Daily Promotion"
										}),
										/* @__PURE__ */ jsx("div", {
											className: "news-bottom-title",
											children: "SIGN UP NEWSLETTER"
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "form-newsletter-popup",
											children: [/* @__PURE__ */ jsx("div", {
												className: "input-box",
												children: /* @__PURE__ */ jsx("input", {
													name: "email",
													type: "email",
													className: "input-text"
												})
											}), /* @__PURE__ */ jsx("div", {
												className: "action-newsletter",
												children: /* @__PURE__ */ jsx("button", {
													className: "action subscribe primary",
													title: "Subscribe",
													type: "submit",
													children: /* @__PURE__ */ jsx("span", { children: "Subscribe" })
												})
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "subscribe-bottom",
											children: [/* @__PURE__ */ jsx("div", {
												id: "uniform-dont-show-again",
												className: "checker",
												children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx("input", {
													id: "dont-show-again",
													type: "checkbox"
												}) })
											}), /* @__PURE__ */ jsx("label", {
												htmlFor: "dont-show-again",
												children: "Don't show this popup again"
											})]
										})
									]
								})]
							})
						})
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "back2top",
					children: [/* @__PURE__ */ jsx("div", {
						className: "b-icon",
						children: "↑"
					}), /* @__PURE__ */ jsx("div", {
						className: "b-text",
						children: "Back to Top"
					})]
				})]
			})
		})
	] });
};
var Login_default = UNSAFE_withComponentProps(Login);
// \0virtual:react-router/server-manifest
var server_manifest_default = {
	"entry": {
		"module": "/assets/entry.client-Drywukxb.js",
		"imports": ["/assets/jsx-runtime-DLuuot4G.js"],
		"css": []
	},
	"routes": {
		"root": {
			"id": "root",
			"parentId": void 0,
			"path": "",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/root-DUBmkNRg.js",
			"imports": ["/assets/jsx-runtime-DLuuot4G.js", "/assets/Footer-CIf7UdUP.js"],
			"css": ["/assets/root-CygyuDTw.css", "/assets/Footer-BG0anKLH.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Home/Home": {
			"id": "pages/Home/Home",
			"parentId": "root",
			"path": void 0,
			"index": true,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Home-CA3EODyY.js",
			"imports": ["/assets/jsx-runtime-DLuuot4G.js"],
			"css": ["/assets/Home-CwszHlDt.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Shop/Shop": {
			"id": "pages/Shop/Shop",
			"parentId": "root",
			"path": "watches",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Shop-DfDamqQi.js",
			"imports": [
				"/assets/jsx-runtime-DLuuot4G.js",
				"/assets/components-Cd548fvn.js",
				"/assets/Footer-CIf7UdUP.js"
			],
			"css": ["/assets/Shop-fCW3jvxL.css", "/assets/Footer-BG0anKLH.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/ProductDetails/ProductDetail": {
			"id": "pages/ProductDetails/ProductDetail",
			"parentId": "root",
			"path": "watches/:id",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/ProductDetail-iwB54FOx.js",
			"imports": [
				"/assets/jsx-runtime-DLuuot4G.js",
				"/assets/components-Cd548fvn.js",
				"/assets/Footer-CIf7UdUP.js"
			],
			"css": ["/assets/ProductDetail-B3X85G_x.css", "/assets/Footer-BG0anKLH.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Wishlist/Wishlist": {
			"id": "pages/Wishlist/Wishlist",
			"parentId": "root",
			"path": "wishlist",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Wishlist-DaVffWCI.js",
			"imports": ["/assets/jsx-runtime-DLuuot4G.js"],
			"css": ["/assets/Wishlist-B-T4sHLE.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Cart/Cart": {
			"id": "pages/Cart/Cart",
			"parentId": "root",
			"path": "cart",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Cart-BKIkuXzI.js",
			"imports": ["/assets/jsx-runtime-DLuuot4G.js"],
			"css": ["/assets/Cart-DliZ8Fcy.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Checkout/Checkout": {
			"id": "pages/Checkout/Checkout",
			"parentId": "root",
			"path": "checkout",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Checkout-DKdbYS-D.js",
			"imports": ["/assets/jsx-runtime-DLuuot4G.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/ContactUs/ContactUs": {
			"id": "pages/ContactUs/ContactUs",
			"parentId": "root",
			"path": "contact-us",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/ContactUs-CyQHpaiP.js",
			"imports": ["/assets/jsx-runtime-DLuuot4G.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/AboutUs/AboutUs": {
			"id": "pages/AboutUs/AboutUs",
			"parentId": "root",
			"path": "about-us",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/AboutUs-Bnw7taY_.js",
			"imports": ["/assets/jsx-runtime-DLuuot4G.js"],
			"css": ["/assets/AboutUs-BqdS2KpF.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Blog/Blog": {
			"id": "pages/Blog/Blog",
			"parentId": "root",
			"path": "Blog",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Blog-DBvU4nV2.js",
			"imports": ["/assets/jsx-runtime-DLuuot4G.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Blog/BlogDetails": {
			"id": "pages/Blog/BlogDetails",
			"parentId": "root",
			"path": "blog/:blog_title",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/BlogDetails-Bn1ztmVs.js",
			"imports": ["/assets/jsx-runtime-DLuuot4G.js"],
			"css": ["/assets/BlogDetails-Daa_P_mU.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"blog_category": {
			"id": "blog_category",
			"parentId": "root",
			"path": "blog/category/:blog_category",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Blog-DBvU4nV2.js",
			"imports": ["/assets/jsx-runtime-DLuuot4G.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Register/Register": {
			"id": "pages/Register/Register",
			"parentId": "root",
			"path": "register",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Register-wxL5rzaF.js",
			"imports": ["/assets/jsx-runtime-DLuuot4G.js", "/assets/axios-Xq9UxczE.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/Login/Login": {
			"id": "pages/Login/Login",
			"parentId": "root",
			"path": "login",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/Login-CVGRMZhI.js",
			"imports": ["/assets/jsx-runtime-DLuuot4G.js", "/assets/axios-Xq9UxczE.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		}
	},
	"url": "/assets/manifest-2cd5ca81.js",
	"version": "2cd5ca81",
	"sri": void 0
};
// \0virtual:react-router/server-build
var assetsBuildDirectory = "build\\client";
var basename = "/";
var future = {
	"unstable_optimizeDeps": false,
	"v8_passThroughRequests": false,
	"v8_trailingSlashAwareDataRequests": false,
	"unstable_previewServerPrerendering": false,
	"v8_middleware": false,
	"v8_splitRouteModules": false,
	"v8_viteEnvironmentApi": false
};
var ssr = true;
var isSpaMode = false;
var prerender = [];
var routeDiscovery = {
	"mode": "lazy",
	"manifestPath": "/__manifest"
};
var publicPath = "/";
var entry = { module: entry_server_node_exports };
var routes = {
	"root": {
		id: "root",
		parentId: void 0,
		path: "",
		index: void 0,
		caseSensitive: void 0,
		module: root_exports
	},
	"pages/Home/Home": {
		id: "pages/Home/Home",
		parentId: "root",
		path: void 0,
		index: true,
		caseSensitive: void 0,
		module: Home_exports
	},
	"pages/Shop/Shop": {
		id: "pages/Shop/Shop",
		parentId: "root",
		path: "watches",
		index: void 0,
		caseSensitive: void 0,
		module: Shop_exports
	},
	"pages/ProductDetails/ProductDetail": {
		id: "pages/ProductDetails/ProductDetail",
		parentId: "root",
		path: "watches/:id",
		index: void 0,
		caseSensitive: void 0,
		module: ProductDetail_exports
	},
	"pages/Wishlist/Wishlist": {
		id: "pages/Wishlist/Wishlist",
		parentId: "root",
		path: "wishlist",
		index: void 0,
		caseSensitive: void 0,
		module: Wishlist_exports
	},
	"pages/Cart/Cart": {
		id: "pages/Cart/Cart",
		parentId: "root",
		path: "cart",
		index: void 0,
		caseSensitive: void 0,
		module: Cart_exports
	},
	"pages/Checkout/Checkout": {
		id: "pages/Checkout/Checkout",
		parentId: "root",
		path: "checkout",
		index: void 0,
		caseSensitive: void 0,
		module: Checkout_exports
	},
	"pages/ContactUs/ContactUs": {
		id: "pages/ContactUs/ContactUs",
		parentId: "root",
		path: "contact-us",
		index: void 0,
		caseSensitive: void 0,
		module: ContactUs_exports
	},
	"pages/AboutUs/AboutUs": {
		id: "pages/AboutUs/AboutUs",
		parentId: "root",
		path: "about-us",
		index: void 0,
		caseSensitive: void 0,
		module: AboutUs_exports
	},
	"pages/Blog/Blog": {
		id: "pages/Blog/Blog",
		parentId: "root",
		path: "Blog",
		index: void 0,
		caseSensitive: void 0,
		module: Blog_exports
	},
	"pages/Blog/BlogDetails": {
		id: "pages/Blog/BlogDetails",
		parentId: "root",
		path: "blog/:blog_title",
		index: void 0,
		caseSensitive: void 0,
		module: BlogDetails_exports
	},
	"blog_category": {
		id: "blog_category",
		parentId: "root",
		path: "blog/category/:blog_category",
		index: void 0,
		caseSensitive: void 0,
		module: Blog_exports
	},
	"pages/Register/Register": {
		id: "pages/Register/Register",
		parentId: "root",
		path: "register",
		index: void 0,
		caseSensitive: void 0,
		module: Register_exports
	},
	"pages/Login/Login": {
		id: "pages/Login/Login",
		parentId: "root",
		path: "login",
		index: void 0,
		caseSensitive: void 0,
		module: Login_exports
	}
};
var allowedActionOrigins = false;
export { allowedActionOrigins, server_manifest_default as assets, assetsBuildDirectory, basename, entry, future, isSpaMode, prerender, publicPath, routeDiscovery, routes, ssr };
