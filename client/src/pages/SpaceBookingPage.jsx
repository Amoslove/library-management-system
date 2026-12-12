import { useState } from "react";

function SpaceBookingPage() {
  const [space, setSpace] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const booking = {
      space,
      date,
      startTime,
      endTime,
    };

    console.log("Booking details:", booking);

    alert("Booking details captured successfully!");
  };

  return (
    <div>
      <h1>Book a Library Space</h1>

      <form onSubmit={handleSubmit}>
        <label>Select Space</label>

        <select
          value={space}
          onChange={(e) => setSpace(e.target.value)}
          required
        >
          <option value="">Choose a space</option>
          <option value="Reading Room">Reading Room</option>
          <option value="Study Room">Study Room</option>
          <option value="Conference Room">Conference Room</option>
        </select>

        <label>Date</label>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <label>Start Time</label>

        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          required
        />

        <label>End Time</label>

        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          required
        />

        <button type="submit">Book Space</button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;
