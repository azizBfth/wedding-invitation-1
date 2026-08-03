const events = [
  {
    time: "16:00",
    title: "Guest Arrival",
  },
  {
    time: "17:00",
    title: "Wedding Ceremony",
  },
  {
    time: "18:30",
    title: "Cocktail Reception",
  },
  {
    time: "20:00",
    title: "Dinner",
  },
  {
    time: "21:30",
    title: "First Dance",
  },
  {
    time: "22:00",
    title: "Party",
  },
];

export default function EventTimeline() {
  return (
    <div className="glass rounded-3xl p-10">
      <h3 className="mb-10 text-center text-3xl font-bold text-white">
        Wedding Schedule
      </h3>

      <div className="space-y-8">
        {events.map((event, index) => (
          <div
            key={index}
            className="flex items-center gap-6"
          >
            <div className="w-24 text-lg font-semibold text-amber-300">
              {event.time}
            </div>

            <div className="h-5 w-5 rounded-full bg-amber-300" />

            <div className="flex-1 border-b border-white/10 pb-3 text-lg text-gray-300">
              {event.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}