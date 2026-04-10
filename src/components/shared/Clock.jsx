import useClock from "../../hooks/useClock";

export const WinClock = () => {
  const { timeStr, dateShort } = useClock();
  return (
    <div className="text-right leading-tight">
      <div className="text-xs" style={{ color: "rgba(255,255,255,0.85)" }}>
        {timeStr}
      </div>
      <div className="text-xs" style={{ color: "rgba(255,255,255,0.6)", fontSize: 10 }}>
        {dateShort}
      </div>
    </div>
  );
};

export const MacClock = () => {
  const { timeStr, dateShort } = useClock();
  return (
    <span className="text-xs" style={{ color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>
      {dateShort} &nbsp; {timeStr}
    </span>
  );
};