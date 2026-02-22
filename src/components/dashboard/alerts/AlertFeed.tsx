import AlertCard, { AlertType } from "./AlertCard";

const alertsData: React.ComponentProps<typeof AlertCard>[] = [
  {
    type: "critical",
    category: "Stock Ageing",
    timeAgo: "2 hours ago",
    title: "₹4.2L of stock in your store has been unsold for >90 days",
    details: "18 models | Highest value: iPhone 16-128GB (₹1.2L, 89 days) | Action needed before month end to avoid quarter-end write-off risk",
    impact: "Potential working capital release: ₹4.2L",
    buttons: [
      { label: "View Stock", primary: true },
      { label: "Request Transfer" },
      { label: "Dismiss" },
    ],
  },
  {
    type: "warning",
    category: "Target",
    timeAgo: "5 hours ago",
    title: "Your MTD achievement is 61% with 9 days remaining — at risk of missing target",
    details: "Required daily run rate: ₹56K | Current run rate: ₹48K | Gap: ₹8K/day",
    buttons: [
      { label: "View Target Dashboard", primary: true },
      { label: "Ask Perceiva" },
      { label: "Dismiss" },
    ],
  },
  {
    type: "success",
    category: "Brand Target",
    timeAgo: "Yesterday",
    title: "Samsung monthly target achieved — 103%! You are now in Incentive Band 3.",
    buttons: [
      { label: "View Details", primary: true },
    ],
  },
  {
    type: "info",
    category: "AI Insight",
    timeAgo: "1 day ago",
    title: "Accessories sell-through rate is 8% lower than same period last year. Competitor promotion activity detected in your area may be a factor. Consider promotional pricing on accessories this week.",
    buttons: [
      { label: "Ask Perceiva More", primary: true },
      { label: "View Accessories Dashboard" },
    ],
  },
];

const AlertFeed = () => {
  return (
    <div className="space-y-4">
      {alertsData.map((alert, index) => (
        <AlertCard key={index} {...alert} />
      ))}
    </div>
  );
};

export default AlertFeed;
