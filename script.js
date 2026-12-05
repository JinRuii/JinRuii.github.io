const scholarUrl = "https://scholar.google.com/citations?user=DCsYsa0AAAAJ&hl=en";

const publicationTopics = new Map([
  ["Is urban browning more than impervious expansion? Linking landscape-pattern reorganization to flood susceptibility in the Greater Bay Area", ["climate"]],
  ["Street-scale heat exposure mapping for urban cyclists: Integrating vision transformer-GAN with aggregated Strava cycling activity data", ["climate", "mobility", "health"]],
  ["Seeing prosperity, confronting crime: Infrastructure inequality and perceived wealth in Chinese cities", ["health"]],
  ["Mobility for whom? A systematic review of the equity and environmental justice consequences of transit-oriented development", ["climate", "mobility", "health"]],
  ["Perceived Safety and Crime Risk Across Day and Night Contexts in Shanghai", ["health"]],
  ["Can satellite LST capture cyclist heat risk? Street-view infrared inference reveals hidden thermal exposure along Melbourne’s cycling network", ["climate", "mobility", "health"]],
  ["Decoding the spatiotemporal cascade effects of compound heat-flood risks in a sinking coastal city: A GCN-LSTM based multi-scenario projection", ["climate", "health"]],
  ["Function over morphology: Understanding street environment and pedestrian flow in urban villages through UAV-based tracking", ["mobility"]],
  ["From planar proximity to room-level depth: Nonlinear capitalization of historic landscape visibility in dense urban districts", ["climate", "health"]],
  ["Green in isolation: An interpretable spatial machine learning approach to understanding green satisfaction disparities in segregated neighborhoods", ["climate", "health"]],
  ["From agglomeration to downgrading: Spatial differentiation and drivers of online and offline consumption downgrading in Chinese cities", ["health"]],
  ["Unveiling spatiotemporal mechanisms of urban traffic: Multi-scale determinants and explainable street-level dynamics of a graph neural network in Berlin", ["mobility"]],
  ["Sinking city: A multidimensional dataset for urban and land subsidence modelling based on satellite imagery in Jakarta, Indonesia (2016–2024)", ["climate"]],
  ["Street-level monitoring of urban tactile paving obstructions through visual-language models and street view imagery", ["mobility", "health"]],
  ["Artificial intelligence applications in urban extreme heat management: A systematic review of forecasting, monitoring, mitigation and decision support", ["climate", "health"]],
  ["From causes to consequences: Unpacking the fragmented logic of urban commuting research through LLM-assisted review", ["mobility", "health"]],
  ["One city, two heats: An LLM-enabled comparative analysis of heat perception, thermal environment, and health pathways in Beijing, China", ["climate", "health"]],
  ["Social media-driven multi-scale flood sensing: A systematic review of applications from global monitoring to community resilience", ["climate", "health"]],
  ["Paying lip service? An investigation into the spatial mismatch between younger and older adults’ streetscape perceptual preference and visitation behavior", ["mobility", "health"]],
  ["The digital economy enhances overall life satisfaction but reduces equity among vulnerable groups: Empirical evidence from 287 cities in China", ["health"]],
  ["Digital quality gradient and the burden of elderly depression: A spatial multi kernel SVR analysis of socio economically vulnerable groups in England", ["health"]],
  ["Rethinking urban shrinkage: An LLM-enhanced literature review of global landscapes and theoretical reconstruction of shrinking cities", ["health"]],
  ["Estimating road speed classes: Integrating OpenStreetMap and Street View imagery for missing data imputation", ["mobility"]],
  ["Scale-dependent environmental influences on urban green space sentiment: Integrating multimodal social media analysis and explainable spatial models", ["climate", "health"]],
  ["Intergenerational spatial differentiation in neighborhood renewal: How can we achieve spatial equity between the elderly and the young?", ["health"]],
  ["Marginalized but equal? An investigation of visible green equity disparities in marginalized residents' daily commutes and its potential green solutions", ["climate", "mobility", "health"]],
  ["Green disparities, happiness elusive: Decoding the spatial mismatch between green equity and the happiness from vulnerable perspectives", ["climate", "health"]],
  ["Leveraging large language models for tourism research based on 5D framework: A collaborative analysis of tourist sentiments and spatial features", ["mobility", "health"]],
  ["Plausible or misleading? Evaluating the adaption of the Place Pulse 2.0 dataset for predicting subjective perception in Chinese urban landscapes", ["health"]],
  ["Revealing the impact of urban spatial morphology on land surface temperature in plain and plateau cities using explainable machine learning", ["climate", "health"]],
  ["Towards equal neighborhood evolution? A longitudinal study of soundscape and visual evolution and housing value fluctuations in Shenzhen", ["climate", "health"]],
  ["Beyond built environment: Unveiling the interplay of streetscape perceptions and cycling behavior", ["mobility", "health"]],
  ["Destigmatizing urban villages by examining their attractiveness: Quantification evidence from Shenzhen", ["health"]],
  ["Deciphering urban bike-sharing patterns: An in-depth analysis of natural environment and visual quality in New York's Citi Bike system", ["climate", "mobility"]],
  ["Decoding vibrant neighborhoods: Disparities between formal neighborhoods and urban villages in eye-level perceptions and physical environment", ["climate", "health"]],
  ["Exploring the association between the settlement environment and residents' positive sentiments in urban villages and formal settlements in Shenzhen", ["climate", "health"]],
  ["Measuring streetscape perceptions from driveways and sidewalks to inform pedestrian-oriented street renewal in Düsseldorf", ["mobility", "health"]],
  ["Examining the role of innovative streets in enhancing urban mobility and livability for sustainable urban transition: A review", ["climate", "mobility", "health"]]
]);

