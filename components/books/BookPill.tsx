interface BookPillProps {
  subscriptionRequired: boolean;
}

export default function BookPill({ subscriptionRequired }: BookPillProps) {
  if (!subscriptionRequired) return null;

  return <div className="book__pill">Premium</div>;
}