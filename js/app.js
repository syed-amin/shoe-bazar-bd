/* Shoe Bazar BD — vanilla JS storefront */
(function () {
  "use strict";

  /* ---------- Catalogue ----------
     [brand, name, category, price, oldPrice(0=none), rating, reviews, color, accent, badge, img]
     badge: "New" | "Hot" | "Offer" | "" */
  var RAW = [
    ["Nike","Air Zoom Pegasus 41","Running",14999,17999,4.9,2314,"#2563eb","#c8f31d","Hot","https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/183e14c1-992b-48cf-b6d3-ac895c2c0e9d/W+AIR+ZOOM+PEGASUS+41.png"],
    ["Nike","Air Force 1 '07 Triple White","Sneakers",11999,0,4.8,3120,"#f1f5f9","#94a3b8","Hot","https://image.goat.com/transform/v1/attachments/product_template_additional_pictures/images/113/540/382/original/712867_01.jpg.jpeg"],
    ["Nike","Revolution 7 Road Runner","Running",6999,8499,4.5,1180,"#111827","#ff5a1f","Offer","https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/951bed17-cd2d-44e6-adc1-e26ad6136242/NIKE+REVOLUTION+7.png"],
    ["Nike","Mercurial Vapor 15 Academy","Sports",13499,0,4.8,864,"#dc2626","#fbbf24","New","https://www.nike.ae/dw/image/v2/BDVB_PRD/on/demandware.static/-/Sites-akeneo-master-catalog/default/dw611af533/nk/736/d/9/d/4/a/736d9d4a_098b_463a_9a1c_6a2c9bc8fa5c.jpg"],
    ["Nike","Court Vision Low Next Nature","Sneakers",8499,9999,4.6,1432,"#e2e8f0","#2563eb","","https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/2f47fbfb-f34d-46f2-bc9e-974783f6601f/W+NIKE+COURT+VISION+LO+NN.png"],
    ["Nike","Air Max Dn Dynamic Air","Sneakers",17999,20999,4.9,976,"#7c3aed","#22d3ee","New","https://mldrip.com/cdn/shop/files/nike-air-max-dn8-black-black.png?v=1788131533&width=2560"],
    ["Nike","Benassi JDI Slide","Sandals",3499,4299,4.4,640,"#111827","#ffffff","","https://shopwice.com/api/image-proxy?url=https%3A%2F%2Fcdn.shopwice.com%2F2021%2F03%2Fbenassi-jdi-mens-slide-JMOEGm-2-1229x1536.jpg&w=320&q=62&f=auto"],
    ["Nike","Air Max 90 Recraft","Sneakers",13999,0,4.8,1875,"#f8fafc","#dc2626","","https://trialrunsneakers.com/cdn/shop/files/b9593e563f07221c975ecfda6823b97386bdb6039ca6e9921140ba38188d74ff_FNKxKz_vt.jpg?v=1776880990&width=533"],

    ["Adidas","Ultraboost Light 5","Running",18999,22999,4.9,2054,"#0f172a","#c8f31d","Hot","https://static.ticimax.cloud/cdn-cgi/image/width=-,quality=99/77203/uploads/urunresimleri/buyuk/adidasjp9273405ultraboost-5-8e53ae.jpg"],
    ["Adidas","Samba OG Classic","Sneakers",12499,0,4.9,2870,"#f5f0e6","#92400e","Hot","https://www.asphaltgold.com/cdn/shop/files/DtMBWgWefNw0YSX2AjQ7_ID1480-Adidas-Samba-OG-Footwear-White-Off-White-Core-Black-OS-1.jpg"],
    ["Adidas","Grand Court 2.0","Sneakers",7999,9499,4.6,1325,"#ffffff","#16a34a","Offer","https://www.jimkiddsports.com.au/cdn/shop/files/SHOPIFY_0002_GW9250_5_FOOTWEAR_Photography_SideMedialCenterView_transparent_2400x.jpg?v=1711526121"],
    ["Adidas","Predator Accuracy.3 FG","Sports",11999,13999,4.7,742,"#111827","#eab308","","https://www.hypeneedz.com/cdn/shop/files/adidasPredatorAccuracy3LowFGCoreBlackCloudWhiteTeamShockPink_1600x.jpg?v=1744532299"],
    ["Adidas","Runfalcon 3.0","Running",6499,0,4.5,1098,"#334155","#38bdf8","","https://i8.amplience.net/i/jpl/jd_HP7548_a?qlt=92"],
    ["Adidas","Adizero SL2 Tempo","Running",13999,0,4.8,689,"#f97316","#111827","New","https://cdn-img.thepoizon.ru/pro-img/cut-img/20250830/f2619b3a864e4f97894a8f40bfc96655.jpg?x-oss-process=image/resize,s_720/format,webp"],
    ["Adidas","Adilette Comfort Slide","Sandals",3999,4999,4.6,921,"#1d4ed8","#ffffff","","https://assets.adidas.com/images/w_1880,f_auto,q_auto/f77511d9098843e9bce9ad6e00cb75c8_9366/GZ5891_02_standard_hover.jpg"],
    ["Adidas","Gazelle Bold Platform","Sneakers",11499,0,4.7,1187,"#ec4899","#ffffff","New","https://asset.snipes.com/images/f_auto,b_gen_fill,c_auto_pad,g_auto,w_1280,h_1707,q_85/02487431_1/adidas-originals-gazelle-bold-w-sneaker-beige-48090-1"],

    ["Puma","RS-X Reinvention","Sneakers",10999,13499,4.7,1044,"#f8fafc","#f97316","Offer","https://8f08a8-ss.akinoncloudcdn.com/products/2024/10/10/39688220/b8304dca-093a-4d11-ab8f-160050e126d7_size828x828_cropCenter.jpg"],
    ["Puma","Velocity Nitro 3","Running",15999,0,4.8,763,"#065f46","#c8f31d","New","https://impactmagazine.ca/wp-content/uploads/2024/05/2024-Road-Shoes-puma-nitro.jpg"],
    ["Puma","Future 7 Play FG/AG","Sports",8999,10999,4.6,518,"#7c2d12","#fbbf24","","https://contents.mediadecathlon.com/m18310757/k$e181fde528bc1100954cae916dc348a0/sq/future-7-play-fgag-fusballschuhe-erwachsene-puma.jpg?format=auto&amp;f=800x0"],
    ["Puma","Softride Enzo Evo","Running",7499,8999,4.5,887,"#1e3a8a","#f8fafc","","https://images.novelship.com/product/puma_softride_enzo_evo__better_rmx_-_cool_dark_gre_0_58799.jpeg"],
    ["Puma","Suede Classic XXI","Sneakers",9499,0,4.7,1490,"#991b1b","#f5f0e6","","https://assets.benable.com/fe-upload/users/13783/59550cbd96898fe1cc7c"],
    ["Puma","Mayze Stack Platform Boot","Boots",12499,14999,4.6,432,"#78350f","#111827","New","https://media.sivasdescalzo.com/media/catalog/product/3/8/386272-03_sivasdescalzo-Puma-Mayze_Stack_Chelsea-1670429081-1.jpg?width=3840&optimize=high"],
    ["Puma","Leadcat 2.0 Slide","Sandals",2799,3499,4.4,556,"#111827","#c8f31d","","https://cdn.flightclub.com/TEMPLATE/295798/1.jpg?w=1920"],
    ["Puma","Palermo Leather","Sneakers",10499,0,4.8,934,"#0ea5e9","#ffffff","Hot","https://ithk-pro-itmall-item.oss-cn-hongkong.aliyuncs.com/2/product/PHXSN396464WMWHX/PHXSN396464WMWHX-pdp-1.jpg"],

    ["Bata","Power Flex Runner","Running",2999,3799,4.4,2210,"#dc2626","#111827","Offer","https://www.bata.com/dw/image/v2/BCLG_PRD/on/demandware.static/-/Sites-bata-in-master-catalog/default/dw49cf50dc/images/tile/8399544_1.jpeg?sw=960"],
    ["Bata","North Star Street Sneaker","Sneakers",2499,0,4.3,1764,"#f1f5f9","#2563eb","","https://down-my.img.susercontent.com/file/my-11134207-820lc-mfuvvkgqvi89a1@resize_w1200_nl"],
    ["Bata","Comfit Leather Oxford","Formal",3999,4799,4.6,1328,"#451a03","#b45309","Hot","https://www.bata.com/dw/image/v2/BCLG_PRD/on/demandware.static/-/Sites-bata-th-master-catalog/default/dwb40f6a9b/images/large/8216675_4.jpg?sw=920"],
    ["Bata","Weinbrenner Comfort Sandal","Sandals",1799,0,4.4,987,"#92400e","#f59e0b","","https://www.bata.com/dw/image/v2/BCLG_PRD/on/demandware.static/-/Sites-bata-th-master-catalog/default/dwcbdfa48a/images/large/8406029_1.jpg?sw=800&sh=800"],
    ["Bata","Chelsea Leather Boot","Boots",4999,5999,4.6,654,"#292524","#a8a29e","","https://www.bata.com/dw/image/v2/BCLG_PRD/on/demandware.static/-/Sites-bata-master-catalog/default/dwacc312f1/images/large/8944916-1.jpg?sw=800&sh=800"],
    ["Bata","Trekking Outdoor Boot","Boots",5499,0,4.5,721,"#57534e","#f97316","New","https://www.bata.com/dw/image/v2/BCLG_PRD/on/demandware.static/-/Sites-bata-cl-master-catalog/default/dwfabb95a7/images/tile/8014068_1.jpg?sw=960"],
    ["Bata","Formal Derby Classic","Formal",3499,4199,4.5,1105,"#111827","#6b7280","","https://pricehistory.ai/_next/image?url=https%3A%2F%2Fassets.myntassets.com%2Fh_200%2Cw_200%2Cc_fill%2Cg_auto%2Fh_1440%2Cq_75%2Cw_1080%2Fv1%2Fassets%2Fimages%2F2024%2FOCTOBER%2F16%2FrHGVi1eD_6bfeb9076e1e4d01a11a0419ce942879.jpg&w=3840&q=75"],
    ["Bata","Hiking Trail Boot GTX","Boots",6499,7999,4.7,489,"#365314","#a3e635","Offer","https://www.bata.com/dw/image/v2/BCLG_PRD/on/demandware.static/-/Sites-bata-cl-master-catalog/default/dwf79b271c/images/tile/8093112_1.jpg?sw=960"],

    ["Apex","Apex Runner Pro X1","Running",3499,4299,4.5,1932,"#0891b2","#c8f31d","Hot","https://cdn11.bigcommerce.com/s-zhes1fqjuz/images/stencil/640w/products/111/1002/P7100W_F2F2F2_01__02152.1711552232.jpg?c=1"],
    ["Apex","Apex Urban Casual Sneaker","Sneakers",2799,0,4.4,1418,"#e7e5e4","#dc2626","","https://havensneakers.com/cdn/shop/files/srep2exdKRtcjRHnIj32c_apex-studio-pair.jpg?v=1790249043&width=1200"],
    ["Apex","Apex Premium Leather Formal","Formal",4499,5499,4.7,876,"#3b0764","#c084fc","","https://storage.apex4u.com/690675c5-0218-4301-b9a3-b8f83c1ae269.jpg"],
    ["Apex","Apex Soft Comfort Sandal","Sandals",1499,1899,4.3,1230,"#78350f","#fbbf24","Offer","https://storage.apex4u.com/5ad54396-0a08-4e2f-86bb-3af39d16e187.jpg"],
    ["Apex","Apex Winter Grip Boot","Boots",5999,0,4.6,543,"#1c1917","#f97316","New","https://muckbootcompany.ca/cdn/shop/files/APMT000A0049_TOP.jpg?v=1747877021&width=1080"],
    ["Apex","Apex Sports Trainer GT","Sports",3299,3999,4.4,768,"#16a34a","#111827","","https://images.ninefit.io/products/HAB09Y2KD8DJ/1_81qnjmEumFL_mobile.webp"],
    ["Apex","Apex Monk Strap Formal","Formal",4799,0,4.6,398,"#7c2d12","#f59e0b","New","https://www.lloyd-shop.dk/images/25-548-05_top_1-p.jpg"],
    ["Apex","Apex Flex Knit Runner","Running",3199,3899,4.5,1054,"#db2777","#ffffff","","https://cdn11.bigcommerce.com/s-zhes1fqjuz/images/stencil/1280w/products/204/964/A7100W-F2F2F2_01__66329.1682627806.jpg?c=1"],

    ["Lotto","Lotto Mirage 300 Runner","Running",4299,5199,4.5,864,"#2563eb","#f8fafc","","https://www.tiendapadelpoint.com/image/cache/data/zapatillas-lotto-mirage-300-azul-agua-mujer-650x650.jpg"],
    ["Lotto","Lotto Solista 700 FG","Sports",4999,5999,4.6,612,"#eab308","#111827","Hot","https://www.lotto.it/cdn/shop/files/221357_E7Y-02.jpg?v=1779235314&width=1500"],
    ["Lotto","Lotto City Walk Sneaker","Sneakers",3199,0,4.4,978,"#f8fafc","#16a34a","","https://n11scdn.akamaized.net/a1/1000_1426/05/09/16/13/IMG-8543057684161865490.jpg"],
    ["Lotto","Lotto Trail Adventure Boot","Boots",5799,6999,4.6,447,"#44403c","#84cc16","","https://down-tw.img.susercontent.com/file/sg-11134201-8260x-mmbjg9djjxms2d@resize_w1920_nl.webp"],
    ["Lotto","Lotto Recovery Slide","Sandals",1199,1599,4.3,733,"#0f766e","#ccfbf1","Offer","https://lottosport.in/cdn/shop/files/L10026502_01_e0d96cef-454e-4f77-94a1-7c592fdd3259.webp?v=1791883655&width=800"],
    ["Lotto","Lotto Derby Formal Shoe","Formal",3899,0,4.5,521,"#292524","#d6d3d1","","https://static-01.daraz.com.bd/p/9ad1ca2080c88d5decbac0a107c16284.jpg"],
    ["Lotto","Lotto Formal Loafer Elite","Formal",4199,4999,4.6,365,"#451a03","#f59e0b","New","https://m.media-amazon.com/images/I/51r0cHAnuxL._AC_UY1000_.jpg"],
    ["Lotto","Lotto Sprint Carbon Runner","Running",5499,6499,4.7,589,"#dc2626","#111827","New","https://img.91app.com/webapi/imagesV3/Original/SalePage/11786961/2/639186337411300000?v=1"],

    ["Reebok","Classic Leather Legacy","Sneakers",9999,11999,4.7,1543,"#f5f0e6","#2563eb","","https://proxy.b2baisolutions.io/v1/image?url=https%3A%2F%2Fcdn.poizon.com%2Fpro-img%2Forigin-img%2F20230608%2F752b9396ab454042981ba57a22729f00.jpg&w=1200&q=75&fit=contain&fmt=auto&trim=0&v=1"],
    ["Reebok","Nano X3 Training","Sports",12999,0,4.8,876,"#111827","#dc2626","Hot","https://roadrunnersports.widen.net/content/9dz7fq48xt?w=1000&h=1000"],
    ["Reebok","Floatride Energy 6","Running",11999,13999,4.7,694,"#0ea5e9","#c8f31d","","https://cdn.flightclub.com/TEMPLATE/470093/1.jpg?w=3840"],
    ["Reebok","Club C 85 Vintage","Sneakers",10499,0,4.8,1219,"#fafaf9","#16a34a","","https://media.sivasdescalzo.com/media/catalog/product/G/Z/GZ5162_sivasdescalzo-Reebok-CLUB_C_85_VINTAGE-1679310234-1.jpg?width=1920&quality=72&optimize=high&format=auto"],
    ["Reebok","Trail Grip Boot","Boots",8999,10999,4.6,402,"#57534e","#f97316","","https://cdn11.bigcommerce.com/s-azs446wiic/images/stencil/500x659/products/703/7746/on7gqivyrxitgwyghidf__44746.1760016534.png?c=2"],
    ["Reebok","Comfort Flex Sandal","Sandals",2999,3799,4.4,518,"#334155","#38bdf8","Offer","https://imagescdn.reebok.in/img/app/product/4/40545314-30978497.jpg"],
    ["Reebok","Zig Dynamica 5","Running",9499,0,4.6,731,"#7c3aed","#f472b6","New","https://shopreebok.shop/images/shopreebok.shop/images/product/zig-dynamica-5-white-white-black-1.jpg"],
    ["Reebok","Royal Complete Sport","Sneakers",6999,8499,4.5,965,"#ffffff","#111827","","https://dexstitches.com/image/cache/catalog/0_2025_July/7th/Samuel/Reebok%20Royal%20Complete%20Sport%20Unisex%20Shoe%20In%20White%20Dexstitches%20Website-540x720.jpg"],

    ["New Balance","327 Retro Runner","Sneakers",13999,16499,4.8,1126,"#f97316","#1e3a8a","Hot","https://assets.benable.com/rec_object_photos/4178105/full_size/5ee52ea771a8107d9a6b.jpeg"],
    ["New Balance","Fresh Foam X 880v14","Running",15999,0,4.9,843,"#334155","#22d3ee","New","https://2app.kicksonfire.com/kofapp/upload/events_master_images/ipad_new-balance-fresh-foam-x-880v14-arctic-grey-limelight.png"],
    ["New Balance","574 Core Classic","Sneakers",10999,0,4.8,1987,"#9ca3af","#111827","","https://intersport-de.imgdn.net/fsi/server?type=image&effects=Pad(cc,ffffff),Matte(FFFFFF)&width=800&height=800&source=marktplatz%2Fproduktiv%2F430%2FML574V31D%2FML574V31D_ML574EVB_BILD05_20250717.jpg"],
    ["New Balance","FuelCell Rebel v4","Running",16999,19999,4.9,617,"#dc2626","#f8fafc","Hot","https://roadrunnersports.widen.net/content/jbmmvvvxj5"],
    ["New Balance","Hierro v8 Trail Boot","Boots",14499,0,4.7,389,"#365314","#f59e0b","","https://img.staticdj.com/9de33d461291681d5d9044dcc0921821_750x.jpg"],
    ["New Balance","480 Court Classic","Sports",9499,11499,4.6,704,"#ffffff","#1d4ed8","Offer","https://cdn.flightclub.com/TEMPLATE/356939/1.jpg?w=1080"],
    ["New Balance","2002R Protection Pack","Sneakers",15499,0,4.8,958,"#78716c","#e7e5e4","New","https://thepremierstore.com/cdn/shop/products/3-22-23-New-Balance-2002-R-Grey-1w_1500x.jpg?v=1679518108"],
    ["New Balance","Fresh Foam Roav Slide","Sandals",4499,5499,4.5,446,"#111827","#c8f31d","","https://static.flexdog.sk/flexdog-4/products/images/742af4e6-8df4-4e56-ba18-3e0bfeafd4fe.jpeg?width=1920&quality=80"]
  ];

  var CATEGORIES = ["All", "Running", "Sneakers", "Formal", "Sports", "Sandals", "Boots"];
  var CAT_LABEL = { Sports: "Sports / Football" };
  var SIZES = [39, 40, 41, 42, 43, 44, 45];
  var COLOR_SETS = [
    ["#111827", "#f8fafc", "#dc2626"], ["#2563eb", "#111827", "#f8fafc"],
    ["#f8fafc", "#111827", "#16a34a"], ["#78350f", "#111827", "#e7e5e4"]
  ];

  var products = RAW.map(function (r, i) {
    return {
      id: i + 1, brand: r[0], name: r[1], category: r[2], price: r[3], old: r[4],
      rating: r[5], reviews: r[6], color: r[7], accent: r[8], badge: r[9], img: r[10] || "",
      colors: [r[7]].concat(COLOR_SETS[i % COLOR_SETS.length].filter(function (c) { return c !== r[7]; })).slice(0, 3),
      popularity: r[6] * r[5]
    };
  });
  var BRANDS = [];
  products.forEach(function (p) { if (BRANDS.indexOf(p.brand) < 0) BRANDS.push(p.brand); });

  /* ---------- State ---------- */
  var state = {
    category: "All", brand: "All", search: "", sort: "popular",
    wishlistOnly: false, cart: [], wishlist: {}
  };
  try {
    state.cart = JSON.parse(localStorage.getItem("sbbd_cart") || "[]");
    state.wishlist = JSON.parse(localStorage.getItem("sbbd_wish") || "{}");
  } catch (e) { state.cart = []; state.wishlist = {}; }

  var $ = function (id) { return document.getElementById(id); };
  var grid = $("productGrid"), chipRow = $("chipRow"), catNav = $("catNav");

  function money(n) { return "৳" + n.toLocaleString("en-IN"); }
  function save() {
    try {
      localStorage.setItem("sbbd_cart", JSON.stringify(state.cart));
      localStorage.setItem("sbbd_wish", JSON.stringify(state.wishlist));
    } catch (e) {}
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Shoe artwork (inline SVG, no external images) ---------- */
  var uid = 0;
  function shoeSVG(p, big) {
    uid++;
    var g = "g" + uid, c = p.color, a = p.accent;
    var light = ["#f8fafc", "#ffffff", "#f1f5f9", "#f5f0e6", "#e2e8f0", "#e7e5e4", "#fafaf9"].indexOf(c) >= 0;
    var lace = light ? "#94a3b8" : "rgba(255,255,255,.85)";
    var body;
    if (p.category === "Sandals") {
      body =
        '<path d="M28 128 L292 128 L292 142 Q292 150 282 150 L40 150 Q28 150 28 138 Z" fill="#1f2937"/>' +
        '<path d="M28 128 Q120 118 292 124 L292 132 L28 136 Z" fill="' + a + '"/>' +
        '<path d="M70 126 Q78 84 128 76 L150 76 Q142 104 150 126 Z" fill="url(#' + g + ')"/>' +
        '<path d="M168 126 Q176 88 222 80 L240 82 Q232 106 238 126 Z" fill="url(#' + g + ')" opacity=".92"/>' +
        '<text x="104" y="108" font-size="17" font-weight="900" fill="' + lace + '" font-family="inherit">' + esc(p.brand.toUpperCase()) + '</text>';
    } else if (p.category === "Boots") {
      body =
        '<path d="M52 150 L52 52 Q52 40 64 40 L128 40 Q140 40 140 54 L140 84 Q190 104 252 116 Q292 124 292 140 L292 150 Z" fill="url(#' + g + ')"/>' +
        '<path d="M40 150 L304 150 L304 162 Q304 168 296 168 L48 168 Q40 168 40 160 Z" fill="#1f2937"/>' +
        '<path d="M52 62 L140 62 M52 82 L140 82" stroke="' + a + '" stroke-width="5"/>' +
        '<path d="M150 96 Q205 116 262 128" stroke="' + a + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '<path d="M78 52 L112 118 M112 52 L82 118" stroke="' + lace + '" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
    } else if (p.category === "Formal") {
      body =
        '<path d="M30 138 Q34 96 84 84 L150 70 Q176 66 196 84 Q236 112 288 122 Q300 124 300 136 L300 142 L30 142 Z" fill="url(#' + g + ')"/>' +
        '<path d="M24 142 L306 142 L306 154 Q306 160 298 160 L86 160 L86 172 L40 172 L38 160 L30 160 Q24 160 24 152 Z" fill="#292524"/>' +
        '<path d="M96 84 Q150 74 196 88" stroke="' + a + '" stroke-width="4" fill="none" opacity=".8"/>' +
        '<path d="M118 78 L138 92 M134 74 L154 88 M150 72 L170 86" stroke="' + lace + '" stroke-width="4" stroke-linecap="round"/>' +
        '<ellipse cx="252" cy="118" rx="34" ry="10" fill="rgba(255,255,255,.28)"/>';
    } else {
      /* sneaker / running / football */
      var cleats = p.category === "Sports"
        ? '<path d="M60 168 l6 12 l7-12 M120 170 l6 12 l7-12 M190 170 l6 12 l7-12 M256 168 l6 12 l7-12" fill="#111827"/>'
        : "";
      body =
        '<path d="M26 140 Q30 108 66 100 L118 88 L158 46 Q166 38 176 44 L196 58 Q214 84 248 102 Q292 118 300 132 Q304 140 296 142 L40 146 Q26 146 26 140 Z" fill="url(#' + g + ')"/>' +
        '<path d="M20 146 L306 142 Q312 142 311 152 Q310 164 296 165 L36 168 Q20 168 19 156 Q18 147 20 146 Z" fill="#f8fafc"/>' +
        '<path d="M20 158 L310 154 L310 160 Q310 166 300 166 L34 168 Q21 168 20 158 Z" fill="' + a + '"/>' +
        '<path d="M64 132 Q150 96 268 118 Q190 138 84 142 Z" fill="' + a + '" opacity=".9"/>' +
        '<path d="M132 82 L156 96 M146 68 L170 82 M160 54 L184 68" stroke="' + lace + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M40 118 Q90 104 130 96" stroke="rgba(255,255,255,.45)" stroke-width="6" fill="none" stroke-linecap="round"/>' + cleats;
    }
    return '<svg class="shoe-art" viewBox="0 0 330 190" width="100%" role="img" aria-label="' +
      esc(p.brand + " " + p.name) + '">' +
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + c + '"/><stop offset="1" stop-color="' + a + '"/></linearGradient></defs>' +
      '<ellipse cx="165" cy="176" rx="132" ry="9" fill="rgba(16,16,20,.16)"/>' + body + "</svg>";
  }
  function mediaBg(p) {
    return "background:radial-gradient(320px 190px at 78% 8%," + p.accent + "33,transparent 60%)," +
      "linear-gradient(145deg,#ffffff,#eef0e6)";
  }
  function stars(r) {
    var full = Math.round(r), s = "";
    for (var i = 0; i < 5; i++) s += i < full ? "★" : "☆";
    return s;
  }

  /* ---------- Filters / rendering ---------- */
  function catLabel(c) { return CAT_LABEL[c] || c; }
  function buildNav() {
    catNav.innerHTML = CATEGORIES.map(function (c) {
      return '<button data-cat="' + c + '"' + (state.category === c ? ' class="active"' : "") + ">" +
        (c === "All" ? "All Shoes" : catLabel(c)) + "</button>";
    }).join("");
    chipRow.innerHTML = CATEGORIES.map(function (c) {
      return '<button class="chip' + (state.category === c ? " active" : "") + '" data-cat="' + c + '">' +
        (c === "All" ? "👟 All" : catLabel(c)) + "</button>";
    }).join("");
    $("footerCats").innerHTML = CATEGORIES.slice(1).map(function (c) {
      return '<li><button data-cat="' + c + '">' + catLabel(c) + "</button></li>";
    }).join("");
    $("footerBrands").innerHTML = BRANDS.map(function (b) {
      return '<li><button data-brand="' + esc(b) + '">' + esc(b) + "</button></li>";
    }).join("");
    var bf = $("brandFilter");
    if (bf.options.length === 1) {
      BRANDS.forEach(function (b) {
        var o = document.createElement("option"); o.value = b; o.textContent = b; bf.appendChild(o);
      });
    }
  }
  function filtered() {
    var q = state.search.trim().toLowerCase();
    var list = products.filter(function (p) {
      if (state.wishlistOnly && !state.wishlist[p.id]) return false;
      if (state.category !== "All" && p.category !== state.category) return false;
      if (state.brand !== "All" && p.brand !== state.brand) return false;
      if (q && (p.brand + " " + p.name + " " + p.category).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    if (state.sort === "low") list.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === "high") list.sort(function (a, b) { return b.price - a.price; });
    else if (state.sort === "rating") list.sort(function (a, b) { return b.rating - a.rating || b.reviews - a.reviews; });
    else list.sort(function (a, b) { return b.popularity - a.popularity; });
    return list;
  }

  /* Real product photo with SVG fallback if the host blocks hotlinking */
  function productVisual(p, big) {
    if (!p.img) return shoeSVG(p, big);
    return '<img class="p-photo' + (big ? " big" : "") + '" src="' + esc(p.img) + '" alt="' +
      esc(p.brand + " " + p.name) + '" loading="lazy" referrerpolicy="no-referrer" ' +
      'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\'">' +
      '<span class="p-fallback" style="display:none">' + shoeSVG(p, big) + "</span>";
  }
  function cardHTML(p, i) {
    var off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    return '<article class="card" style="animation-delay:' + Math.min(i * 45, 450) + 'ms">' +
      '<div class="card-media" style="' + mediaBg(p) + '" data-quick="' + p.id + '">' +
        (p.badge ? '<span class="p-badge ' + p.badge.toLowerCase() + '">' + p.badge + "</span>" : "") +
        (off ? '<span class="p-off">-' + off + "%</span>" : "") +
        productVisual(p) +
        '<button class="wish-btn' + (state.wishlist[p.id] ? " active" : "") + '" data-wish="' + p.id +
          '" aria-label="Toggle wishlist" title="Wishlist">' +
          '<svg viewBox="0 0 24 24"><path d="M12 20.5S4 15.5 2.6 10.6C1.6 7.2 3.9 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.1 0 5.4 2.7 4.4 6.1C20 15.5 12 20.5 12 20.5z"/></svg></button>' +
      "</div>" +
      '<div class="card-body">' +
        '<span class="p-brand">' + esc(p.brand) + "</span>" +
        '<h3 class="p-name" data-quick="' + p.id + '">' + esc(p.name) + "</h3>" +
        '<div class="p-meta"><span class="p-stars">' + stars(p.rating) + "</span> " + p.rating.toFixed(1) +
          " (" + p.reviews.toLocaleString("en-IN") + ") • " + catLabel(p.category) + "</div>" +
        '<div class="p-colors">' + p.colors.map(function (c) {
            return '<i style="background:' + c + '"></i>';
          }).join("") + "</div>" +
        '<div class="p-price-row"><span class="p-price">' + money(p.price) + "</span>" +
          (p.old ? '<span class="p-old">' + money(p.old) + "</span>" : "") + "</div>" +
        '<div class="card-actions">' +
          '<button class="btn-add" data-add="' + p.id + '">🛒 Add to Cart</button>' +
          '<button class="btn-view" data-quick="' + p.id + '">View</button>' +
        "</div>" +
      "</div></article>";
  }
  function render() {
    buildNav();
    var list = filtered();
    grid.innerHTML = list.map(cardHTML).join("");
    $("emptyState").hidden = list.length > 0;
    var parts = [];
    if (state.wishlistOnly) parts.push("your wishlist");
    else if (state.category !== "All") parts.push(catLabel(state.category));
    if (state.brand !== "All") parts.push(state.brand);
    if (state.search.trim()) parts.push('"' + state.search.trim() + '"');
    $("resultInfo").textContent = "Showing " + list.length + " of " + products.length + " shoes" +
      (parts.length ? " • " + parts.join(" • ") : "");
    updateBadges();
  }
  function setCategory(c, scroll) {
    state.category = c; state.wishlistOnly = false;
    $("wishlistBtn").classList.remove("active");
    render();
    if (scroll) $("shop").scrollIntoView({ behavior: "smooth" });
  }

  /* ---------- Toast ---------- */
  function toast(html) {
    var t = document.createElement("div");
    t.className = "toast"; t.innerHTML = html;
    $("toastWrap").appendChild(t);
    setTimeout(function () { t.classList.add("out"); setTimeout(function () { t.remove(); }, 320); }, 2600);
  }

  /* ---------- Cart ---------- */
  function cartQty() { return state.cart.reduce(function (s, i) { return s + i.qty; }, 0); }
  function cartSubtotal() {
    return state.cart.reduce(function (s, i) {
      var p = products[i.id - 1]; return s + (p ? p.price * i.qty : 0);
    }, 0);
  }
  function deliveryFee(sub) { return sub === 0 || sub >= 3000 ? 0 : 60; }
  function updateBadges() {
    var q = cartQty(), cc = $("cartCount");
    cc.textContent = q; cc.hidden = q === 0;
    var w = Object.keys(state.wishlist).length, wc = $("wishCount");
    wc.textContent = w; wc.hidden = w === 0;
  }
  function addToCart(id, size, qty) {
    var found = null;
    state.cart.forEach(function (i) { if (i.id === id && i.size === size) found = i; });
    if (found) found.qty += qty;
    else state.cart.push({ id: id, size: size, qty: qty });
    save(); updateBadges(); renderCart();
    var p = products[id - 1];
    toast("🛒 Added <b>" + esc(p.brand + " " + p.name) + "</b> (Size " + size + ") to cart");
    var cc = $("cartCount");
    cc.style.animation = "none"; void cc.offsetWidth; cc.style.animation = "";
  }
  function renderCart() {
    var box = $("cartItems"), foot = $("cartFoot");
    $("drawerCount").textContent = cartQty() ? "(" + cartQty() + ")" : "";
    if (!state.cart.length) {
      box.innerHTML = '<div class="cart-empty"><div>👟</div><h3>Your cart is empty</h3>' +
        "<p>Add some shoes and they will appear here.</p></div>";
      foot.innerHTML = '<button class="btn btn-volt btn-block" data-close-cart>Continue Shopping</button>';
      return;
    }
    box.innerHTML = state.cart.map(function (i, idx) {
      var p = products[i.id - 1];
      return '<div class="cart-item">' +
        '<div class="cart-thumb" style="' + mediaBg(p) + '">' + shoeSVG(p) + "</div>" +
        "<div style=\"flex:1\"><h5>" + esc(p.brand + " " + p.name) + "</h5>" +
        "<small>Size " + i.size + " • " + catLabel(p.category) + "</small>" +
        '<div class="row"><span class="qty-ctrl sm">' +
          '<button data-dec="' + idx + '" aria-label="Decrease">−</button><span>' + i.qty + "</span>" +
          '<button data-inc="' + idx + '" aria-label="Increase">+</button></span>' +
          "<strong>" + money(p.price * i.qty) + "</strong></div>" +
        '<button class="remove-btn" data-remove="' + idx + '">✕ Remove</button>' +
        "</div></div>";
    }).join("");
    var sub = cartSubtotal(), del = deliveryFee(sub);
    foot.innerHTML =
      '<div class="sum-row"><span>Subtotal</span><span>' + money(sub) + "</span></div>" +
      '<div class="sum-row"><span>Delivery (Dhaka)</span><span>' +
        (del === 0 ? '<span class="free-del">FREE</span>' : money(del)) + "</span></div>" +
      (del > 0 ? '<div class="sum-row"><span style="color:#16a34a">Add ' + money(3000 - sub) +
        " more for FREE Dhaka delivery</span></div>" : "") +
      '<div class="sum-row total"><span>Total</span><span>' + money(sub + del) + "</span></div>" +
      '<button class="btn btn-volt btn-block" id="checkoutBtn" style="margin-top:.8rem">Checkout →</button>' +
      '<button class="btn btn-block" data-close-cart style="background:none;font-weight:800">Continue shopping</button>';
    $("checkoutBtn").addEventListener("click", openCheckout);
  }
  function openCart() { renderCart(); $("cartWrap").hidden = false; document.body.style.overflow = "hidden"; }
  function closeCart() { $("cartWrap").hidden = true; document.body.style.overflow = ""; }

  /* ---------- Quick view ---------- */
  var quick = { id: null, size: null, qty: 1 };
  function openQuick(id) {
    var p = products[id - 1];
    quick = { id: id, size: null, qty: 1 };
    var off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    $("quickContent").innerHTML =
      '<div class="quick-grid">' +
        '<div class="quick-media" style="' + mediaBg(p) + '">' +
          (p.badge ? '<span class="p-badge ' + p.badge.toLowerCase() + '">' + p.badge + "</span>" : "") +
          productVisual(p, true) + "</div>" +
        '<div class="quick-info">' +
          '<span class="p-brand">' + esc(p.brand) + " • " + catLabel(p.category) + "</span>" +
          "<h3>" + esc(p.name) + "</h3>" +
          '<div class="p-meta"><span class="p-stars">' + stars(p.rating) + "</span> " + p.rating.toFixed(1) +
            " • " + p.reviews.toLocaleString("en-IN") + " reviews</div>" +
          '<div class="p-price-row"><span class="p-price" style="font-size:1.7rem">' + money(p.price) + "</span>" +
            (p.old ? '<span class="p-old">' + money(p.old) + '</span><span class="p-off" style="position:static">-' + off + "% OFF</span>" : "") +
          "</div>" +
          '<div class="q-label">Colour variants</div><div class="p-colors">' +
            p.colors.map(function (c) { return '<i style="background:' + c + ';width:24px;height:24px"></i>'; }).join("") +
          "</div>" +
          '<div class="q-label">Select size (UK) <span class="req">* required</span></div>' +
          '<div class="size-row" id="sizeRow">' +
            SIZES.map(function (s) { return '<button class="size-btn" data-size="' + s + '">' + s + "</button>"; }).join("") +
          "</div>" +
          '<div class="q-label">Quantity</div>' +
          '<div class="qty-row"><span class="qty-ctrl">' +
            '<button id="qDec" aria-label="Decrease quantity">−</button><span id="qQty">1</span>' +
            '<button id="qInc" aria-label="Increase quantity">+</button></span>' +
            '<strong id="qTotal">' + money(p.price) + "</strong></div>" +
          '<div class="q-actions">' +
            '<button class="btn btn-volt" id="qAdd">🛒 Add to Cart</button>' +
            '<button class="btn btn-dark" id="qBuy">⚡ Buy Now</button>' +
          "</div>" +
          '<p class="q-note">🚚 Dhaka delivery 24h (৳60, free over ৳3,000) • Outside Dhaka 2–4 days (৳120) • ' +
            "↩️ 7-day size exchange • 💵 Cash on Delivery / bKash</p>" +
        "</div></div>";
    $("quickModal").hidden = false;
    document.body.style.overflow = "hidden";
    $("sizeRow").addEventListener("click", function (e) {
      var b = e.target.closest("[data-size]"); if (!b) return;
      quick.size = +b.getAttribute("data-size");
      this.querySelectorAll(".size-btn").forEach(function (x) { x.classList.toggle("active", x === b); });
    });
    function syncQty() {
      $("qQty").textContent = quick.qty;
      $("qTotal").textContent = money(p.price * quick.qty);
    }
    $("qDec").addEventListener("click", function () { if (quick.qty > 1) { quick.qty--; syncQty(); } });
    $("qInc").addEventListener("click", function () { if (quick.qty < 10) { quick.qty++; syncQty(); } });
    function requireSize() {
      if (quick.size) return true;
      var row = $("sizeRow");
      row.classList.remove("shake"); void row.offsetWidth; row.classList.add("shake");
      toast("👟 Please select a <b>size</b> first");
      return false;
    }
    $("qAdd").addEventListener("click", function () {
      if (!requireSize()) return;
      addToCart(quick.id, quick.size, quick.qty);
      closeQuick(); openCart();
    });
    $("qBuy").addEventListener("click", function () {
      if (!requireSize()) return;
      addToCart(quick.id, quick.size, quick.qty);
      closeQuick(); openCheckout();
    });
  }
  function closeQuick() { $("quickModal").hidden = true; document.body.style.overflow = ""; }

  /* ---------- Checkout ---------- */
  function openCheckout() {
    if (!state.cart.length) { toast("🛒 Your cart is empty"); return; }
    closeCart();
    var sub = cartSubtotal(), del = deliveryFee(sub);
    $("checkoutContent").innerHTML =
      "<h3>Checkout</h3><p style=\"color:var(--muted)\">Fill in your details — pay Cash on Delivery or bKash.</p>" +
      '<form id="checkoutForm" novalidate><div class="form-grid">' +
        '<div class="field"><label for="fName">Full name *</label><input id="fName" placeholder="e.g. Rahim Uddin" autocomplete="name"><span class="err">Please enter your name</span></div>' +
        '<div class="field"><label for="fPhone">Mobile number *</label><input id="fPhone" placeholder="01XXXXXXXXX" inputmode="tel" autocomplete="tel"><span class="err">Enter a valid BD mobile (01 + 9 digits)</span></div>' +
        '<div class="field full"><label for="fAddr">Delivery address *</label><textarea id="fAddr" rows="2" placeholder="House, Road, Area, District"></textarea><span class="err">Please enter your delivery address</span></div>' +
        '<div class="field full"><label>Payment method</label><div class="pay-row">' +
          '<label class="pay-opt active"><input type="radio" name="pay" value="Cash on Delivery" checked> 💵 Cash on Delivery</label>' +
          '<label class="pay-opt"><input type="radio" name="pay" value="bKash"> 📱 bKash</label>' +
        "</div></div>" +
      "</div>" +
      '<div style="margin-top:1.1rem">' +
        '<div class="sum-row"><span>Subtotal (' + cartQty() + ' item' + (cartQty() > 1 ? "s" : "") + ")</span><span>" + money(sub) + "</span></div>" +
        '<div class="sum-row"><span>Delivery</span><span>' + (del === 0 ? '<span class="free-del">FREE</span>' : money(del)) + "</span></div>" +
        '<div class="sum-row total"><span>Total payable</span><span>' + money(sub + del) + "</span></div>" +
      "</div>" +
      '<button class="btn btn-volt btn-block" type="submit" style="margin-top:1rem">✅ Place Order • ' + money(sub + del) + "</button>" +
      "</form>";
    $("checkoutModal").hidden = false;
    document.body.style.overflow = "hidden";
    document.querySelectorAll(".pay-opt input").forEach(function (r) {
      r.addEventListener("change", function () {
        document.querySelectorAll(".pay-opt").forEach(function (o) {
          o.classList.toggle("active", o.querySelector("input").checked);
        });
      });
    });
    $("checkoutForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("fName").value.trim(),
          phone = $("fPhone").value.replace(/[\s-]/g, ""),
          addr = $("fAddr").value.trim(), ok = true;
      function mark(id, valid) {
        $(id).closest(".field").classList.toggle("invalid", !valid);
        if (!valid) ok = false;
      }
      mark("fName", name.length >= 3);
      mark("fPhone", /^01[3-9]\d{8}$/.test(phone));
      mark("fAddr", addr.length >= 10);
      if (!ok) { toast("⚠️ Please fix the highlighted fields"); return; }
      var pay = document.querySelector('input[name="pay"]:checked').value;
      var orderId = "SBBD-" + Date.now().toString(36).toUpperCase().slice(-6) +
        Math.floor(100 + Math.random() * 900);
      var total = sub + del, items = cartQty();
      state.cart = []; save(); updateBadges(); renderCart();
      $("checkoutContent").innerHTML =
        '<div class="success"><div class="tick">✓</div>' +
        "<h3>Order placed successfully! 🎉</h3>" +
        '<div class="order-id">Order ID: ' + orderId + "</div>" +
        "<p>Thank you, <strong>" + esc(name) + "</strong>! Your " + items + " item(s) totalling <strong>" +
          money(total) + "</strong> will be delivered to:<br>" + esc(addr) + "</p>" +
        "<p style=\"margin-top:.7rem\">Payment: <strong>" + esc(pay) + "</strong> • We will call <strong>" +
          esc(phone) + "</strong> to confirm shortly.</p>" +
        '<button class="btn btn-volt" data-close-checkout style="margin-top:1.4rem">Continue Shopping</button></div>';
      toast("🎉 Order <b>" + orderId + "</b> confirmed!");
    });
  }
  function closeCheckout() { $("checkoutModal").hidden = true; document.body.style.overflow = ""; }

  /* ---------- Events ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var cat = t.closest("[data-cat]");
    if (cat) { setCategory(cat.getAttribute("data-cat"), true); return; }
    var br = t.closest("[data-brand]");
    if (br) {
      state.brand = br.getAttribute("data-brand");
      $("brandFilter").value = state.brand;
      render(); $("shop").scrollIntoView({ behavior: "smooth" }); return;
    }
    var goto = t.closest("[data-goto-cat]");
    if (goto) { setCategory(goto.getAttribute("data-goto-cat"), true); return; }
    var wish = t.closest("[data-wish]");
    if (wish) {
      var id = +wish.getAttribute("data-wish");
      if (state.wishlist[id]) { delete state.wishlist[id]; toast("💔 Removed from wishlist"); }
      else { state.wishlist[id] = 1; toast("❤️ Added to <b>wishlist</b>"); }
      save(); render(); return;
    }
    var add = t.closest("[data-add]");
    if (add) { openQuick(+add.getAttribute("data-add")); toast("👟 Choose your <b>size</b> to add to cart"); return; }
    var quickEl = t.closest("[data-quick]");
    if (quickEl) { openQuick(+quickEl.getAttribute("data-quick")); return; }
    if (t.closest("[data-close-quick]")) { closeQuick(); return; }
    if (t.closest("[data-close-cart]")) { closeCart(); return; }
    if (t.closest("[data-close-checkout]")) { closeCheckout(); return; }
    var inc = t.closest("[data-inc]"), dec = t.closest("[data-dec]"), rem = t.closest("[data-remove]");
    if (inc) { state.cart[+inc.getAttribute("data-inc")].qty++; save(); updateBadges(); renderCart(); }
    if (dec) {
      var i = +dec.getAttribute("data-dec");
      if (state.cart[i].qty > 1) state.cart[i].qty--; else state.cart.splice(i, 1);
      save(); updateBadges(); renderCart();
    }
    if (rem) { state.cart.splice(+rem.getAttribute("data-remove"), 1); save(); updateBadges(); renderCart(); toast("🗑️ Item removed"); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    closeQuick(); closeCart(); closeCheckout();
  });
  $("searchInput").addEventListener("input", function () {
    state.search = this.value; render();
  });
  $("brandFilter").addEventListener("change", function () { state.brand = this.value; render(); });
  $("sortSelect").addEventListener("change", function () { state.sort = this.value; render(); });
  $("cartBtn").addEventListener("click", openCart);
  $("wishlistBtn").addEventListener("click", function () {
    state.wishlistOnly = !state.wishlistOnly;
    this.classList.toggle("active", state.wishlistOnly);
    render();
    $("shop").scrollIntoView({ behavior: "smooth" });
    toast(state.wishlistOnly ? "❤️ Showing your <b>wishlist</b>" : "👟 Showing all shoes");
  });
  $("resetFilters").addEventListener("click", function () {
    state.category = "All"; state.brand = "All"; state.search = ""; state.wishlistOnly = false;
    $("searchInput").value = ""; $("brandFilter").value = "All";
    $("wishlistBtn").classList.remove("active");
    render();
  });

  /* ---------- Hero / marquee / init ---------- */
  $("heroShoe").innerHTML = shoeSVG(products[0], true);
  var brandsLine = BRANDS.map(function (b) { return "✦ " + b.toUpperCase(); }).join("   ");
  $("marqueeTrack").innerHTML = "<span>" + brandsLine + "   ✦ CASH ON DELIVERY   ✦ 64 DISTRICTS</span>" +
    "<span>" + brandsLine + "   ✦ CASH ON DELIVERY   ✦ 64 DISTRICTS</span>";
  $("year").textContent = new Date().getFullYear();
  render();
})();