function publicationTitle(article) {
  return article.querySelector(".publication-title")?.textContent.trim() || "";
}

function applyPublicationFilter(topic) {
  const publicationPage = document.querySelector(".publications-page");
  if (!publicationPage) return;

  publicationPage.querySelectorAll(".publication-list article").forEach((article) => {
    const topics = publicationTopics.get(publicationTitle(article)) || [];
    article.hidden = topic !== "all" && !topics.includes(topic);
  });
  publicationPage.querySelectorAll(".publication-year-group").forEach((group) => {
    group.hidden = !group.querySelector("article:not([hidden])");
  });
  publicationPage.querySelectorAll(".publication-filters button").forEach((button) => {
    const isActive = button.dataset.topic === topic;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

document.querySelectorAll(".publication-filters button").forEach((button) => {
  const topic = button.dataset.topic;
  button.addEventListener("click", () => applyPublicationFilter(topic));
});

const publications = [
  {
    id: "street-scale-cyclist-heat-exposure",
    date: "Jan 2027",
    onlineDate: "2026-10-20",
    thumbnail: {
      file: "melbourne-cycling-heat.webp",
      alt: "Two maps compare Melbourne cycling density in non-heatwave and heatwave conditions"
    },
    title: "Street-scale heat exposure mapping for urban cyclists: Integrating vision transformer-GAN with aggregated Strava cycling activity data",
    authors: "Jin Rui & Zhaowen Xu",
    journal: "Transportation Research Part A: Policy and Practice 215, 105317",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0965856426004581#abstracts",
    doi: "https://doi.org/10.1016/j.tra.2026.105317",
    pdf: ""
  },
  {
    id: "seeing-prosperity-crime",
    date: "Jan 2027",
    onlineDate: "2026-10-13",
    thumbnail: {
      file: "urban-prosperity-and-crime.webp",
      alt: "Graphical abstract comparing urban crime and perceived wealth in Chinese cities"
    },
    title: "Seeing prosperity, confronting crime: Infrastructure inequality and perceived wealth in Chinese cities",
    authors: "Ziwen He, Wenlin Zhao & Jin Rui",
    journal: "Land Use Policy 172, 108373",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0264837726004576#abstracts",
    doi: "https://doi.org/10.1016/j.landusepol.2026.108373",
    pdf: ""
  },
  {
    id: "tod-equity-review",
    date: "Dec 2026",
    title: "Mobility for whom? A systematic review of the equity and environmental justice consequences of transit-oriented development",
    authors: "Jin Rui, Zixuan Hu & Chenfan Cai",
    journal: "Journal of Urban Mobility 10, 100271",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S2667091726000889#abstracts",
    doi: "https://doi.org/10.1016/j.urbmob.2026.100271",
    pdf: ""
  },
  {
    id: "shanghai-day-night-safety",
    date: "Oct 2026",
    title: "Perceived Safety and Crime Risk Across Day and Night Contexts in Shanghai",
    authors: "Ziwen He, Chenfan Cai & Jin Rui",
    journal: "Journal of Geovisualization and Spatial Analysis 10, 48",
    abstractUrl: "https://link.springer.com/article/10.1007/s41651-026-00291-2#Abs1",
    doi: "https://doi.org/10.1007/s41651-026-00291-2",
    pdf: ""
  },
  {
    id: "urban-browning-flood-susceptibility",
    date: "Nov 2026",
    onlineDate: "2026-10-30",
    thumbnail: {
      file: "gba-flood-susceptibility-map.webp",
      alt: "Greater Bay Area flood susceptibility map and city-level susceptibility distributions"
    },
    title: "Is urban browning more than impervious expansion? Linking landscape-pattern reorganization to flood susceptibility in the Greater Bay Area",
    authors: "Jingyao Cui, Yichen Zhang, Jiquan Zhang, Jin Rui & Li Guo",
    journal: "Sustainable Cities and Society 152, 108059",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S2210670726009340#abstracts",
    doi: "https://doi.org/10.1016/j.scs.2026.108059",
    pdf: ""
  },
  {
    id: "melbourne-cyclist-heat",
    date: "Oct 2026",
    title: "Can satellite LST capture cyclist heat risk? Street-view infrared inference reveals hidden thermal exposure along Melbourne’s cycling network",
    authors: "Xiaoye Sun & Jin Rui",
    journal: "Sustainable Cities and Society 150, 107895",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S2210670726007791#abstracts",
    doi: "https://doi.org/10.1016/j.scs.2026.107895",
    pdf: ""
  },
  {
    id: "compound-heat-flood-cascades",
    date: "Oct 2026",
    title: "Decoding the spatiotemporal cascade effects of compound heat-flood risks in a sinking coastal city: A GCN-LSTM based multi-scenario projection",
    authors: "Weisong Sun, Ruiqiu Pang, Zahratu Shabrina & Jin Rui",
    journal: "Sustainable Cities and Society 150, 107871",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S2210670726007559#abstracts",
    doi: "https://doi.org/10.1016/j.scs.2026.107871",
    pdf: ""
  },
  {
    id: "function-over-morphology",
    date: "Aug 2026",
    title: "Function over morphology: Understanding street environment and pedestrian flow in urban villages through UAV-based tracking",
    authors: "Chenfan Cai, Wenlin Zhao, Zixuan Hu & Jin Rui",
    journal: "Computers, Environment and Urban Systems 130, 102506",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0198971526001080#abstracts",
    doi: "https://doi.org/10.1016/j.compenvurbsys.2026.102506",
    pdf: ""
  },
  {
    id: "historic-landscape-visibility",
    date: "Jan 2027",
    title: "From planar proximity to room-level depth: Nonlinear capitalization of historic landscape visibility in dense urban districts",
    authors: "Zuozheng Shi, Chenfan Cai, Wenlin Zhao & Jin Rui",
    journal: "Land Use Policy 172, 108293",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0264837726003777#abstracts",
    doi: "https://doi.org/10.1016/j.landusepol.2026.108293",
    pdf: ""
  },
  {
    id: "green-isolation",
    date: "Sep 2026",
    title: "Green in isolation: An interpretable spatial machine learning approach to understanding green satisfaction disparities in segregated neighborhoods",
    authors: "Jin Rui, Chenyu Shao & Xiayi Zhang",
    journal: "Habitat International 175, 103891",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0197397526001840#abstracts",
    doi: "https://doi.org/10.1016/j.habitatint.2026.103891",
    pdf: ""
  },
  {
    id: "consumption-downgrading",
    date: "Aug 2026",
    title: "From agglomeration to downgrading: Spatial differentiation and drivers of online and offline consumption downgrading in Chinese cities",
    authors: "Jin Rui & Zhaowen Xu",
    journal: "Land Use Policy 167, 108034",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0264837726001183#abstracts",
    doi: "https://doi.org/10.1016/j.landusepol.2026.108034",
    pdf: ""
  },
  {
    id: "berlin-traffic",
    date: "Jul 2026",
    title: "Unveiling spatiotemporal mechanisms of urban traffic: Multi-scale determinants and explainable street-level dynamics of a graph neural network in Berlin",
    authors: "Shiyu Tang, Jin Rui, Sven Lautenbach, Christina Ludwig, Sukanya Randhawa, Steffen Knoblauch & Alexander Zipf",
    journal: "Journal of Transport Geography 135, 104754",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0966692326002085#abstracts",
    doi: "https://doi.org/10.1016/j.jtrangeo.2026.104754",
    pdf: ""
  },
  {
    id: "sinking-city",
    date: "Jul 2026",
    title: "Sinking city: A multidimensional dataset for urban and land subsidence modelling based on satellite imagery in Jakarta, Indonesia (2016–2024)",
    authors: "Zahratu Shabrina, Fajrun Wahidil Muharram, Muhammad Asa, Dekka Dhirgantara Putra & Jin Rui",
    journal: "Data in Brief 67, 113048",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S2352340926005962#abstracts",
    doi: "https://doi.org/10.1016/j.dib.2026.113048",
    pdf: ""
  },
  {
    id: "tactile-paving",
    date: "Jun 2026",
    title: "Street-level monitoring of urban tactile paving obstructions through visual-language models and street view imagery",
    authors: "Hanbei Chen & Jin Rui",
    journal: "Environment and Planning B: Urban Analytics and City Science, OnlineFirst",
    abstractUrl: "https://journals.sagepub.com/doi/10.1177/23998083261462585",
    doi: "https://doi.org/10.1177/23998083261462585",
    pdf: "https://journals.sagepub.com/doi/pdf/10.1177/23998083261462585"
  },
  {
    id: "ai-urban-heat",
    date: "Jun 2026",
    title: "Artificial intelligence applications in urban extreme heat management: A systematic review of forecasting, monitoring, mitigation and decision support",
    authors: "Jin Rui, Zahratu Shabrina & Wenjing Gong",
    journal: "Environmental Impact Assessment Review 119, 108363",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0195925526000375#abstracts",
    doi: "https://doi.org/10.1016/j.eiar.2026.108363",
    pdf: ""
  },
  {
    id: "commuting-review",
    date: "Jun 2026",
    title: "From causes to consequences: Unpacking the fragmented logic of urban commuting research through LLM-assisted review",
    authors: "Jin Rui, Lei Qin & Chenfan Cai",
    journal: "Journal of Urban Mobility 9, 100230",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S2667091726000476#abstracts",
    doi: "https://doi.org/10.1016/j.urbmob.2026.100230",
    pdf: ""
  },
  {
    id: "one-city-two-heats",
    date: "Jun 2026",
    title: "One city, two heats: An LLM-enabled comparative analysis of heat perception, thermal environment, and health pathways in Beijing, China",
    authors: "Jiaqi Zhang, Weijing Wang, Jin Rui & Ziwen Sun",
    journal: "Sustainable Cities and Society 143, 107330",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S2210670726002179#abstracts",
    doi: "https://doi.org/10.1016/j.scs.2026.107330",
    pdf: ""
  },
  {
    id: "flood-sensing",
    date: "May 2026",
    title: "Social media-driven multi-scale flood sensing: A systematic review of applications from global monitoring to community resilience",
    authors: "Jin Rui & Wenjing Gong",
    journal: "Journal of Environmental Management 407, 129895",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0301479726013551#abstracts",
    doi: "https://doi.org/10.1016/j.jenvman.2026.129895",
    pdf: ""
  },
  {
    id: "paying-lip-service",
    date: "Apr 2026",
    title: "Paying lip service? An investigation into the spatial mismatch between younger and older adults’ streetscape perceptual preference and visitation behavior",
    authors: "Jin Rui & Wenjing Gong",
    journal: "Cities 171, 106750",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0264275125010534#abstracts",
    doi: "https://doi.org/10.1016/j.cities.2025.106750",
    pdf: ""
  },
  {
    id: "digital-economy",
    date: "Apr 2026",
    title: "The digital economy enhances overall life satisfaction but reduces equity among vulnerable groups: Empirical evidence from 287 cities in China",
    authors: "Jin Rui, Chenyu Shao, Lei Qin & Wenlin Zhao",
    journal: "Applied Geography 189, 103925",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0143622826000354#abstracts",
    doi: "https://doi.org/10.1016/j.apgeog.2026.103925",
    pdf: ""
  },
  {
    id: "digital-quality-gradient",
    date: "Aug 2026",
    title: "Digital quality gradient and the burden of elderly depression: A spatial multi kernel SVR analysis of socio economically vulnerable groups in England",
    authors: "Jin Rui, Yijing Li, Hector D. Menendez & Mariana Pinto da Costa",
    journal: "DIGITAL HEALTH 12, 1-17",
    abstractUrl: "https://journals.sagepub.com/doi/10.1177/20552076261465140",
    doi: "https://doi.org/10.1177/20552076261465140",
    pdf: ""
  },

  {
    id: "urban-shrinkage",
    date: "Apr 2026",
    title: "Rethinking urban shrinkage: An LLM-enhanced literature review of global landscapes and theoretical reconstruction of shrinking cities",
    authors: "Chenfan Cai, Zixuan Hu & Jin Rui",
    journal: "Cities 171, 106775",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0264275126000077#abstracts",
    doi: "https://doi.org/10.1016/j.cities.2026.106775",
    pdf: ""
  },
  {
    id: "road-speed-classes",
    date: "Apr 2026",
    title: "Estimating road speed classes: Integrating OpenStreetMap and Street View imagery for missing data imputation",
    authors: "Shiyu Tang, Sukanya Randhawa, Jin Rui, Christina Ludwig, Steffen Knoblauch, Charles Hatfield & Alexander Zipf",
    journal: "Computers, Environment and Urban Systems 125, 102392",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0198971525001450#abstracts",
    doi: "https://doi.org/10.1016/j.compenvurbsys.2025.102392",
    pdf: ""
  },
  {
    id: "green-space-sentiment",
    date: "Jan 2026",
    title: "Scale-dependent environmental influences on urban green space sentiment: Integrating multimodal social media analysis and explainable spatial models",
    authors: "Jiaqi Zhang, Jin Rui & Chenfan Cai",
    journal: "Journal of Environmental Management 397, 128293",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0301479725042690#abstracts",
    doi: "https://doi.org/10.1016/j.jenvman.2025.128293",
    pdf: ""
  },
  {
    id: "intergenerational-renewal",
    date: "Jan 2026",
    title: "Intergenerational spatial differentiation in neighborhood renewal: How can we achieve spatial equity between the elderly and the young?",
    authors: "Jin Rui & Chenfan Cai",
    journal: "Cities 168, 106410",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0264275125007115#abstracts",
    doi: "https://doi.org/10.1016/j.cities.2025.106410",
    pdf: ""
  },
  {
    id: "marginalized-but-equal",
    date: "Nov 2025",
    title: "Marginalized but equal? An investigation of visible green equity disparities in marginalized residents' daily commutes and its potential green solutions",
    authors: "Jin Rui",
    journal: "Habitat International 165, 103556",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0197397525002723#abstracts",
    doi: "https://doi.org/10.1016/j.habitatint.2025.103556",
    pdf: ""
  },
  {
    id: "green-disparities",
    date: "Aug 2025",
    title: "Green disparities, happiness elusive: Decoding the spatial mismatch between green equity and the happiness from vulnerable perspectives",
    authors: "Jin Rui",
    journal: "Cities 163, 106063",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0264275125003634#abstracts",
    doi: "https://doi.org/10.1016/j.cities.2025.106063",
    pdf: ""
  },
  {
    id: "tourism-llm",
    date: "Jun 2025",
    title: "Leveraging large language models for tourism research based on 5D framework: A collaborative analysis of tourist sentiments and spatial features",
    authors: "Jin Rui, Yuhan Xu, Chenfan Cai & Xiang Li",
    journal: "Tourism Management 108, 105115",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0261517724002346#abstracts",
    doi: "https://doi.org/10.1016/j.tourman.2024.105115",
    pdf: ""
  },
  {
    id: "place-pulse",
    date: "Mar 2025",
    title: "Plausible or misleading? Evaluating the adaption of the Place Pulse 2.0 dataset for predicting subjective perception in Chinese urban landscapes",
    authors: "Jin Rui & Chenfan Cai",
    journal: "Habitat International 157, 103333",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0197397525000499#abstracts",
    doi: "https://doi.org/10.1016/j.habitatint.2025.103333",
    pdf: ""
  },
  {
    id: "lst-morphology",
    date: "Jan 2025",
    title: "Revealing the impact of urban spatial morphology on land surface temperature in plain and plateau cities using explainable machine learning",
    authors: "Zi Wang, Rui Zhou, Jin Rui & Yang Yu",
    journal: "Sustainable Cities and Society 118, 106046",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S2210670724008680#abstracts",
    doi: "https://doi.org/10.1016/j.scs.2024.106046",
    pdf: ""
  },
  {
    id: "neighborhood-evolution",
    date: "Nov 2024",
    title: "Towards equal neighborhood evolution? A longitudinal study of soundscape and visual evolution and housing value fluctuations in Shenzhen",
    authors: "Jin Rui, Chenfan Cai & Yufei Wu",
    journal: "Journal of Environmental Management 370, 122829",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0301479724028159#abstracts",
    doi: "https://doi.org/10.1016/j.jenvman.2024.122829",
    pdf: ""
  },
  {
    id: "beyond-built-environment",
    date: "Aug 2024",
    title: "Beyond built environment: Unveiling the interplay of streetscape perceptions and cycling behavior",
    authors: "Jin Rui & Yuhan Xu",
    journal: "Sustainable Cities and Society 109, 105525",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S2210670724003512#abstracts",
    doi: "https://doi.org/10.1016/j.scs.2024.105525",
    pdf: ""
  },
  {
    id: "destigmatizing-urban-villages",
    date: "Jun 2024",
    title: "Destigmatizing urban villages by examining their attractiveness: Quantification evidence from Shenzhen",
    authors: "Jin Rui, Yuhan Xu & Xiang Li",
    journal: "Habitat International 150, 103120",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0197397524001206#abstracts",
    doi: "https://doi.org/10.1016/j.habitatint.2024.103120",
    pdf: ""
  },
  {
    id: "bike-sharing-patterns",
    date: "Feb 2024",
    title: "Deciphering urban bike-sharing patterns: An in-depth analysis of natural environment and visual quality in New York's Citi Bike system",
    authors: "Wenjing Gong, Jin Rui & Tianyu Li",
    journal: "Journal of Transport Geography 115, 103799",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0966692324000085#abstracts",
    doi: "https://doi.org/10.1016/j.jtrangeo.2024.103799",
    pdf: ""
  },
  {
    id: "vibrant-neighborhoods",
    date: "Feb 2024",
    title: "Decoding vibrant neighborhoods: Disparities between formal neighborhoods and urban villages in eye-level perceptions and physical environment",
    authors: "Jin Rui & Xiang Li",
    journal: "Sustainable Cities and Society 101, 105122",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S221067072300731X#abstracts",
    doi: "https://doi.org/10.1016/j.scs.2023.105122",
    pdf: ""
  },
  {
    id: "settlement-sentiments",
    date: "Nov 2023",
    title: "Exploring the association between the settlement environment and residents' positive sentiments in urban villages and formal settlements in Shenzhen",
    authors: "Jin Rui",
    journal: "Sustainable Cities and Society 98, 104851",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S2210670723004626#abstracts",
    doi: "https://doi.org/10.1016/j.scs.2023.104851",
    pdf: ""
  },
  {
    id: "streetscape-perceptions",
    date: "Oct 2023",
    title: "Measuring streetscape perceptions from driveways and sidewalks to inform pedestrian-oriented street renewal in Düsseldorf",
    authors: "Jin Rui",
    journal: "Cities 141, 104472",
    abstractUrl: "https://www.sciencedirect.com/science/article/pii/S0264275123002846#abstracts",
    doi: "https://doi.org/10.1016/j.cities.2023.104472",
    pdf: ""
  },
  {
    id: "innovative-streets",
    date: "Mar 2023",
    title: "Examining the role of innovative streets in enhancing urban mobility and livability for sustainable urban transition: A review",
    authors: "Jin Rui & Frank Othengrafen",
    journal: "Sustainability 15(7), 5709",
    abstractUrl: "https://www.mdpi.com/2071-1050/15/7/5709#html-abstract",
    doi: "https://doi.org/10.3390/su15075709",
    pdf: "https://www.mdpi.com/2071-1050/15/7/5709/pdf"
  }
];

function authorHtml(authors) {
  return authors.replaceAll("Jin Rui", `<a href="${scholarUrl}" target="_blank" rel="noreferrer">Jin Rui</a>`);
}

document.querySelectorAll(".research-interest-media").forEach((button) => {
  button.addEventListener("click", () => {
    const isZoomed = button.classList.toggle("is-zoomed");
    button.setAttribute("aria-pressed", String(isZoomed));
  });
});

const journeyVideo = document.querySelector("#academic-journey-video");
if (journeyVideo && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    journeyVideo.play().catch(() => {
      // Native controls remain available when autoplay is blocked.
    });
  }, { threshold: 0.4 });
  observer.observe(journeyVideo);
}

const projectVideos = document.querySelectorAll("#research-project-list video.project-banner");
const projectMotionToggle = document.querySelector(".project-motion-toggle");
if (projectMotionToggle && projectVideos.length) {
  let playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const visibleVideos = new Set();

  function updateProjectVideo(video) {
    if (playing && visibleVideos.has(video)) {
      video.play().catch(() => {
        // The play button can retry if the browser blocks autoplay.
      });
    } else {
      video.pause();
    }
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target: video, intersectionRatio }) => {
        if (intersectionRatio >= 0.25) visibleVideos.add(video);
        else visibleVideos.delete(video);
        updateProjectVideo(video);
      });
    }, { threshold: 0.25 });
    projectVideos.forEach(video => observer.observe(video));
  } else {
    projectVideos.forEach(video => visibleVideos.add(video));
  }

  function renderProjectVideos() {
    projectMotionToggle.textContent = playing ? "Pause animations" : "Play animations";
    projectVideos.forEach(updateProjectVideo);
  }

  projectMotionToggle.addEventListener("click", () => {
    playing = !playing;
    renderProjectVideos();
  });
  renderProjectVideos();
  projectMotionToggle.hidden = false;
}
