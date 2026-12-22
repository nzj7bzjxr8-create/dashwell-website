/* ============================================================================
   Dashwell app catalog — data behind the home page popups and the contact
   form's app picker.

   ADDING AN APP TAKES TWO EDITS:
     1. Append one object below — this drives the home page popup and the
        contact form's app picker.
     2. Add one <a class="app-tile"> block to index.html — the tiles are real
        HTML links so the home page works for crawlers and without JavaScript.
   Keep the slug identical in both; home.js pairs them up by data-slug.

   Field reference
     slug        required  short id, also the deep-link anchor (#app=<slug>)
     name        required  display name
     icon        required  path to the app icon, relative to the site root
     tagline     optional  one short line under the name in the popup
     summary     required  1-2 sentences shown on the tile
     families    optional  ["money"] | ["music"] | ["utilities"]. Drives BOTH
                           the family filter and the coloured category badge
                           that leads each tile - see DASHWELL_FAMILY_LABELS.
     platforms   optional  any of "mac", "ipad", "iphone" -> platform filters
     chips       optional  platform labels shown after the category badge,
                           e.g. ["Mac", "iPad"]. Do not repeat the category
                           here - it is added automatically.
     description optional  array of paragraphs for the popup body
     highlights  optional  array of bullet strings for the popup body
     meta        optional  { version, since, ... } shown as small pills.
                           Deliberately has NO price field - this layout
                           does not display prices.
     shots       optional  [{ src, alt, caption }] screenshot rail.
                           Omit or leave empty and the rail is simply not
                           rendered - no placeholder, no empty gap.
                           New screenshots go in assets/shots/<slug>/.
     appStore    optional  App Store URL -> "View on App Store" button
     page        optional  existing detail page -> "Full details" button
   ========================================================================== */

/* Display label for each family, used by the category badge that leads every
   tile and popup. Adding a family? Add its label here and a `.cat-<key>` rule
   in home.css to give it a colour - without one it falls back to grey. */
window.DASHWELL_FAMILY_LABELS = {
  money: "Finance",
  music: "Music",
  utilities: "Utilities"
};

