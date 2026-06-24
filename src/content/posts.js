export const posts = [
  {
    slug: "procure-to-pay-p2p",
    title: "Procure to Pay (p2p)",
    date: "2020-06-30",
    image: "/images/blog1.jpg",
    excerpt:
      "An overview of the procure-to-pay process, from identifying a need through to vendor payment and how each internal team contributes.",
    content: [
      "All organisations have requirements for buying goods and services for internal usage. The process of deciding what to purchase, selecting a suitable supplier, and the final payment method is known as p2p (procure to pay).",
      "Procure to pay commences with a need to buy something and ends once the payment has been made. For the effectiveness of the p2p process, each team involved — Procurement, Sourcing and Purchasing, Receiving, Vendor Master, Accounts Payable and Payment Processing — should understand the entire flow.",
      "The p2p process connects procurement and the wider supply chain through goods receipt and finally to payment issued to the vendor. A clear, well-documented p2p model reduces errors, improves spend visibility and supports stronger supplier relationships."
    ]
  },
  {
    slug: "does-software-application-solve-sarbanes-oxley-compliance-issues",
    title: "Does Software Application Solve Sarbanes Oxley Compliance Issues?",
    date: "2020-06-23",
    image: "/images/blog2.jpg",
    excerpt:
      "A practical view on whether software alone can solve Sarbanes Oxley compliance obligations and where processes still matter.",
    content: [
      "Sarbanes Oxley software application has been developed to help organisations understand the legislation and record financial reports in line with the Act.",
      "It can provide guides, presentations, checklists and workflow support, but software by itself is not the entire answer. Compliance also depends on governance, internal controls, accountability and disciplined execution.",
      "The strongest compliance outcomes come from combining useful tools with good policy design, staff capability, oversight and consistent record keeping."
    ]
  }
];

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}
