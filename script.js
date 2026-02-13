const translations = {
    hy: {
        home: "Գլխավոր",
        products: "Նվերներ",
        about: "Մեր մասին",
        welcome: "Բարի գալուստ Սրտանցին!",
        intro: "Մեր կայքը նախատեսված է հատուկ նվերների համար: Ընտրեք և պատվիրեք հեշտությամբ:",
        "shop-now": "Գնել հիմա",
        "products-title": "Նվերներ",
        "gift1": "Աղջկա փաթեթ",
        "gift1-desc": "Սիրելի նվեր՝ գեղեցիկ փաթեթավորմամբ",
        "gift2": "Տղայի փաթեթ",
        "gift2-desc": "Հիանալի նվեր յուրաքանչյուր տղայի համար",
        "order": "Պատվիրել",
        "about-title": "Մեր մասին",
        "about-text": "Սրտանցը ստեղծվել է այն մարդկանց համար, ովքեր ցանկանում են նվերներ մատուցել սիրով: Մեր նպատակը սրտանց և հիշարժան նվերներ առաջարկելն է:",
        "footer-text": "© 2026 Սրտանց. Ամեն իրավունք պաշտպանված է։"
    },
    ru: {
        home: "Главная",
        products: "Подарки",
        about: "О нас",
        welcome: "Добро пожаловать в Սրտանց!",
        intro: "Наш сайт создан для особенных подарков. Выбирайте и заказывайте легко.",
        "shop-now": "Купить сейчас",
        "products-title": "Подарки",
        "gift1": "Подарок для девушки",
        "gift1-desc": "Прекрасный подарок с красивой упаковкой",
        "gift2": "Подарок для парня",
        "gift2-desc": "Отличный подарок для любого парня",
        "order": "Заказать",
        "about-title": "О нас",
        "about-text": "Սրտանց создан для людей, которые хотят дарить подарки с любовью. Наша цель — предлагать искренние и запоминающиеся подарки.",
        "footer-text": "© 2026 Սրտանց. Все права защищены."
    },
    en: {
        home: "Home",
        products: "Gifts",
        about: "About",
        welcome: "Welcome to Սրտանց!",
        intro: "Our website is designed for special gifts. Choose and order easily.",
        "shop-now": "Shop Now",
        "products-title": "Gifts",
        "gift1": "Girl's Gift Set",
        "gift1-desc": "Lovely gift with beautiful packaging",
        "gift2": "Boy's Gift Set",
        "gift2-desc": "Great gift for any boy",
        "order": "Order",
        "about-title": "About Us",
        "about-text": "Սրտանց was created for people who want to give gifts with love. Our goal is to offer heartfelt and memorable gifts.",
        "footer-text": "© 2026 Սրտանց. All rights reserved."
    }
};

function setLanguage(lang) {
    document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.getAttribute("data-key");
        if(translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });
}