window.DASHWELL_CATALOG = [
  {
    slug: "findash",
    name: "Dashwell Portfolio Creator",
    icon: "assets/findash-icon.png",
    tagline: "Find what matters, faster — for complex Excel & CSV data",
    summary: "Easy dashboard creator for complex Excel & CSV data. Build portfolio and custom dashboards from any spreadsheet — track tax lots, dividends, inventories, and more.",
    families: ["money"],
    platforms: ["mac", "ipad"],
    chips: ["Mac", "iPad"],
    description: [
      "Import broker CSVs into Portfolio mode, or build Custom dashboards from any table. Optional API keys add delayed quotes.",
      "Your data stays on your Mac unless you turn on iCloud sync. No account, no subscription, no proprietary format."
    ],
    highlights: [
      "Portfolio dashboard with allocation and performance widgets",
      "Multi-broker CSV support",
      "Tax lot tracking",
      "Dividend and earnings event monitoring",
      "Custom dashboards and data spaces",
      "Smart columns, widgets, and attachments"
    ],
    meta: { platform: "macOS & iPad" },
    shots: [
      { src: "findash/assets/findash-port-dashboard-mac-full.png",
        alt: "Dashwell Portfolio Creator — Portfolio mode dashboard with allocation and performance widgets on macOS",
        caption: "Portfolio dashboard", w: 1280, h: 800 },
      { src: "findash/assets/findash-port-options-mac-full.png",
        alt: "Dashwell Portfolio Creator — Portfolio mode options monitor on macOS",
        caption: "Options monitor", w: 1280, h: 800 },
      { src: "findash/assets/findash-custom-dashboard-mac-full.png",
        alt: "Dashwell Portfolio Creator — Custom mode home inventory dashboard on macOS",
        caption: "Custom dashboards", w: 1280, h: 800 },
      { src: "findash/assets/findash-custom-attachments-mac-full.png",
        alt: "Dashwell Portfolio Creator — Custom mode attachments and receipts on macOS",
        caption: "Attachments & receipts", w: 1280, h: 800 },
      { src: "findash/assets/findash-ipad-p1.png",
        alt: "Dashwell Portfolio Creator running on iPad",
        caption: "On iPad", w: 750, h: 1000 }
    ],
    appStore: "https://apps.apple.com/app/findash-portfolio-tracker/id6759726608",
    page: "findash/"
  },

  {
    slug: "dashcsv",
    name: "DashCSV",
    icon: "assets/dashcsv-icon.png",
    tagline: "A modern portfolio management & financial dashboard",
    summary: "The established portfolio dashboard for Mac, iPad, and iPhone. Import broker CSVs, track tax lots, and monitor dividends and earnings under the DashCSV App Store brand.",
    families: ["money"],
    platforms: ["mac", "ipad", "iphone"],
    chips: ["Mac", "iPad", "iPhone"],
    description: [
      "DashCSV turns broker CSV exports into a portfolio dashboard on your Mac, iPad, or iPhone — no account to create and nothing uploaded.",
      "It shares its engine with Dashwell Portfolio Creator, includes Custom Modes for any CSV at no extra cost, and supports optional private iCloud sync across your devices."
    ],
    highlights: [
      "Portfolio dashboard on Mac, iPad & iPhone",
      "Multi-broker CSV support",
      "Tax lot tracking",
      "Dividend and earnings event monitoring",
      "Free Custom dashboards for any CSV",
      "Private and secure — data stays on your device"
    ],
    meta: { version: "5.0.12", platform: "Mac, iPad & iPhone" },
    shots: [
      { src: "assets/shots/dashcsv/dashcsv-dashboard-mac.png",
        alt: "DashCSV portfolio dashboard on Mac with allocation donut, performance report and top gainers and losers",
        caption: "Portfolio dashboard", w: 640, h: 400 },
      { src: "assets/shots/dashcsv/dashcsv-positions-mac.png",
        alt: "DashCSV positions table on Mac showing tax lots, market value and gain or loss per holding",
        caption: "Positions & tax lots", w: 640, h: 400 },
      { src: "assets/shots/dashcsv/dashcsv-options-monitor-mac.png",
        alt: "DashCSV options monitor on Mac listing option positions by expiry",
        caption: "Options monitor", w: 640, h: 400 },
      { src: "assets/shots/dashcsv/dashcsv-performance-report-mac.png",
        alt: "DashCSV performance analysis report on Mac with a per-holding performance chart",
        caption: "Performance reports", w: 640, h: 400 },
      { src: "assets/shots/dashcsv/dashcsv-dashboard-ipad.png",
        alt: "DashCSV portfolio dashboard on iPad showing summary, top movers, allocation chart and performance metrics",
        caption: "On iPad", w: 825, h: 1100 },
      { src: "assets/shots/dashcsv/dashcsv-dashboard-iphone.png",
        alt: "DashCSV portfolio dashboard on iPhone showing total value, day change and gain or loss",
        caption: "On iPhone", w: 460, h: 1000 },
      { src: "assets/shots/dashcsv/dashcsv-positions-iphone.png",
        alt: "DashCSV positions list on iPhone with account filter, actual or combined view and gain or loss per holding",
        caption: "Positions on iPhone", w: 460, h: 1000 },
      { src: "assets/shots/dashcsv/dashcsv-custom-iphone.png",
        alt: "DashCSV Custom Mode home inventory table on iPhone",
        caption: "Custom Modes on iPhone", w: 460, h: 1000 }
    ],
    appStore: "https://apps.apple.com/app/dashcsv/id6759270039",
    page: "dashcsv/"
  },

  {
    slug: "dashwell",
    name: "Dashwell",
    icon: "assets/dashwell-icon.png",
    tagline: "Your money assistant",
    summary: "Ready for iPhone Duo — Apple Pay and Wallet tracking on iPhone, plus portfolio, retirement planning (Roth, IRA distributions, options), banking, and custom dashboards, synced across your devices with iCloud.",
    families: ["money"],
    platforms: ["mac", "ipad", "iphone"],
    chips: ["Mac", "iPad", "iPhone"],
    description: [
      "Dashwell is ready for iPhone Duo: unfold for a full dual-pane workspace, fold for the familiar iPhone layout. Apple Pay and Wallet tracking on iPhone syncs with portfolio, banking, and custom dashboards across your devices.",
      "Retirement planning: Roth Conversion Planner, IRA Distribution Tracker (conversions, RMDs, funding shortfall), and Option Exercise Planner under Stocks → Planning. Educational estimates, not tax advice. Local-first and private by default — iCloud sync is yours, not ours."
    ],
    highlights: [
      "Ready for iPhone Duo",
      "Apple Pay & Wallet tracking on iPhone",
      "iCloud sync across Mac, iPad & iPhone",
      "Portfolio & stocks",
      "Retirement planning: Roth, IRA distributions, options",
      "Banking & budgets",
      "Custom dashboards",
      "Local-first, private by default"
    ],
    meta: { platform: "Mac, iPad & iPhone" },
    shots: [
      { src: "assets/shots/dashwell/dashwell-ira-tracker-mac.png",
        alt: "Dashwell IRA Distribution Tracker on Mac with sample data: Roth conversions and an RMD for 2026, and a funding card showing $6,721.95 still to set aside for the estimated tax",
        caption: "IRA Distribution Tracker", w: 1280, h: 800 },
      { src: "assets/shots/dashwell/dashwell-ira-widget-mac.png",
        alt: "Dashwell Stocks dashboard on Mac with the Roth Break-Even and IRA Distributions widgets beside a portfolio summary of Taxable, IRA, Roth and 401(k) accounts",
        caption: "Roth and IRA widgets on your dashboard", w: 1280, h: 800 },
      { src: "assets/shots/dashwell/dashwell-ira-tracker-duo-unfolded.png",
        alt: "Dashwell IRA Distribution Tracker open on an unfolded iPhone Duo over the Stocks dashboard",
        caption: "IRA Tracker on iPhone Duo unfolded", w: 958, h: 674 },
      { src: "assets/shots/dashwell/dashwell-roth-planner-iphone.png",
        alt: "Dashwell Roth Conversion Planner on iPhone, prefilled from IRA and 401(k) balances, showing an 18.3% break-even tax rate",
        caption: "Roth planner on iPhone", w: 740, h: 1608 },
      { src: "assets/shots/dashwell/dashwell-ira-tracker-iphone.png",
        alt: "Dashwell IRA Distribution Tracker on iPhone showing 2026 conversions, RMDs and the estimated tax still to cover",
        caption: "IRA Tracker on iPhone", w: 740, h: 1608 },
      { src: "assets/shots/dashwell/dashwell-duo-unfolded.png",
        alt: "Dashwell on unfolded iPhone Duo showing Spend by Category beside the Apple Card register",
        caption: "iPhone Duo unfolded", w: 479, h: 337 },
      { src: "assets/shots/dashwell/dashwell-dashboard-iphone-duo.png",
        alt: "Dashwell bank dashboard on iPhone Duo with this month's spend by category",
        caption: "Dashboard on iPhone Duo", w: 329, h: 479 },
      { src: "assets/shots/dashwell/dashwell-drilldown-iphone-duo.png",
        alt: "Dashwell on iPhone Duo with Spend by Category above Apple Card transactions",
        caption: "See transactions behind a number", w: 337, h: 479 },
      { src: "assets/shots/dashwell/dashwell-portfolio-mac.png",
        alt: "Dashwell portfolio dashboard on Mac with allocation donut, spend by category and recent entries",
        caption: "Portfolio dashboard", w: 640, h: 400 },
      { src: "assets/shots/dashwell/dashwell-roth-planner-mac.png",
        alt: "Dashwell Roth Conversion Planner on Mac showing a 19.9% break-even tax rate, with converting coming out ahead, and a dollar breakdown",
        caption: "Roth Conversion Planner", w: 640, h: 400 },
      { src: "assets/shots/dashwell/dashwell-roth-chart-mac.png",
        alt: "Dashwell chart of how the Roth break-even tax rate changes over years for each way of paying the conversion tax",
        caption: "Break-even chart", w: 640, h: 400 },
      { src: "assets/shots/dashwell/dashwell-roth-scenarios-mac.png",
        alt: "Three saved Roth conversion scenarios in Dashwell compared side by side, one pinned to the dashboard",
        caption: "Saved scenarios", w: 640, h: 400 },
      { src: "assets/shots/dashwell/dashwell-roth-widget-mac.png",
        alt: "Dashwell Portfolio dashboard on Mac with the Roth Break-Even widget next to portfolio summary, performance and allocation widgets",
        caption: "Roth Break-Even widget", w: 640, h: 400 },
      { src: "assets/shots/dashwell/dashwell-options-planner-mac.png",
        alt: "Dashwell Option Exercise Planner on Mac with $20,000 needed for taxes, expiring long calls by month, and a November plan that sells 10 of 18 contracts for $143 of realized gain",
        caption: "Option Exercise Planner", w: 640, h: 400 },
      { src: "assets/shots/dashwell/dashwell-options-sell-mac.png",
        alt: "Dashwell option plan listing which calls to sell for taxes, losses first, a cash move between taxable accounts, and the calls left to exercise",
        caption: "Sell and exercise plan", w: 640, h: 400 },
      { src: "assets/shots/dashwell/dashwell-options-accounts-mac.png",
        alt: "Dashwell option exercise cost checked against each account's cash and money-market funds, with both accounts covered, and exercise cost by option",
        caption: "Cash check by account", w: 640, h: 400 },
      { src: "assets/shots/dashwell/dashwell-options-widget-mac.png",
        alt: "Dashwell Portfolio dashboard on Mac with the Option Exercise Planner widget next to portfolio allocation and events widgets",
        caption: "Option Exercise Planner widget", w: 640, h: 400 },
      { src: "assets/shots/dashwell/dashwell-banking-mac.png",
        alt: "Dashwell banking dashboard on Mac showing spend by category, budget versus actual and recent transactions",
        caption: "Banking & budgets", w: 640, h: 400 },
      { src: "assets/shots/dashwell/dashwell-banking-light-mac.png",
        alt: "The same Dashwell banking dashboard on Mac in light appearance",
        caption: "Light appearance", w: 640, h: 400 },
      { src: "assets/shots/dashwell/dashwell-home-inventory-mac.png",
        alt: "Dashwell custom home inventory dashboard on Mac as a sortable data table",
        caption: "Custom dashboards", w: 640, h: 400 },
      { src: "assets/shots/dashwell/dashwell-attachments-mac.png",
        alt: "Dashwell showing a scanned receipt attached to a home inventory row on Mac",
        caption: "Attachments & receipts", w: 640, h: 400 },
      { src: "assets/shots/dashwell/dashwell-portfolio-ipad.png",
        alt: "Dashwell portfolio dashboard on iPad with budget versus actual and spend by category widgets",
        caption: "On iPad", w: 400, h: 534 },
      { src: "assets/shots/dashwell/dashwell-dashboard-iphone.png",
        alt: "Dashwell bank dashboard on iPhone showing this month's spend by category",
        caption: "On iPhone", w: 370, h: 800 },
      { src: "assets/shots/dashwell/dashwell-register-iphone.png",
        alt: "Dashwell transaction register on iPhone listing categorised credit card transactions",
        caption: "Transaction register", w: 370, h: 800 }
    ],
    appStore: "https://apps.apple.com/us/search?term=Dashwell%20Your%20Money%20Assistant",
    page: "dashwell/"
  },

  {
    slug: "sheetstand",
    name: "SheetStand",
    icon: "assets/sheetstand-icon.png",
    tagline: "Sheet music library & practice stand",
    summary: "Local-first PDF sheet-music library and practice stand — organize your scores, then play along with Apple Music or a recording, a metronome, and a MIDI keyboard.",
    families: ["music"],
    platforms: ["ipad", "mac", "iphone"],
    chips: ["iPad", "Mac", "iPhone"],
    description: [
      "Copy your PDF sheet music in, organize by title and composer, and play full-screen at the piano.",
      "Version 2.1 adds Apple Music and recording backing tracks beside your score, plus a metronome, practice speed, and MIDI keyboard play-along. Your scores live in your own iCloud Drive, not on our server."
    ],
    highlights: [
      "Apple Music backing tracks",
      "Trim a recording into a backing",
      "Metronome on the audio clock",
      "Practice speed 0.5×–1.5×",
      "MIDI keyboard play-along",
      "Your iCloud Drive, not our server"
    ],
    meta: { version: "2.1", platform: "iPad-first · Mac & iPhone" },
    shots: [
      { src: "assets/shots/sheetstand/sheetstand-apple-music-ipad.png",
        alt: "SheetStand on iPad with the Apple Music picker open over a score, showing Import and Link for library tracks",
        caption: "Apple Music backing", w: 400, h: 534 },
      { src: "assets/shots/sheetstand/sheetstand-backing-track-ipad.png",
        alt: "SheetStand performance view on iPad with an attached backing track and play controls beside the score",
        caption: "Attached backing track", w: 400, h: 534 },
      { src: "assets/shots/sheetstand/sheetstand-trim-backing-ipad.png",
        alt: "SheetStand Trim Backing sheet on iPad for keeping only the part of a recording you play along with",
        caption: "Trim a recording", w: 400, h: 534 },
      { src: "assets/shots/sheetstand/sheetstand-score-reference-ipad.png",
        alt: "SheetStand on iPad showing Canon in D beside a circle of fifths reference",
        caption: "Theory beside the score", w: 400, h: 534 },
      { src: "assets/shots/sheetstand/sheetstand-score-library-ipad.png",
        alt: "SheetStand library on iPad listing scores with titles and composers read from the page",
        caption: "Your score library", w: 400, h: 534 },
      { src: "assets/shots/sheetstand/sheetstand-record-app-audio-mac.png",
        alt: "SheetStand on Mac with the Record App Audio sheet for capturing another app’s sound as a backing track",
        caption: "Record app audio (Mac)", w: 640, h: 400 },
      { src: "assets/shots/sheetstand/sheetstand-home-ipad.png",
        alt: "SheetStand home on iPad with the library browsable by genre, composer, artist and key",
        caption: "Library home", w: 400, h: 534 },
      { src: "assets/shots/sheetstand/sheetstand-performance-view-ipad.png",
        alt: "SheetStand full-screen performance view on iPad showing a piano score",
        caption: "Full-screen performance", w: 400, h: 534 },
      { src: "assets/shots/sheetstand/sheetstand-metronome-midi-ipad.png",
        alt: "SheetStand on iPad with the performance panel open showing metronome tempo and MIDI settings",
        caption: "Metronome & MIDI", w: 400, h: 534 },
      { src: "assets/shots/sheetstand/sheetstand-home-mac.png",
        alt: "SheetStand home on Mac with library filters and recently played pieces",
        caption: "On Mac", w: 640, h: 400 },
      { src: "assets/shots/sheetstand/sheetstand-home-iphone.png",
        alt: "SheetStand home on iPhone with the library browsable by genre and composer",
        caption: "On iPhone", w: 370, h: 800 },
      { src: "assets/shots/sheetstand/sheetstand-score-iphone.png",
        alt: "SheetStand playing a piano score on iPhone with speed and page controls",
        caption: "Playing on iPhone", w: 370, h: 800 }
    ],
    appStore: "https://apps.apple.com/app/sheetstand-your-score-library/id6796785020",
    page: "sheetstand/"
  },

  {
    slug: "formatstand",
    name: "FormatStand",
    icon: "assets/formatstand-icon.png",
    tagline: "Batch audio converter for Mac",
    summary: "Local-first batch audio converter for Mac. Drop folders of FLAC, MP3, and more — convert to AAC, ALAC, AIFF, or WAV while keeping tags and artwork.",
    families: ["music"],
    platforms: ["mac"],
    chips: ["Mac"],
    description: [
      "Drop a folder of music, convert to the format you want, and keep tags and artwork — no accounts, no uploads.",
      "Everything runs on your Mac, offline."
    ],
    highlights: [
      "Batch convert whole folders",
      "Keep tags & artwork",
      "Split CUE albums",
      "Extract audio from video",
      "Local-first, works offline"
    ],
    meta: { platform: "macOS" },
    shots: [
      { src: "assets/shots/formatstand/formatstand-convert-folder-mac.png",
        alt: "FormatStand on Mac converting a whole folder of audio files at once",
        caption: "Convert a whole folder", w: 640, h: 400 },
      { src: "assets/shots/formatstand/formatstand-rename-from-tags-mac.png",
        alt: "FormatStand on Mac renaming output files from their tags using a filename template",
        caption: "Rename from tags", w: 640, h: 400 },
      { src: "assets/shots/formatstand/formatstand-originals-safe-mac.png",
        alt: "FormatStand on Mac showing already-converted files skipped so originals are never overwritten",
        caption: "Originals stay safe", w: 640, h: 400 },
      { src: "assets/shots/formatstand/formatstand-built-in-guide-mac.png",
        alt: "The FormatStand help guide open on Mac",
        caption: "The guide is built in", w: 640, h: 400 }
    ],
    appStore: "https://apps.apple.com/app/formatstand-audio-converter/id6805688145",
    page: "formatstand/"
  },

  {
    slug: "dawnwell",
    name: "Dawnwell",
    icon: "assets/dawnwell-icon.png",
    tagline: "Startup manager for Mac",
    summary: "Manage what starts after you log in — delayed, one at a time, hidden or shown — to help minimize startup conflicts and false permission prompts.",
    families: ["utilities"],
    platforms: ["mac"],
    chips: ["Mac"],
    description: [
      "Dawnwell is a Mac utility from Dashwell LLC. It starts the apps you choose after login settles: delayed, one at a time, and hidden or shown per app.",
      "Why it helps: when a dozen apps start in the same few seconds, macOS can show false permission prompts for apps that already have access, login turns sluggish, and windows pop up everywhere. Dawnwell waits, then opens your list in order, for a calmer, more productive start. Local-first, no account, no subscription."
    ],
    highlights: [
      "Helps minimize false permission prompts at login",
      "Delayed, one-at-a-time startup list, Hidden or Shown per app",
      "See what started at login, with one-click Add",
      "Startup progress panel and Test Run without restarting",
      "Backups with export, import and guided restore",
      "Free to try; a one-time unlock starts every app — no subscription"
    ],
    meta: { platform: "macOS" },
    shots: [
      { src: "assets/shots/dawnwell/dawnwell-startup-list-mac.png",
        alt: "Dawnwell on Mac showing the startup list, each app set to Hidden or Shown, and the wait after login",
        caption: "Calm logins, one app at a time", w: 1280, h: 800 },
      { src: "assets/shots/dawnwell/dawnwell-progress-panel-mac.png",
        alt: "Dawnwell's startup progress panel showing the next app to open and the time left",
        caption: "Know when startup is done", w: 1280, h: 800 },
      { src: "assets/shots/dawnwell/dawnwell-started-at-login-mac.png",
        alt: "Dawnwell listing the apps that started at this login, with Add buttons",
        caption: "See what started at login", w: 1280, h: 800 },
      { src: "assets/shots/dawnwell/dawnwell-test-run-mac.png",
        alt: "A Dawnwell Test Run result with every app opened in order and hidden apps confirmed hidden",
        caption: "Test it without restarting", w: 1280, h: 800 },
      { src: "assets/shots/dawnwell/dawnwell-backups-mac.png",
        alt: "Dawnwell's backups, including the automatic Before Dawnwell record",
        caption: "Back up and restore your setup", w: 1280, h: 800 }
    ],
    appStore: "https://apps.apple.com/app/dawnwell-startup-manager/id6841547312",
    page: "dawnwell/"
  },

  {
    slug: "namewell",
    name: "Namewell",
    icon: "assets/namewell-icon.png",
    tagline: "Batch file renamer for iPhone, iPad and Mac",
    summary: "Rename a whole folder in one go, see every new name first, catch clashing names before they happen and undo any rename.",
    families: ["utilities"],
    platforms: ["mac", "ipad", "iphone"],
    chips: ["iPhone · iPad · Mac"],
    description: [
      "Namewell is a new utility from Dashwell LLC that renames many files at once: photos from a trip, scans, invoices, downloads. Stack up simple rules and see every new name before anything changes.",
      "Why it helps: renaming by hand is slow and error-prone, and most batch renamers change files first and let you find the damage later. Namewell stops when two names would clash, writes every batch down before it runs, and can undo any rename. No account, no internet access, no subscription."
    ],
    highlights: [
      "Live preview of every new name, changes highlighted",
      "Ten kinds of rules: replace, regex, add, remove, case, numbers, dates, tokens, lists, extensions",
      "Clashing or taken names caught before anything changes",
      "Undo right away or later from Rename History",
      "Built-in and saved presets, shareable as a file",
      "Free to try; a one-time purchase renames any number of files — no subscription"
    ],
    meta: { platform: "iOS · iPadOS · macOS" },
    shots: [
      { src: "assets/shots/namewell/namewell-preview-mac.png",
        alt: "Namewell on Mac with the rule stack on the left and every file's current and new name side by side",
        caption: "Every new name, side by side", w: 1280, h: 874 },
      { src: "assets/shots/namewell/namewell-preview-ipad.png",
        alt: "Namewell on iPad renaming trip photos to the date and a number, with every new name shown before renaming",
        caption: "See every new name first", w: 825, h: 1100 },
      { src: "assets/shots/namewell/namewell-problems-iphone.png",
        alt: "Namewell on iPhone showing two scans that would get the same name, marked in red",
        caption: "Problems caught first", w: 460, h: 1000 },
      { src: "assets/shots/namewell/namewell-history-iphone.png",
        alt: "Namewell's Rename History on iPhone with an Undo button for each rename",
        caption: "Undo any rename", w: 460, h: 1000 }
    ],
    appStore: "https://apps.apple.com/app/namewell-batch-file-renamer/id6846821375",
    page: "namewell/"
  },

  {
    slug: "tidywell",
    name: "Tidywell",
    icon: "assets/tidywell-icon.png",
    tagline: "Contact cleaner for iPhone and iPad",
    summary: "Find duplicate contacts, even ones that aren't exact, tidy messy details and see every change first. A backup is saved before anything changes, and every change can be undone.",
    families: ["utilities"],
    platforms: ["mac", "ipad", "iphone"],
    chips: ["iPhone · iPad", "Mac coming soon"],
    description: [
      "Tidywell is a new utility from Dashwell LLC that cleans up the address book already on your iPhone, iPad or Mac. It finds the same person across iCloud, Google, Exchange and other accounts, explains why the cards match, and shows the merged card before anything changes.",
      "Why it helps: duplicates and half-finished cards pile up as accounts sync, and most contact cleaners merge first and let you find what went missing later. Tidywell saves a backup of every card first and can undo any change. Your contacts never leave your device: no account, no internet access, no subscription."
    ],
    highlights: [
      "Duplicates found by nickname, name order, small typos and any phone format, each with its reasons",
      "Field-by-field preview of the merged card, with nothing dropped",
      "Contacts Checkup: one score and everything that needs attention",
      "Fix-ups for phone formats, names and spaces, saved as Presets",
      "A backup before every change, and undo from History",
      "Free to try; a one-time purchase removes the limit — no subscription"
    ],
    meta: { platform: "iOS · iPadOS · Mac coming soon" },
    shots: [
      { src: "assets/shots/tidywell/tidywell-duplicates-mac.png",
        alt: "Tidywell on Mac with duplicate groups and their reasons on the left and a preview of the merged card on the right",
        caption: "Every duplicate, with its reasons", w: 1280, h: 875 },
      { src: "assets/shots/tidywell/tidywell-fixups-ipad.png",
        alt: "Tidywell on iPad with fix-up rules above a preview of every card that would change",
        caption: "Tidy everything at once", w: 825, h: 1100 },
      { src: "assets/shots/tidywell/tidywell-merge-iphone.png",
        alt: "Tidywell on iPhone showing three Elizabeth Taylor cards and the merged card they would become",
        caption: "See the merged card first", w: 460, h: 1000 },
      { src: "assets/shots/tidywell/tidywell-backup-iphone.png",
        alt: "Tidywell's Backup and Export screen on iPhone with backup, restore, export and import",
        caption: "Backed up and undoable", w: 460, h: 1000 }
    ],
    appStore: "https://apps.apple.com/app/tidywell-contact-cleaner/id6847219864",
    page: "tidywell/"
  }
];
