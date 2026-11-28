const DEV_PROJECTS = [
  {
    name: "Zoho Inventory to WooCommerce Sync",
    featured: true,
    private: true,
    desc: "A WordPress plugin that keeps a WooCommerce store's products in step with Zoho Inventory, so the online store reflects what is in the stock system without manual updates.",
    features: [
      "Sync on a WP-Cron schedule, in real time via webhooks, or both",
      "Hourly, twice-daily or daily runs, with batch sizes of 10–200 items to suit the host",
      "Manual sync and pagination reset, with progress reporting by page",
      "Testing mode that limits syncs to a saved allow-list of Zoho item IDs",
      "Publish control from a custom Zoho field: published items go live, unpublished items are deleted from the site",
      "Featured image sync, with oversized originals downscaled (2048px by default, filterable)",
      "Multi-region Zoho support (US, EU, India, Australia, Japan) using OAuth credentials",
    ],
    stack: [
      "PHP",
      "WordPress",
      "WooCommerce",
      "Zoho Inventory API",
      "OAuth 2.0",
      "WP-Cron",
      "Webhooks",
    ],
    images: [], // add paths like "img/zoho-settings.png" once uploaded
  },
  {
    name: "Etch-A-Sketch",
    desc: "A browser-based drawing grid inspired by the classic toy. Built to practise DOM manipulation, event handling and dynamic styling.",
    stack: ["JavaScript", "HTML", "CSS"],
    note: "The Odin Project",
    source: "https://github.com/wolfSkullCave/etch-a-sketch",
    live: "https://wolfskullcave.github.io/etch-a-sketch/",
  },
  {
    name: "Tic-Tac-Toe",
    desc: "Starts as a console game and grows into a fully interactive DOM version, using factory functions and modular design.",
    stack: ["JavaScript", "Node.js", "HTML", "CSS"],
    source: "https://github.com/wolfSkullCave/tic-tac-toe-js",
    live: "https://wolfskullcave.github.io/tic-tac-toe-js/",
  },
  {
    name: "Weather App",
    desc: "Shows current weather and forecasts for locations worldwide, using data from the OpenWeatherMap API.",
    stack: ["JavaScript", "Node.js", "Express", "OpenWeatherMap API", "HTML", "CSS"],
    source: "https://github.com/wolfSkullCave/Weather",
    live: "https://wolfskullcave.github.io/Weather/",
  },
  {
    name: "Todo List",
    desc: "A modular todo app that demonstrates ES6+ JavaScript, DOM manipulation and Webpack bundling.",
    stack: ["JavaScript (ES6+)", "Webpack", "date-fns", "HTML", "CSS"],
    note: "The Odin Project",
    source: "https://github.com/wolfSkullCave/todo-list",
    live: "https://wolfskullcave.github.io/todo-list/",
  },
];

export default DEV_PROJECTS;
