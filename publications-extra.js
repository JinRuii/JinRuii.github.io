// Additional journal records and the shared publication listings.

const scholarAdditions = [
  {
    id: "green-space-uhi-xian",
    date: "Dec 2024",
    title: "The mitigating effect of green space's spatial and temporal patterns on the urban heat island in the context of urban densification: A case study of Xi'an",
    authors: "Zhaowen Xu & Jin Rui",
    journal: "Sustainable Cities and Society 117, 105974",
    abstract: "This study examines how green-space patterns and urban densification interact with urban heat-island conditions in Xi'an and identifies spatially differentiated implications for heat-mitigation planning.",
    doi: "https://doi.org/10.1016/j.scs.2024.105974",
    topics: ["climate", "health"]
  },
  {
    id: "street-greening-cycling",
    date: "Oct 2024",
    title: "Encouraging cycling through the improvement of streetscape perception: A bottom-up investigation into the relationship between street greening and bicycling volume",
    authors: "Qiao Zhang, Jin Rui & Yufei Wu",
    journal: "Applied Geography 171, 103388",
    abstract: "This study links streetscape greening and perception measures with cycling volume and highlights spatially heterogeneous, bottom-up strategies for bicycle-friendly street improvement.",
    doi: "https://doi.org/10.1016/j.apgeog.2024.103388",
    topics: ["climate", "mobility", "health"]
  },
  {
    id: "leisure-activity-segregation",
    date: "Mar 2025",
    title: "Revealing disparities and driving factors in leisure activity segregation of residents and tourists: A data-driven analysis of smart phone data",
    authors: "Xun Zhang, Jin Rui, Geyang Xia, Junyan Yang, Chenfan Cai & Wenjia Zhao",
    journal: "Applied Geography 176, 103513",
    abstract: "Using smartphone and POI data, this study examines spatiotemporal disparities in leisure-activity segregation between residents and tourists and identifies differentiated built-environment drivers.",
    doi: "https://doi.org/10.1016/j.apgeog.2025.103513",
    topics: ["mobility", "health"]
  },
  {
    id: "coexistence-urban-decay-crime",
    date: "Sep 2026",
    title: "Coexistence of urban decay and crime? Exploring the association of physical disorder and streetscape perceptions with crime density",
    authors: "Rongyi Sun, Linggui Liu, Jin Rui, Xiao Rong & Yuheng Tu",
    journal: "Applied Geography 194, 104125",
    abstract: "This study quantifies fine-grained physical disorder and multidimensional streetscape perceptions from street-view imagery and evaluates their nonlinear associations with crime density using spatially augmented explainable machine learning.",
    doi: "https://doi.org/10.1016/j.apgeog.2026.104125",
    topics: ["health"]
  },
  {
    id: "spatial-digital-coupling",
    date: "Aug 2026",
    title: "Unpacking spatial-digital coupling: nonlinear morphological association ranges and spatially heterogeneous built-environment relationships in Beijing",
    authors: "Zuozheng Shi, Senyang Yao, Jin Rui, Changran Li & Wen Ouyang",
    journal: "City and Environment Interactions, 100438",
    abstract: "This study examines spatial-digital coupling in Beijing using mobile-signalling and network-traffic data together with XGBoost, SHAP and geographically weighted modelling to reveal nonlinear thresholds and localized built-environment relationships.",
    doi: "https://doi.org/10.1016/j.cacint.2026.100438",
    topics: ["mobility"]
  },
  {
    id: "lhasa-street-temperature",
    date: "Nov 2026",
    onlineDate: "2026-11-13",
    title: "Seasonal characteristics and urban morphological drivers of street scale land surface temperature: Evidence from Lhasa on the Qinghai–Tibet Plateau, China",
    authors: "Zi Wang, Sibing Ji, Rui Zhou, Yang Yu & Jin Rui",
    journal: "Environment, Development and Sustainability",
    abstract: "This study combines Landsat observations with geographically weighted machine learning to examine how street form relates to land surface temperature in Lhasa across seasons. In summer, green-space aggregation was the strongest predictor, and cooling from vegetation strengthened above a fractional vegetation cover of 0.24. In winter, building height and density played a larger role. The findings support season-specific approaches to street design in high-altitude cities.",
    doi: "https://doi.org/10.1007/s10668-026-08305-1",
    topics: ["climate"],
    thumbnail: {
      file: "lhasa-street-temperature.webp",
      alt: "Summer and winter street-level land surface temperature maps for Lhasa"
    }
  },
  {
    id: "beijing-park-access",
    date: "Jan 2027",
    onlineDate: "2026-11-09",
    title: "Accessible parks, unequal represented environmental quality? Child- and older-adult-related park-use contexts in Beijing through multimodal social media data",
    authors: "Jiaqi Zhang, Jin Rui & Zhiqiang Wu",
    journal: "Applied Geography 198, 104246",
    abstract: "Using social media images and text alongside demographic and park data, this study compares green-space exposure and the environmental experiences represented in posts about children and older adults in Beijing. It examines parks within an 800-metre walking network around low-exposure communities and compares perceptions of accessibility, usability, attractiveness and safety. Attractiveness most strongly explained emotional responses in both age groups, and the relationships with greenness, amenities and park size were nonlinear.",
    doi: "https://doi.org/10.1016/j.apgeog.2026.104246",
    topics: ["climate", "health"],
    thumbnail: {
      file: "beijing-park-access.webp",
      alt: "Graphical abstract comparing park experiences for older adults and children in Beijing"
    }
  }
];

