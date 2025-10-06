// ---------------- THEME ----------------
// Here we save the theme to localstorage and changing it when the user clicks on change theme button

function changeTheme() {
  let theme = localStorage.getItem("theme");
  let newTheme = "dark";
  let themelogo = "sun";

  if (!theme || theme === "light") {
    localStorage.setItem("theme", "dark");
    prevTheme = "light";
    newTheme = "dark";
    themelogo = "sun";
  } else {
    localStorage.setItem("theme", "light");
    prevTheme = "dark";
    newTheme = "light";
    themelogo = "moon";
  }

  const nav = document.getElementById("nav");
  nav.classList.remove(`bg-${prevTheme}`);
  nav.classList.remove(`text-${prevTheme}`);
  nav.classList.add(`bg-${newTheme}`);
  nav.classList.add(`text-${newTheme}`);

  const footer = document.getElementById("footer");
  footer.classList.remove(`bg-${prevTheme}`);
  footer.classList.remove(`text-${prevTheme}`);
  footer.classList.add(`bg-${newTheme}`);
  footer.classList.add(`text-${newTheme}`);

  const body = document.getElementById("body");
  body.classList.remove(`body-${prevTheme}`);
  body.classList.remove(`text-${prevTheme}`);
  body.classList.add(`body-${newTheme}`);
  body.classList.add(`text-${newTheme}`);

  const navLinks = document.getElementsByName("nav-link");
  navLinks.forEach((link) => {
    link.classList.remove(`text-${prevTheme}`);
    link.classList.add(`text-${newTheme}`);
  });

  const themeToggle = document.getElementById("theme-toggle");
  themeToggle.innerHTML = `<img
            src="./assets/img/${themelogo}.svg"
            alt="logo"
            width="30"
            height="30"
            class="circle"
            style="filter: brightness(0)"
          />`;
}

// ---------------- MOBILE MENU ----------------
// Here we change the state of the menu on mobile

function toggleMenu() {
  const navMobile = document.getElementById("nav-ul-mobile");
  if (navMobile.classList.contains("hidden")) {
    navMobile.classList.remove("hidden");
  } else {
    navMobile.classList.add("hidden");
  }
}

// ---------------- EVENTS ----------------
// Here we manage events according to the page

