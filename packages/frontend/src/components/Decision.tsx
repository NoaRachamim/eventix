import React, { useState } from "react";

type Person = {
  name: string;
  status: "confirmed" | "tentative" | "undecided" | "not-here";
  starred?: boolean;
};

type Location = {
  id: string;
  name: string;
  count: number;
  priorityPeople: Person[];
  others: Person[];
};

type Props = {
  shabbatName: string;
  locations: Location[];
};

export default function Decision({ shabbatName, locations }: Props) {
  return (
    <div
      style={{
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        padding: 20,
        background: "#f8f9fa",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <div style={{ color: "#666", fontSize: 14, marginBottom: 8 }}>
          Shabbat Parshat {shabbatName}
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 600, color: "#333" }}>
          Where to be this Shabbat?
        </h1>
      </div>

      {locations.map((location) => (
        <div
          key={location.id}
          style={{
            background: "white",
            borderRadius: 12,
            padding: 20,
            marginBottom: 16,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
              borderBottom: "1px solid #eee",
              paddingBottom: 12,
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 600, color: "#333" }}>
              {location.name}
            </div>
            <div style={{ fontSize: 14, color: "#666" }}>
              {location.count} people planning to be here
            </div>
          </div>

          <PeopleSection title="⭐ Priority People" people={location.priorityPeople} />
          <PeopleSection title="Other Friends" people={location.others} />

          {/* כפתורי החלטה */}
          <div
            style={{
              marginTop: 16,
              paddingTop: 16,
              borderTop: "1px solid #eee",
              display: "flex",
              gap: 12,
            }}
          >
            <HoverButton
              text={`Confirm: We'll be at ${location.name}`}
              borderColor="#007bff"
              hoverBg="#007bff"
              hoverText="white"
              defaultText="#007bff"
            />
            <HoverButton
              text={`Tentative: Maybe ${location.name}`}
              borderColor="#ffc107"
              hoverBg="#ffc107"
              hoverText="black"
              defaultText="#ffc107"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function PeopleSection({ title, people }: { title: string; people: Person[] }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div
        style={{
          fontSize: 12,
          fontWeight: 600,
          textTransform: "uppercase",
          marginBottom: 8,
          color: "#888",
        }}
      >
        {title}
      </div>
      {people.map((person, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            padding: "6px 12px",
            margin: "4px 8px 4px 0",
            borderRadius: 20,
            fontSize: 14,
            fontWeight: person.starred ? 600 : 500,
            background: getBackgroundColor(person),
            color: getColor(person),
            border: getBorder(person),
          }}
        >
          {person.name}
        </span>
      ))}
    </div>
  );
}

// כפתור עם אפקט ריחוף (hover)
function HoverButton({
  text,
  borderColor,
  hoverBg,
  hoverText,
  defaultText,
}: {
  text: string;
  borderColor: string;
  hoverBg: string;
  hoverText: string;
  defaultText: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: 1,
        padding: 12,
        border: `2px solid ${borderColor}`,
        background: hovered ? hoverBg : "white",
        color: hovered ? hoverText : defaultText,
        borderRadius: 8,
        fontWeight: 600,
        cursor: "pointer",
        textAlign: "center",
        transition: "all 0.2s ease",
      }}
    >
      {text}
    </button>
  );
}

// פונקציות עיצוב לבועות האנשים
function getBackgroundColor(person: Person): string {
  if (person.starred) {
    switch (person.status) {
      case "confirmed":
        return "#d4edda";
      case "tentative":
        return "#ffeaa7";
      case "undecided":
        return "#e9ecef";
      case "not-here":
        return "#f5c6cb";
    }
  } else {
    switch (person.status) {
      case "confirmed":
        return "#e8f5e8";
      case "tentative":
        return "#fff3cd";
      case "undecided":
        return "#f8f9fa";
      case "not-here":
        return "#f8d7da";
    }
  }
  return "transparent";
}

function getColor(person: Person): string {
  if (person.starred) {
    switch (person.status) {
      case "confirmed":
        return "#155724";
      case "tentative":
        return "#856404";
      case "undecided":
        return "#495057";
      case "not-here":
        return "#721c24";
    }
  } else {
    switch (person.status) {
      case "confirmed":
        return "#2d5f2d";
      case "tentative":
        return "#856404";
      case "undecided":
        return "#6c757d";
      case "not-here":
        return "#721c24";
    }
  }
  return "#000";
}

function getBorder(person: Person): string {
  if (person.starred) {
    switch (person.status) {
      case "confirmed":
        return "2px solid #c3e6c3";
      case "tentative":
        return "2px solid #fdd835";
      case "undecided":
        return "2px solid #ced4da";
      case "not-here":
        return "2px solid #f1b0b7";
    }
  } else {
    switch (person.status) {
      case "confirmed":
        return "1px solid #c3e6c3";
      case "tentative":
        return "1px solid #ffeaa7";
      case "undecided":
        return "1px solid #dee2e6";
      case "not-here":
        return "1px solid #f5c6cb";
    }
  }
  return "none";
}
