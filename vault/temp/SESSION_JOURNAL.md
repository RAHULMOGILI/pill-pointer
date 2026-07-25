## 2026-07-25 04:46:37.614Z load
- url: http://localhost:3000/
- title: PillPointer - Find Medicines. Save Time. Take Care.

## 2026-07-25 04:46:38.422Z navigate
- url: http://localhost:3000/
- via: replaceState

## 2026-07-25 04:46:46.772Z load
- url: http://localhost:3000/
- title: PillPointer - Find Medicines. Save Time. Take Care.

## 2026-07-25 04:46:46.901Z navigate
- url: http://localhost:3000/
- via: replaceState

## 2026-07-25 04:46:53.832Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Features"}

## 2026-07-25 04:46:53.834Z navigate
- url: http://localhost:3000/#features
- via: pushState

## 2026-07-25 04:46:55.078Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"For Pharmacies"}

## 2026-07-25 04:46:55.078Z navigate
- url: http://localhost:3000/#pharmacies
- via: pushState

## 2026-07-25 04:46:56.152Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Download"}

## 2026-07-25 04:46:56.153Z navigate
- url: http://localhost:3000/download
- via: pushState

## 2026-07-25 04:46:57.761Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Home"}

## 2026-07-25 04:46:57.761Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-07-25 04:47:26.859Z load
- url: http://localhost:3000/
- title: PillPointer - Find Medicines. Save Time. Take Care.

## 2026-07-25 04:47:27.127Z navigate
- url: http://localhost:3000/
- via: replaceState

## 2026-07-25 04:47:29.546Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Features"}

## 2026-07-25 04:47:29.548Z navigate
- url: http://localhost:3000/#features
- via: pushState

## 2026-07-25 04:47:31.324Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"For Pharmacies"}

## 2026-07-25 04:47:31.325Z navigate
- url: http://localhost:3000/#pharmacies
- via: pushState

## 2026-07-25 04:47:33.005Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Download"}

## 2026-07-25 04:47:33.006Z navigate
- url: http://localhost:3000/download
- via: pushState

## 2026-07-25 04:47:37.764Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\tDownload PillPointer\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t{\n\t\t\t\"@context\": \"https://schema.org\",\n\t\t\t\"@type\": \"Organization\",\n\t\t\t\"name\": \"PillPointer\",\n\t\t\t\"url\": \"https://pillpointer.in\",\n\t\t\t\"logo\": \"https://horizons-cdn.hostinger.com/4dc3848b-afbb-421d-82ee-cb0635979a1a/abb5330dda6ef796d549bf0a40ca685c.jpg\",\n\t\t\t\"description\": \"PillPointer is a digital healthcare platform that connects users with nearby pharmacies to help locate medicine availability quickly and efficiently.\",\n\t\t\t\"contactPoint\": {\n\t\t\t\t\"@type\": \"ContactPoint\",\n\t\t\t\t\"contactType\": \"Customer Support\",\n\t\t\t\t\"email\": \"support@pillpointer.in\"\n\t\t\t},\n\t\t\t\"sameAs\": [\n\t\t\t\t\"https://www.linkedin.com/company/pillpointer/\",\n\t\t\t\t\"https://x.com/PillPointer_in\",\n\t\t\t\t\"https://www.facebook.com/profile.php?id=61590335222206\",\n\t\t\t\t\"https://www.instagram.com/pillpointer.in?igsh=Z2d0bjc5eGgxZjR0\"\n\t\t\t]\n\t\t}\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await fetch(SITE_PAGES_ENDPOINT);\n\t\ti..."}

## 2026-07-25 04:47:40.286Z click
- element: {"tag":"a","role":"menuitem","ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Users App"}

## 2026-07-25 04:47:40.286Z navigate
- url: http://localhost:3000/download
- via: replaceState

## 2026-07-25 04:47:43.018Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Home"}

## 2026-07-25 04:47:43.018Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-07-25 04:47:45.891Z click
- element: {"tag":"img","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-07-25 04:50:45.758Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Features"}

## 2026-07-25 04:50:45.758Z navigate
- url: http://localhost:3000/#features
- via: pushState

## 2026-07-25 04:50:47.033Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Home"}

## 2026-07-25 04:50:47.033Z navigate
- url: http://localhost:3000/
- via: replaceState

## 2026-07-25 04:50:49.485Z load
- url: http://localhost:3000/
- title: PillPointer - Find Medicines. Save Time. Take Care.

## 2026-07-25 04:50:49.611Z navigate
- url: http://localhost:3000/
- via: replaceState

## 2026-07-25 04:51:03.182Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Features"}

## 2026-07-25 04:51:03.183Z navigate
- url: http://localhost:3000/#features
- via: pushState

