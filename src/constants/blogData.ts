import { Blog, BlogTag } from "@/types/blog";
import reactQueryMerchant from "@/content/blogs/react-query-merchant.md";
import chiliOil from "@/content/blogs/chili-oil.md";
import m24Tbd1 from "@/content/blogs/m24-tbd-1.md";
import firstRiftboundYear from "@/content/blogs/first-riftbound-year.md";

export const blogs: Blog[] = [
  {
    title: "First Riftbound Year",
    subheader: `A year of Riftbound, from my first event to my first Regional Championship.`,
    tags: [BlogTag.RIFTBOUND],
    slug: "first-riftbound-year",
    createdOn: "2026-12-23",
    content: firstRiftboundYear,
  },
  {
    title: "I Became a React Query Merchant",
    subheader:
      "I'm begging you to stop using useEffect to manage all your network requests.",
    tags: [BlogTag.CODING],
    slug: "react-query-merchant",
    createdOn: "2025-12-04",
    content: reactQueryMerchant,
  },
  {
    title: "Pretty Decent Chili Oil",
    subheader: "A recipe for at least one person's favorite chili oil.",
    tags: [BlogTag.COOKING],
    slug: "chili-oil",
    createdOn: "2025-12-04",
    content: chiliOil,
  },
  {
    title: "M24:TBD - My Intro to Game Dev with Godot",
    subheader: "The start of my game developer journey with my partner.",
    tags: [BlogTag.CODING, BlogTag.GAMING],
    slug: "m24-tbd-1",
    createdOn: "2025-12-05",
    content: m24Tbd1,
  },
];
