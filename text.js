/*
  Research Infrastructure Calculator: all text shown on the page
  ==============================================================

  Edit the text between the double quotes, save, and reload the page.

  - Keep the double quotes around each text, and the comma after it.
  - To put a double quote inside a text, write \" or use curly quotes (“ ”).
  - Words in {curly braces}, such as {years}, are filled in by the calculator.
    Keep them, but you can move them within the sentence.
  - The intro, the question hints, the rates intro and the notes may contain
    simple HTML, such as <a href="https://example.org">a link</a> or <strong>bold</strong>.
  - If the page shows a name in [square brackets], the text with that name is
    missing here. If the page shows nothing at all, a quote or comma is probably
    missing: the browser's developer console names the line.

  Prices and calculations are not in this file: they are in index.html.
*/
window.CALCULATOR_TEXT = {

  // Browser tab, search results and the top of the page
  page: {
    title: "Research Infrastructure Calculator",
    description: "Estimate a research project's infrastructure costs for a grant application: data storage, archiving, computing, a secure research environment, website hosting and research support.",
    intro: "Estimate a research project's infrastructure costs for a grant application: data storage, computing and research support. Answer the questions below and the estimate updates as you type.",
  },

  // Banners above the questions
  notices: {
    example: "Example values are filled in. Replace them with your project's numbers.",
    clearExample: "Clear example values",
    cleared: "All answers cleared.",
    undo: "Undo",
  },

  // Headings of the question panels
  headings: {
    project: "Project",
    data: "Data",
    computing: "Computing",
    services: "Services",
  },

  // The questions. "unit" is shown inside the answer box.
  questions: {
    years: {
      label: "Project duration",
      hint: "From the start to the end of the project.",
      unit: "years",
    },
    storage: {
      label: "Active research data",
      hint: "Data stored and worked on while the project runs.",
      unit: "TB",
    },
    retained: {
      label: "Data kept after the project",
      hint: "Data archived once the project ends, for example to meet funder or publication requirements.",
      unit: "TB",
    },
    retentionYears: {
      label: "Archiving period",
      hint: "How long that data is kept after the project ends. Ten years is a common requirement.",
      unit: "years",
    },
    cpu: {
      label: "CPU compute",
      hint: "Total core-hours on the computing cluster. One core running for one hour is one core-hour.",
      unit: "core-hours",
    },
    gpu: {
      label: "GPU compute",
      hint: "For AI and machine-learning work. One GPU running for one hour is one GPU-hour.",
      unit: "GPU-hours",
    },
    sensitive: {
      label: "Sensitive, confidential or personal data",
      hint: "If yes, the project needs the secure research environment for its full duration.",
    },
    website: {
      label: "Project website",
      hint: "Hosted for the full project duration.",
    },
    support: {
      label: "Research support",
      hint: "Hours of help from research support staff.",
      unit: "hours",
    },
  },

  // The two choices of the yes/no questions
  choices: {
    no: "No",
    yes: "Yes",
  },

  // Shown under an answer that is not a valid number
  errors: {
    number: "Enter a number of 0 or more.",
    price: "Enter a price of 0 or more.",
  },

  // The "Rates" panel, where visitors can change prices
  rates: {
    title: "Rates",
    subtitle: "Prices used for the estimate",
    changed: "Changed",
    intro: "Edit a price to see how it affects the total. Your changes are kept in this browser.",
    reset: "Restore default rates",
    storage: { label: "Storage", unit: "per TB per year" },
    archive: { label: "Data retention & archiving", unit: "per TB per year" },
    cpu:     { label: "CPU compute", unit: "per 1,000 core-hours" },
    gpu:     { label: "GPU compute", unit: "per 100 GPU-hours" },
    secure:  { label: "Secure research environment", unit: "per year" },
    hosting: { label: "Website hosting", unit: "per year" },
    support: { label: "Research support", unit: "per hour" },
  },

  clearAnswers: "Clear answers",

  // Notes at the bottom of the page. Add or remove lines to add or remove bullets.
  notes: {
    heading: "Please note",
    items: [
      "This calculator aims to give the most accurate possible estimate of infrastructure costs for grant applications. The services listed are indicative: their inclusion does not guarantee they are available at Tilburg University.",
      "Infrastructure costs are currently subject to significant market fluctuations, so treat the estimate as indicative; it may change over time. Actual costs can vary with hardware prices, cloud provider pricing, energy costs, licensing fees and other market conditions.",
      "Software license costs are not included. Coordinate these with your information manager.",
    ],
  },

  // The cost summary
  summary: {
    heading: "Estimated total",
    customRates: "Custom rates",
    withDuration: "{years}-year project. Indicative only; excludes software licenses.",   // {years}: the project duration, e.g. 4
    withoutDuration: "Indicative only; excludes software licenses.",
    needsDuration: "Enter the project duration to include storage, the secure environment and hosting.",
    copy: "Copy breakdown",
    copied: "Copied as a table. Paste it into a spreadsheet or an email.",
    copyManually: "Press Ctrl+C (or ⌘C) to copy the selected text.",
    copyBoxLabel: "Cost breakdown as text",   // read out by screen readers
    seeBreakdown: "See breakdown",            // link in the bar pinned to the bottom on phones
  },

  // How a number of years is written in the cost lines; {n} is the number
  duration: {
    one: "1 year",
    many: "{n} years",
  },

  // One line per cost in the summary.
  // "calc" explains the amount; "none" replaces it when the cost does not apply.
  // {tb}: terabytes, {hours}: hours, {years}: e.g. "4 years", {rate}: the price, e.g. "€150"
  costs: {
    storage: {
      name: "Storage",
      calc: "{tb} TB × {years} × {rate} per TB per year",
      none: "No active data entered",
    },
    archive: {
      name: "Data retention & archiving",
      calc: "{tb} TB × {years} × {rate} per TB per year",
      none: "No archived data entered",
    },
    cpu: {
      name: "Compute",
      calc: "{hours} core-hours × {rate} per 1,000",
      none: "No CPU compute entered",
    },
    gpu: {
      name: "GPU compute",
      calc: "{hours} GPU-hours × {rate} per 100",
      none: "No GPU compute entered",
    },
    secure: {
      name: "Secure research environment",
      calc: "{years} × {rate} per year",
      none: "Not needed: no sensitive data",
    },
    hosting: {
      name: "Website hosting",
      calc: "{years} × {rate} per year",
      none: "No website",
    },
    support: {
      name: "Research support",
      calc: "{hours} hours × {rate} per hour",
      none: "No support hours entered",
    },
  },

  // The table that "Copy breakdown" puts on the clipboard
  breakdown: {
    service: "Service",
    calculation: "Calculation",
    cost: "Cost (EUR)",
    total: "Total",
    footer: "Indicative estimate: actual costs may vary with market conditions. Software license costs are not included.",
  },
};
