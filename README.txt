ERVIN CUTZ WEBSITE PREVIEW
========================

This upgraded package contains six linked static pages:

1. index.html       Home
2. services.html    Service menu
3. lookbook.html    Filterable photo gallery
4. brothers.html    Dedicated story page for the two brothers
5. studio.html      Studio information, map, contact and grooming section
6. booking.html     WhatsApp appointment request form

HOW TO PREVIEW
--------------
Keep the full folder structure intact. Open index.html in a browser, or upload the entire folder to static hosting. Do not upload only one HTML file because the site uses shared CSS, JavaScript and the logo asset.

WHAT IS INCLUDED
----------------
- Responsive desktop and mobile layouts
- SQ / EN language switch remembered between pages
- Dedicated Two Brothers story page using the custom portrait generated from the photo supplied for this preview
- Our Story link in the main navigation and footer
- Facebook page link in the footer, Studio page and Brothers page
- Topic-matched photo galleries now use real ERVIN CUTZ work (12 photos copied into assets/images/); only the grooming-product shelf photo remains a free Unsplash reference
- Mobile navigation, page transitions and scroll reveals
- Lookbook category filters and image viewer
- Service links that preselect a service on the booking page
- WhatsApp appointment request with the selected service, date, time and customer details
- Google Maps directions, Instagram and Facebook links
- Basic page metadata and local business structured data

BOOKING LIMITATION
------------------
The Starter version sends an appointment request to WhatsApp. It does not read a live calendar, reserve a slot, block double bookings or send automatic confirmations. Ervin must reply to confirm the requested time.

DETAILS TO CONFIRM BEFORE LAUNCH
-------------------------------
- Confirm the exact street number. Public sources differ; the site currently displays Rruga Fehmi Agani without a house number.
- Confirm the full weekly opening hours. The site describes 23:00 as a listed closing time, not as a live open/closed status.
- Service prices and durations are sample values. Confirm the final service menu, prices and durations with Ervin.
- Confirm the exact services and products available in the studio.
- The portrait on brothers.html is the supplied editorial portrait of the brothers. Obtain the brothers' approval before publishing it.
- All haircut, hero, gallery, studio and brothers-band images were replaced with real ERVIN CUTZ photos from the client's Instagram (assets/images/1-10.jpg). The single remaining stock image is the grooming-product shelf photo on studio.html (a free Unsplash reference, explicitly labeled as such in the page copy) - replace it with a real product photo before launch if available.
- Confirm that the WhatsApp number and shared Google Maps pin are correct.
- The Facebook link is the page supplied by the site owner: https://www.facebook.com/p/Ervin-Cutz-61559550350784/
- Add the final domain and update the Open Graph image URL once the domain is known.

REMAINING STOCK IMAGE SOURCE (grooming products only)
------------------------------------------------------
All haircut / hero / studio / gallery images are now local real photos in assets/images/.
One stock reference remains:
Grooming products:
https://unsplash.com/photos/apothecary-salt-tonic-and-pomades-on-a-shelf-WD9UEqUoWt4

EDITING COMMON DETAILS
---------------------
- WhatsApp number: change the phone constant in assets/js/site.js and update the wa.me links in the HTML pages.
- Photos: images in assets/images/ are the real ERVIN CUTZ photos (1.jpg - 10.jpg + ervin-brothers.jpg). Keep alt text accurate when swapping.
- Brothers portrait: replace assets/images/ervin-cutz-two-brothers.webp with a final approved portrait if the brothers prefer another image.
- Prices and timings: update services.html, the homepage service preview and booking labels.
- Address and hours: update Studio page and footer after Ervin confirms them.
- Language copy: update the data-en and data-sq attributes in each HTML file.
- Facebook page URL: currently set to the supplied Facebook page link in each footer and on the Brothers / Studio pages.

The site uses Google Fonts when visitors have an internet connection. System fonts are used as a fallback.