scholarAdditions.forEach(({ topics, ...item }) => {
  publicationTopics.set(item.title, topics);
  if (!publications.some((publication) => publication.id === item.id)) {
    publications.push(item);
  }
});

function publicationHtml(item, featured = false) {
  const titleTag = featured ? "h3" : "h4";
  const figureUrl = featured ? `/assets/publications/${item.thumbnail.file}` : "";
  const thumbnail = featured ? `
    <a class="publication-thumbnail" href="${figureUrl}" target="_blank" rel="noreferrer" title="Open figure in a new tab">
      <img src="${figureUrl}" alt="${item.thumbnail.alt}" loading="lazy" decoding="async">
    </a>` : "";
  const doi = featured ? "" : ` · <a href="${item.doi}" target="_blank" rel="noreferrer">${item.doi.replace("https://doi.org/", "")}</a>`;
  return `<article${featured ? ' class="publication-card"' : ""}>
    ${thumbnail}
    <div class="publication-details">
      <${titleTag} class="publication-title"><button type="button" data-publication="${item.id}">${item.title}</button></${titleTag}>
      <p class="publication-authors">${authorHtml(item.authors)}</p>
      <p class="publication-venue"><em>${item.journal}</em> · ${item.date}${doi}</p>
      <div class="publication-actions">
        <button type="button" data-publication="${item.id}">Abstract</button>
        <a href="${item.doi}" target="_blank" rel="noreferrer">Full text <span aria-hidden="true">↗︎</span></a>
      </div>
    </div>
  </article>`;
}

const recentResults = document.querySelector("#recent-publication-results");
if (recentResults) {
  recentResults.innerHTML = publications
    .filter((item) => item.thumbnail && item.onlineDate)
    .sort((a, b) => b.onlineDate.localeCompare(a.onlineDate))
    .slice(0, 5)
    .map((item) => publicationHtml(item, true))
    .join("");
}

const monthRank = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
function publicationYear(item) {
  return Number(item.date.match(/20\d{2}/)?.[0] || 0);
}
function publicationMonth(item) {
  return monthRank[item.date.slice(0, 3)] || 0;
}

const results = document.querySelector("#publication-results");
if (results) {
  const years = [...new Set(publications.map(publicationYear).filter(Boolean))].sort((a, b) => b - a);
  results.innerHTML = years.map((year) => {
    const papers = publications
      .filter((item) => publicationYear(item) === year)
      .sort((a, b) => publicationMonth(b) - publicationMonth(a) || (b.onlineDate || "").localeCompare(a.onlineDate || ""))
      .map((item) => publicationHtml(item))
      .join("");
    return `<section class="publication-year-group" aria-labelledby="publications-${year}">
      <h3 class="publication-year" id="publications-${year}">${year}</h3>
      <div class="publication-list">${papers}</div>
    </section>`;
  }).join("");

  document.querySelectorAll(".publication-filters button").forEach((button) => {
    const topic = button.dataset.topic;
    const count = publications.filter((item) => topic === "all" || publicationTopics.get(item.title)?.includes(topic)).length;
    button.querySelector("span").textContent = String(count);
  });
}

if (publicationTopics.size !== publications.length || new Set(publications.map((item) => item.id)).size !== publications.length) {
  console.warn("Publication alignment warning:", {
    topicCount: publicationTopics.size,
    publicationCount: publications.length
  });
}
