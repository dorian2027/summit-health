// Business details and outside links, kept in one place.
export const site = {
  name: "Summit Health",
  url: "https://www.summit-health.co.uk",
  address:
    "Summit Health Limited, 7–8 Britannia Business Park, Comet Way, Southend-on-Sea, SS2 6GE, United Kingdom.",
  // GoHighlevel
  formId: "rXOMLVK3vQ2uTlh81WfF",
  // Change to true once Dorian has approved the privacy page. Until then it only shows on previews.
  privacyApproved: false,
  socials: [
    { label: "Facebook group", icon: "facebook", href: "https://www.facebook.com/groups/704526503907131" },
    { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/summit__health/" },
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/dorian-soanes-6155b0262/" },
  ],
} as const;

export const showPrivacy = site.privacyApproved || process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
