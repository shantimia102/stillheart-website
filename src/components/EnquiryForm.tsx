import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

type AvailabilitySlot = {
  day: string;
  from: string;
  to: string;
};

const EnquiryForm = () => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
    sessionType: "",
  });

  // Honeypot for spam protection
  const [honeypot, setHoneypot] = useState("");

  const [timezone, setTimezone] = useState("");
  const [otherTimezone, setOtherTimezone] = useState("");

  const [availability, setAvailability] = useState<AvailabilitySlot[]>([
    { day: "", from: "", to: "" },
  ]);

  const daysOptions = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const sessionTypes = [
    "Individual",
    "Couples",
    "Therapy Plus (50 min session + 20 min guided practice)",
  ];

  const timezones = [
    "Australia/Sydney (AEDT/AEST)",
    "Australia/Melbourne (AEDT/AEST)",
    "Australia/Brisbane (AEST)",
    "Australia/Adelaide (ACDT/ACST)",
    "Australia/Perth (AWST)",
    "Australia/Hobart (AEDT/AEST)",
    "Other (please specify)",
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const updateSlot = (
    index: number,
    field: keyof AvailabilitySlot,
    value: string
  ) => {
    const updated = [...availability];
    updated[index][field] = value;
    setAvailability(updated);
  };

  const addSlot = () => {
    setAvailability([...availability, { day: "", from: "", to: "" }]);
  };

  const removeSlot = (index: number) => {
    const updated = availability.filter((_, i) => i !== index);
    setAvailability(updated.length ? updated : [{ day: "", from: "", to: "" }]);
  };

  const formatAvailabilityForEmail = () => {
    return availability
      .filter((slot) => slot.day && slot.from && slot.to)
      .map(
        (slot) =>
          `- ${slot.day}: ${slot.from} – ${slot.to}`
      )
      .join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check honeypot - if filled, it's spam
  if (honeypot) {
    toast({
      title: "Error",
      description: "There was an issue submitting your form. Please try again.",
      variant: "destructive",
    });
    return;
  }
    const finalTimezone =
      timezone === "Other (please specify)" ? otherTimezone : timezone;

    const availabilityText = formatAvailabilityForEmail() || "Not specified";

    const mailtoLink = `mailto:cara@stillheart.space?subject=Session Enquiry from ${formData.firstName} ${formData.lastName}&body=${encodeURIComponent(
      `Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Session Type: ${formData.sessionType}

Time zone: ${finalTimezone}

Availability (client local time):
${availabilityText}

Message:
${formData.message}`
    )}`;

    window.location.href = mailtoLink;

    toast({
      title: "Opening email client…",
      description:
        "Your enquiry will be sent via your default email application. I will be in touch if I am able to accommodate one of these times.",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Hidden honeypot field - bots fill this, humans don't see it */}
    <div style={{ position: 'absolute', left: '-5000px' }} aria-hidden="true">
      <label htmlFor="website">Website</label>
      <input
        type="text"
        id="website"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
      {/* Intro */}
      <div className="text-[#A98786] text-base leading-relaxed">
        <p className="mb-2 font-serif text-lg">Session enquiry</p>
      </div>

      {/* Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#595643] mb-2">
            First name <span className="text-gray-400">(required)</span>
          </label>
          <Input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#595643] mb-2">
            Last name <span className="text-gray-400">(required)</span>
          </label>
          <Input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-[#595643] mb-2">
          Email <span className="text-gray-400">(required)</span>
        </label>
        <Input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      {/* Session Type */}
      <div>
        <label className="block text-sm font-medium text-[#595643] mb-2">
          Session type
        </label>
        <select
          name="sessionType"
          value={formData.sessionType}
          onChange={handleChange}
          required
          className="w-full bg-white border border-gray-300 p-3 rounded"
        >
          <option value="" disabled>
            Select session type
          </option>
          {sessionTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Timezone */}
      <div>
        <label className="block text-sm font-medium text-[#595643] mb-2">
          Your time zone <span className="text-gray-400">(required)</span>
        </label>
        <select
          value={timezone}
          onChange={(e) => setTimezone(e.target.value)}
          required
          className="w-full bg-white border border-gray-300 p-3 rounded"
        >
          <option value="" disabled>
            Select time zone
          </option>
          {timezones.map((tz) => (
            <option key={tz} value={tz}>
              {tz}
            </option>
          ))}
        </select>

        {timezone === "Other (please specify)" && (
          <Input
            className="mt-3"
            placeholder="Enter your time zone"
            value={otherTimezone}
            onChange={(e) => setOtherTimezone(e.target.value)}
            required
          />
        )}
      </div>

      {/* Availability */}
      <div>
        <label className="block text-sm font-medium text-[#595643] mb-2">
          Availability (optional)
        </label>
        <p className="text-sm text-[#8C8779] mb-4 font-light">
          You can add more than one day or time window if helpful.
        </p>

        <div className="space-y-4">
          {availability.map((slot, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-white p-4 rounded border border-[#A98786]/20"
            >
              <select
                value={slot.day}
                onChange={(e) => updateSlot(index, "day", e.target.value)}
                className="border border-gray-300 p-2 rounded"
              >
                <option value="">Day</option>
                {daysOptions.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>

              <Input
                type="time"
                value={slot.from}
                onChange={(e) => updateSlot(index, "from", e.target.value)}
              />

              <Input
                type="time"
                value={slot.to}
                onChange={(e) => updateSlot(index, "to", e.target.value)}
              />

              <Button
                type="button"
                variant="ghost"
                onClick={() => removeSlot(index)}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>

        <Button
          type="button"
          variant="outline"
          className="mt-4"
          onClick={addSlot}
        >
          + Add another time window
        </Button>
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-[#595643] mb-2">
          Anything you would like me to know (optional)
        </label>
        <Textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
        />
      </div>

      <div className="flex justify-center md:justify-start pt-2">
        <Button
          type="submit"
          className="bg-[#A98786] hover:bg-[#8a716f] text-white px-12 py-3 rounded transition-all duration-300 hover:shadow-lg"
        >
          Send enquiry
        </Button>
      </div>
    </form>
  );
};

export default EnquiryForm;