## 2026-07-25 04:51:04.520Z click
- element: {"tag":"nav","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"HomeFeaturesFor PharmaciesDownload"}

## 2026-07-25 04:51:05.661Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Home"}

## 2026-07-25 04:51:05.661Z navigate
- url: http://localhost:3000/
- via: replaceState

## 2026-07-25 04:51:08.089Z click
- element: {"tag":"img","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-07-25 04:51:09.572Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Features"}

## 2026-07-25 04:51:09.572Z navigate
- url: http://localhost:3000/#features
- via: pushState

## 2026-07-25 04:51:18.823Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"PillPointerHomeFeaturesFor PharmaciesDownloadDownload AppToggle menu"}

## 2026-07-25 04:51:19.224Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Download"}

## 2026-07-25 04:51:19.225Z navigate
- url: http://localhost:3000/download
- via: pushState

## 2026-07-25 04:51:20.907Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"For Pharmacies"}

## 2026-07-25 04:51:20.907Z navigate
- url: http://localhost:3000/#pharmacies
- via: pushState

## 2026-07-25 04:51:24.570Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Features"}

## 2026-07-25 04:51:24.570Z navigate
- url: http://localhost:3000/#features
- via: pushState

## 2026-07-25 04:51:26.818Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Home"}

## 2026-07-25 04:51:26.818Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-07-25 04:51:29.439Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\tPillPointer - Find Medicines. Save Time. Take Care.\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t{\n\t\t\t\"@context\": \"https://schema.org\",\n\t\t\t\"@type\": \"Organization\",\n\t\t\t\"name\": \"PillPointer\",\n\t\t\t\"url\": \"https://pillpointer.in\",\n\t\t\t\"logo\": \"https://horizons-cdn.hostinger.com/4dc3848b-afbb-421d-82ee-cb0635979a1a/abb5330dda6ef796d549bf0a40ca685c.jpg\",\n\t\t\t\"description\": \"PillPointer is a digital healthcare platform that connects users with nearby pharmacies to help locate medicine availability quickly and efficiently.\",\n\t\t\t\"contactPoint\": {\n\t\t\t\t\"@type\": \"ContactPoint\",\n\t\t\t\t\"contactType\": \"Customer Support\",\n\t\t\t\t\"email\": \"support@pillpointer.in\"\n\t\t\t},\n\t\t\t\"sameAs\": [\n\t\t\t\t\"https://www.linkedin.com/company/pillpointer/\",\n\t\t\t\t\"https://x.com/PillPointer_in\",\n\t\t\t\t\"https://www.facebook.com/profile.php?id=61590335222206\",\n\t\t\t\t\"https://www.instagram.com/pillpointer.in?igsh=Z2d0bjc5eGgxZjR0\"\n\t\t\t]\n\t\t}\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await ..."}

## 2026-07-25 04:51:30.769Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\tPillPointer - Find Medicines. Save Time. Take Care.\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t{\n\t\t\t\"@context\": \"https://schema.org\",\n\t\t\t\"@type\": \"Organization\",\n\t\t\t\"name\": \"PillPointer\",\n\t\t\t\"url\": \"https://pillpointer.in\",\n\t\t\t\"logo\": \"https://horizons-cdn.hostinger.com/4dc3848b-afbb-421d-82ee-cb0635979a1a/abb5330dda6ef796d549bf0a40ca685c.jpg\",\n\t\t\t\"description\": \"PillPointer is a digital healthcare platform that connects users with nearby pharmacies to help locate medicine availability quickly and efficiently.\",\n\t\t\t\"contactPoint\": {\n\t\t\t\t\"@type\": \"ContactPoint\",\n\t\t\t\t\"contactType\": \"Customer Support\",\n\t\t\t\t\"email\": \"support@pillpointer.in\"\n\t\t\t},\n\t\t\t\"sameAs\": [\n\t\t\t\t\"https://www.linkedin.com/company/pillpointer/\",\n\t\t\t\t\"https://x.com/PillPointer_in\",\n\t\t\t\t\"https://www.facebook.com/profile.php?id=61590335222206\",\n\t\t\t\t\"https://www.instagram.com/pillpointer.in?igsh=Z2d0bjc5eGgxZjR0\"\n\t\t\t]\n\t\t}\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await ..."}

## 2026-07-25 04:51:49.420Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Download App"}

## 2026-07-25 04:51:56.891Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Privacy Policy"}

## 2026-07-25 04:51:56.891Z navigate
- url: http://localhost:3000/privacy-policy
- via: pushState

## 2026-07-25 04:51:59.133Z navigate
- url: http://localhost:3000/
- via: popstate

## 2026-07-25 05:08:49.906Z load
- url: http://localhost:3000/
- title: PillPointer - Find Medicines. Save Time. Take Care.

## 2026-07-25 05:58:36.190Z load
- url: http://localhost:3000/
- title: PillPointer - Find Medicines. Save Time. Take Care.

