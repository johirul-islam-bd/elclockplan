/* ============================================================
   EWO dashboard settings, Microsoft sign-in edition
   Epyllion Group tenant, Files.SelectedOperations.Selected

   This file is YOURS. Dashboard updates replace index.html but never
   this file, so anything you set here survives every update.
   ============================================================ */
window.EWO_CONFIG = {

  /* Azure portal > App registrations > "Dashboard" > Overview >
     Application (client) ID. Required. */
  CLIENT_ID: "4e8f9920-a497-4a73-ad56-f08e85d659e0",

  /* Epyllion Group's Directory (tenant) ID. Only Epyllion accounts can sign in. */
  TENANT_ID: "09438fa4-a67e-4666-a9c2-fcc1c2252472",

  /* Must match a Redirect URI on the app registration EXACTLY. */
  REDIRECT_URI: "https://johirul-islam-bd.github.io/elclockplan/index.html",

  /* What the app asks for, as agreed with the admin. With
     Files.SelectedOperations.Selected the app can only reach the files
     (or folder) that were explicitly granted to it. */
  GRAPH_SCOPES: ["User.Read", "Files.SelectedOperations.Selected"],

  /* Whose OneDrive holds the files. */
  ONEDRIVE_OWNER: "bp1@epylliongroup.com",

  /* Where the two workbooks are, as paths from the OneDrive root. With these
     set, each file is fetched directly and the folder is never listed, which
     is what per-file grants allow. Keep the names exactly as in OneDrive. */
  EWO_FILE_PATH: "BUSINESS PLAN _ 01/ELC_Lock/ELC_LOCK_PLAN.xlsx",
  DELIVERY_FILE_PATH: "BUSINESS PLAN _ 01/ELC_Lock/FABRIC_DELIVERY.xlsx",

  /* Used only when EWO_FILE_PATH is empty: the folder is listed and files are
     picked by name. Needs a grant on the FOLDER (or Files.Read.All). */
  ONEDRIVE_FOLDER_PATH: "BUSINESS PLAN _ 01/ELC_Lock",
  EWO_FILE_PATTERN: "ELC_*LOCK_*PLAN",
  DELIVERY_FILE_PATTERN: "FABRIC_*DELIVERY",

   /* Not used in this setup. */
  ONEDRIVE_SHARE_URL: "",

  /* The OTT sheet in the fabric delivery workbook is the source of actual
     dates, so the ERP report endpoint is not called and its token is not
     published with this file. Fill this in only to fall back to the live
     report when that sheet is missing. */
  ERP_TNA_URL: "",
  ERP_TIMEOUT_SECONDS: 300,

  ERP_EVENT_ALIASES: {
    "Yarn Allocation":                          "Yarn InHouse  Start",
    "PP/TAG Sample fabric Delivery":            "PP/TAG Sample fabric Delivery",
    "Labdip Approval":                          "Labdip Approval",
    "Final Confirmation For Fabric Production": "Final Confirmation For Fabric Production",
    "Fabric Delivery start":                    "Fabric Delivery start",
    "Fabric Delivery complete":                 "Fabric Delivery complete",
    "PP/TAG sample approve":                    "PP/TAG sample approve",
    "PCD [Cutting Input]":                      "PCD [Cutting Input]",
    "Sewing trims inhouse":                     "Sewing trims inhouse",
    "Sewing Input":                             "Adjusted sew start",
    "Sewing Complete":                          "Adjusted sew end",
    "Gmt Receive From Wash [Start]":            "wash start",
    "Gmt Receive From Wash [Complete]":         "wash end",
    "Finishing Complete [pack]":                    "RFI"
  },

  /* How often, in seconds, an open page checks whether the files changed.
     The ERP calendar is re-read on the same beat. */
   /*overview, attention, timeline, capacity, ott, delivery, summary, orders*/
  USER_ACCESS: {
    "talktoj@epylliongroup.com": {
      tabs:   ["overview", "attention","timeline", "ott", "delivery", "summary", "orders"],
      buyers: ["M&S", "Carhartt"],
      teams:  ["M1"],
      units:  ["ESL"],
      label:  "M&S and Carhartt"
    },
    "ruwan@epylliongroup.com": {
      tabs:   ["attention","timeline","capacity", "ott", "orders"]
    },
     "ashique@epylliongroup.com": {
      tabs:   ["attention","timeline","capacity", "ott", "orders"]
    },
     "bp2@epylliongroup.com": {
      tabs:   ["attention","timeline","capacity", "ott","delivery", "orders"]
    },
     "bp3@epylliongroup.com": {
      tabs:   ["attention","timeline","capacity", "ott","delivery", "orders"]
    },
     "bp4@epylliongroup.com": {
      tabs:   ["attention","timeline","capacity", "ott", "orders"]
    },
     "r.mahmud@epylliongroup.com": {
      tabs:   ["attention","timeline","capacity", "ott", "orders"]
    },
     "rubel.cp@epylliongroup.com": {
      tabs:   ["attention","timeline","capacity", "ott", "orders"]
    },
     "zahidul.cp@epylliongroup.com": {
      tabs:   ["attention","timeline","capacity", "ott", "orders"]
    },
     "co1planning@epylliongroup.com": {
      tabs:   ["attention","timeline","capacity", "ott", "orders"]
    },
     "mozahidul@epylliongroup.com": {
      tabs:   ["attention","timeline","capacity", "ott", "orders"]
    },
     "zahidpmc@epylliongroup.com": {
      tabs:   ["attention","timeline","capacity", "ott", "orders"]
    },
     "shehabpmc@epylliongroup.com": {
      tabs:   ["attention","timeline","capacity", "ott", "orders"]
    }
  },

   POLL_SECONDS: 300

};