const events = [
  {
    id: 1,
    title: "افتتاح معرض دمشق الدولي",
    description:
      "أكبر حدث اقتصادي وثقافي في سوريا، يجمع شركات محلية ودولية في أجواء احتفالية",
    details:
      "في قلب العاصمة السورية، وعلى أرض المعارض التي تنبض بالحياة، يُفتتح معرض دمشق الدولي كأكبر تظاهرة اقتصادية وثقافية في البلاد. يجمع هذا الحدث السنوي شركات محلية وعالمية، ومؤسسات حكومية وخاصة، في مشهد احتفالي يعكس تنوع سوريا وانفتاحها على العالم. تتخلل المعرض عروض فنية، فعاليات ترويجية، لقاءات عمل، وجلسات حوارية، مما يجعله منصة مثالية للتبادل التجاري والثقافي، وفرصة ذهبية لرواد الأعمال والمبدعين لعرض منتجاتهم وأفكارهم أمام جمهور واسع.",
    category: "معارض",
    image: "./assets/img/1.jpeg",
  },
  {
    id: 2,
    title: "أمسية شعرية",
    description: "لقاء أدبي يضم نخبة من الشعراء السوريين والعرب",
    details:
      "في ليلة مفعمة بالإحساس، تُضاء القاعة بأصوات الشعراء الذين ينسجون الكلمات كما تُنسج القصائد على نول الوجدان. تضم الأمسية نخبة من الشعراء السوريين والعرب، الذين يتشاركون قصائدهم أمام جمهور متعطش للجمال واللغة. تتنوع المواضيع بين الحب، الوطن، الحنين، والهوية، وتتحول الأمسية إلى فسحة روحية يتلاقى فيها الشعر مع الوجدان، في احتفاء بالأدب العربي بكل تجلياته.",
    category: "ثقافة",
    image: "./assets/img/2.jpeg",
  },
  {
    id: 3,
    title: "معرض الفن التشكيلي المعاصر",
    description: "لوحات لفنانين شباب تعكس الواقع السوري بأساليب حديثة",
    details:
      "في هذا المعرض، تتحدث اللوحات قبل أن تنطق الكلمات. يجتمع فنانون شباب من مختلف أنحاء سوريا ليعرضوا أعمالهم التي تعكس الواقع السوري بأساليب حديثة، تتراوح بين التجريد، التعبيرية، والفن المفاهيمي. كل لوحة تحمل قصة، وكل زاوية في المعرض تفتح نافذة على تجربة إنسانية أو رؤية فنية. إنه لقاء بين الإبداع والجرأة، حيث يُعاد تشكيل الواقع على القماش، وتُطرح الأسئلة من خلال الألوان والخطوط.",
    category: "فنون",
    image: "./assets/img/3.jpeg",
  },
  {
    id: 4,
    title: "ندوة تاريخية بعنوان دمشق عبر العصور",
    description:
      "محاضرات وعروض وثائقية عن تاريخ المدينة من العصر الآرامي حتى اليوم",
    details:
      "في هذه الندوة الغنية، تُروى حكاية دمشق كما لم تُروَ من قبل. عبر سلسلة من المحاضرات والعروض الوثائقية، يسافر الحضور عبر الزمن، من العصر الآرامي مرورًا بالعصور الرومانية، الإسلامية، والعثمانية، وصولًا إلى الحاضر. تُعرض صور نادرة، خرائط قديمة، ومقتطفات من كتب ومخطوطات، ويشارك مؤرخون وباحثون في تحليل التحولات التي شهدتها المدينة. إنها رحلة معرفية تعيد رسم ملامح دمشق كواحدة من أقدم مدن العالم المأهولة.",
    category: "ثقافة",
    image: "./assets/img/4.jpeg",
  },
  {
    id: 5,
    title: "يوم الطفل في المتحف الوطني",
    description: "ورشات رسم وحكايات للأطفال مع عروض ترفيهية",
    details:
      "يوم مخصص للفرح والاكتشاف، حيث يتحول المتحف الوطني إلى مساحة تفاعلية للأطفال. تتنوع الفعاليات بين ورشات الرسم، سرد الحكايات التراثية، عروض الدمى، والألعاب التعليمية. يهدف اليوم إلى تعريف الأطفال بتاريخهم بطريقة ممتعة، وتحفيز خيالهم عبر الفن والقصص. الأجواء مليئة بالضحك، الألوان، والتفاعل، مما يجعل هذا اليوم ذكرى لا تُنسى لكل طفل يشارك فيه.",
    category: "فنون",
    image: "./assets/img/5.jpeg",
  },
  {
    id: 6,
    title: "سوق الحرف اليدوية في باب شرقي",
    description:
      "منتجات يدوية من صناع محليين تشمل الصابون، التطريز، الفخار، والمأكولات",
    details:
      "في أحد أقدم أحياء دمشق، يُقام سوق الحرف اليدوية ليعيد الحياة إلى تراث الصناعات التقليدية. يعرض الحرفيون منتجاتهم المصنوعة يدويًا، من الصابون الطبيعي، التطريز الدمشقي، الفخار، إلى المأكولات المنزلية. الزائرون يتجولون بين الأكشاك التي تفوح منها روائح الماضي، ويشاهدون الحرفيين وهم يعملون أمامهم، مما يمنح السوق طابعًا حيًا وتفاعليًا. إنه احتفاء بالمهارة، الأصالة، والهوية السورية.",
    category: "معارض",
    image: "./assets/img/6.jpeg",
  },
  {
    id: 7,
    title: "رحلة سياحية إلى جبل قاسيون",
    description:
      "رحلة لجميع أفراد الأسرة إلى جبل قاسيون للاستمتاع بالطبيعة الخلابة",
    details:
      "في صباح مشمس، تنطلق الرحلة إلى جبل قاسيون، حيث تمتزج الطبيعة بالتاريخ. يشارك أفراد الأسرة في هذه الرحلة التي تشمل التنزه بين الأشجار، التقاط الصور البانورامية لمدينة دمشق، والاستمتاع بالهواء النقي. يُرافق الرحلة دليل سياحي يروي قصصًا عن الجبل، وعن المغاور القديمة التي تحيط به. كما تُنظم أنشطة ترفيهية للأطفال، مما يجعلها تجربة متكاملة تجمع بين الاسترخاء والمعرفة.",
    category: "ترفيه",
    image: "./assets/img/7.jpeg",
  },
  {
    id: 8,
    title: "معرض أفكار الشباب",
    description: "عرض ابتكارات الشباب الصغار ودعمها لإفادة المجتمع",
    details:
      "في هذا المعرض، تُعرض الأحلام على شكل نماذج ومشاريع. يشارك شباب من مختلف المحافظات بابتكاراتهم في مجالات التكنولوجيا، البيئة، التعليم، والصحة. الهدف من المعرض ليس فقط عرض الأفكار، بل دعمها وتطويرها لتصبح حلولًا عملية تخدم المجتمع. تُقام جلسات حوارية، ورشات تطوير، وفرص للتواصل مع مستثمرين ومؤسسات داعمة. إنه احتفال بالعقل السوري الشاب، وبالطموح الذي لا يعرف حدودًا.",
    category: "معارض",
    image: "./assets/img/8.jpeg",
  },
];

let allCards = "";
let topCards = "";
let newCards = "";

events.forEach((e, index) => {
  if (index <= 1) {
    topCards += `<div class="card" style="width: 18rem">
            <img
              class="card-img-top"
              src=${e.image}
              alt="Card image cap" height="200px"
              style="object-fit: cover; "
            />
            <div class="card-body">
              <h5 class="card-title" style="font-weight: bolder">
${e.title}
              </h5>
              <p class="card-text" style="font-size: small">
          ${e.description}      
              </p>
              <a href="./event.html?id=${e.id}" class="btn btn-primary">عرض المزيد</a>
            </div>
            <p
              class="card-text"
              style="
                font-size: smaller;
                padding: 5px;
                background-color: lightgray;
              "
            >
              ${e.category}
            </p>
          </div>`;
  }

  if (index > 1 && index <= 3) {
    newCards += `<div class="card" style="width: 18rem">
            <img
              class="card-img-top"
              src=${e.image}
              alt="Card image cap" height="200px"
              style="object-fit: cover;"
            />
            <div class="card-body">
              <h5 class="card-title" style="font-weight: bolder">
${e.title}
              </h5>
              <p class="card-text" style="font-size: small">
          ${e.description}      
              </p>
              <a href="./event.html?id=${e.id}" class="btn btn-primary">عرض المزيد</a>
            </div>
            <p
              class="card-text"
              style="
                font-size: smaller;
                padding: 5px;
                background-color: lightgray;
              "
            >
              ${e.category}
            </p>
          </div>`;
  }

  allCards += `<div class="card" style="width: 18rem">
            <img
              class="card-img-top"
              src=${e.image}
              alt="Card image cap" height="200px"
              style="object-fit: cover;"
            />
            <div class="card-body">
              <h5 class="card-title" style="font-weight: bolder">
${e.title}
              </h5>
              <p class="card-text" style="font-size: small">
          ${e.description}      
              </p>
              <a href="./event.html?id=${e.id}" class="btn btn-primary">عرض المزيد</a>
            </div>
            <p
              class="card-text"
              style="
                font-size: smaller;
                padding: 5px;
                background-color: lightgray;
              "
            >
              ${e.category}
            </p>
          </div>`;
});

if (document.getElementById("all-events-container")) {
  document.getElementById("all-events-container").innerHTML = allCards;
}

if (document.getElementById("top-events-container")) {
  document.getElementById("top-events-container").innerHTML = topCards;
}

if (document.getElementById("new-events-container")) {
  document.getElementById("new-events-container").innerHTML = newCards;
}

function filter(type) {
  allCards = "";
  if (document.getElementById("all-events-container")) {
    document.getElementById("all-events-container").innerHTML = "";
  }
  if (type === 0) {
    events.forEach((e, index) => {
      allCards += `<div class="card" style="width: 18rem">
            <img
              class="card-img-top"
              src=${e.image}
              alt="Card image cap" height="200px"
              style="object-fit: cover; "
            />
            <div class="card-body">
              <h5 class="card-title" style="font-weight: bolder">
${e.title}
              </h5>
              <p class="card-text" style="font-size: small">
          ${e.description}      
              </p>
              <a href="./event.html?id=${e.id}" class="btn btn-primary">عرض المزيد</a>
            </div>
            <p
              class="card-text"
              style="
                font-size: smaller;
                padding: 5px;
                background-color: lightgray;
              "
            >
              ${e.category}
            </p>
          </div>`;
    });
    if (document.getElementById("all-events-container")) {
      document.getElementById("all-events-container").innerHTML = allCards;
    }
  }
  if (type === 1) {
    events.forEach((e, index) => {
      if (e.category === "معارض") {
        allCards += `<div class="card" style="width: 18rem">
            <img
              class="card-img-top"
              src=${e.image}
              alt="Card image cap" height="200px"
              style="object-fit: cover; "
            />
            <div class="card-body">
              <h5 class="card-title" style="font-weight: bolder">
${e.title}
              </h5>
              <p class="card-text" style="font-size: small">
          ${e.description}      
              </p>
              <a href="./event.html?id=${e.id}" class="btn btn-primary">عرض المزيد</a>
            </div>
            <p
              class="card-text"
              style="
                font-size: smaller;
                padding: 5px;
                background-color: lightgray;
              "
            >
              ${e.category}
            </p>
          </div>`;
      }
    });
    if (document.getElementById("all-events-container")) {
      document.getElementById("all-events-container").innerHTML = allCards;
    }
  }
  if (type === 2) {
    events.forEach((e, index) => {
      if (e.category === "ثقافة") {
        allCards += `<div class="card" style="width: 18rem">
            <img
              class="card-img-top"
              src=${e.image}
              alt="Card image cap" height="200px"
              style="object-fit: cover; "
            />
            <div class="card-body">
              <h5 class="card-title" style="font-weight: bolder">
${e.title}
              </h5>
              <p class="card-text" style="font-size: small">
          ${e.description}      
              </p>
              <a href="./event.html?id=${e.id}" class="btn btn-primary">عرض المزيد</a>
            </div>
            <p
              class="card-text"
              style="
                font-size: smaller;
                padding: 5px;
                background-color: lightgray;
              "
            >
              ${e.category}
            </p>
          </div>`;
      }
    });
    if (document.getElementById("all-events-container")) {
      document.getElementById("all-events-container").innerHTML = allCards;
    }
  }
  if (type === 3) {
    events.forEach((e, index) => {
      if (e.category === "فنون") {
        allCards += `<div class="card" style="width: 18rem">
            <img
              class="card-img-top"
              src=${e.image}
              alt="Card image cap" height="200px"
              style="object-fit: cover; "
            />
            <div class="card-body">
              <h5 class="card-title" style="font-weight: bolder">
${e.title}
              </h5>
              <p class="card-text" style="font-size: small">
          ${e.description}      
              </p>
              <a href="./event.html?id=${e.id}" class="btn btn-primary">عرض المزيد</a>
            </div>
            <p
              class="card-text"
              style="
                font-size: smaller;
                padding: 5px;
                background-color: lightgray;
              "
            >
              ${e.category}
            </p>
          </div>`;
      }
    });
    if (document.getElementById("all-events-container")) {
      document.getElementById("all-events-container").innerHTML = allCards;
    }
  }
  if (type === 4) {
    events.forEach((e, index) => {
      if (e.category === "ترفيه") {
        allCards += `<div class="card" style="width: 18rem">
            <img
              class="card-img-top"
              src=${e.image}
              alt="Card image cap" height="200px"
              style="object-fit: cover; "
            />
            <div class="card-body">
              <h5 class="card-title" style="font-weight: bolder">
${e.title}
              </h5>
              <p class="card-text" style="font-size: small">
          ${e.description}      
              </p>
              <a href="./event.html?id=${e.id}" class="btn btn-primary">عرض المزيد</a>
            </div>
            <p
              class="card-text"
              style="
                font-size: smaller;
                padding: 5px;
                background-color: lightgray;
              "
            >
              ${e.category}
            </p>
          </div>`;
      }
    });
    if (document.getElementById("all-events-container")) {
      document.getElementById("all-events-container").innerHTML = allCards;
    }
  }
}

// --------------- select event section ---------------

const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));

const selectedEvent = events.find((e) => e.id === id);

if (selectedEvent) {
  document.getElementById("event-section").innerHTML = `
    <h1 class="event-title">${selectedEvent.title}</h1>
    <p class="event-paragraph">${selectedEvent.description}</p>
    <p class="event-details">${selectedEvent.details}</p>
    <img src="${selectedEvent.image}"/>
    <p class="event-paragraph">الفئة:  ${selectedEvent.category}</p>
  `;

  let relatedCards = "";

  events.forEach((e, index) => {
    if (e.category === selectedEvent.category && e.id !== selectedEvent.id) {
      relatedCards += `<div class="card" style="width: 18rem">
            <img
              class="card-img-top"
              src=${e.image}
              alt="Card image cap" height="200px"
              style="object-fit: cover; "
            />
            <div class="card-body">
              <h5 class="card-title" style="font-weight: bolder">
${e.title}
              </h5>
              <p class="card-text" style="font-size: small">
          ${e.description}      
              </p>
              <a href="./event.html?id=${e.id}" class="btn btn-primary">عرض المزيد</a>
            </div>
            <p
              class="card-text"
              style="
                font-size: smaller;
                padding: 5px;
                background-color: lightgray;
              "
            >
              ${e.category}
            </p>
          </div>`;
    }
  });
  if (document.getElementById("related-events-container")) {
    document.getElementById("related-events-container").innerHTML =
      relatedCards;
  }
} else {
  document.getElementById("event-section").innerHTML =
    "<h1>الفعالية غير موجودة</h1>";
}

// ------------------ CONTACT ----------------
//Here we are handling form submit action

function submitContact() {
  if (
    document.getElementById("email").value === "" ||
    document.getElementById("message").value === ""
  ) {
    alert("املأ جميع الحقول ثم حاول مجددًا");
  } else {
    alert("شكرًا لتواصلك معنا، سنرد علك في أقرب وقت");
  }
}
