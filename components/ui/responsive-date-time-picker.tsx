"use client";

import { useState, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ResponsiveDateTimePickerProps {
  id?: string;
  label?: string;
  value?: string; // ISO string: YYYY-MM-DDTHH:mm or YYYY-MM-DDTHH:mm:ss
  onChange?: (value: string) => void;
  error?: string;
  required?: boolean;
  className?: string;
  placeholder?: string;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const DAYS_OF_WEEK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const QUICK_TIMES = [
  "06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"
];

export function ResponsiveDateTimePicker({
  id,
  label,
  value,
  onChange,
  error,
  required,
  className,
  placeholder = "Select date & time...",
}: ResponsiveDateTimePickerProps) {
  const [open, setOpen] = useState(false);

  // Parse initial or current value
  const parseDate = (val?: string) => {
    if (!val) return new Date();
    const d = new Date(val);
    return isNaN(d.getTime()) ? new Date() : d;
  };

  const parsedDate = parseDate(value);

  // Modal internal editing state
  const [viewYear, setViewYear] = useState<number>(parsedDate.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(parsedDate.getMonth());
  const [selectedDay, setSelectedDay] = useState<number>(parsedDate.getDate());
  const [selectedHour, setSelectedHour] = useState<number>(parsedDate.getHours());
  const [selectedMinute, setSelectedMinute] = useState<number>(parsedDate.getMinutes());

  const handleOpen = () => {
    const current = value ? new Date(value) : new Date();
    if (!isNaN(current.getTime())) {
      setViewYear(current.getFullYear());
      setViewMonth(current.getMonth());
      setSelectedDay(current.getDate());
      setSelectedHour(current.getHours());
      setSelectedMinute(current.getMinutes());
    }
    setOpen(true);
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((prev) => prev - 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((prev) => prev + 1);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  // Quick preset shortcuts
  const applyPreset = (daysFromNow: number) => {
    const d = new Date();
    d.setDate(d.getDate() + daysFromNow);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
    setSelectedDay(d.getDate());
  };

  // Calendar matrix calculation
  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
    const lastDayOfMonth = new Date(viewYear, viewMonth + 1, 0);
    const numDays = lastDayOfMonth.getDate();

    // In JS, getDay(): 0=Sun, 1=Mon, ..., 6=Sat
    // Convert to Monday-first (0=Mon, ..., 6=Sun)
    let startDayOfWeek = firstDayOfMonth.getDay() - 1;
    if (startDayOfWeek === -1) startDayOfWeek = 6;

    const days: (number | null)[] = [];
    for (let i = 0; i < startDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= numDays; i++) {
      days.push(i);
    }
    return days;
  }, [viewYear, viewMonth]);

  const handleConfirm = () => {
    const pad = (n: number) => n.toString().padStart(2, "0");
    const formatted = `${viewYear}-${pad(viewMonth + 1)}-${pad(selectedDay)}T${pad(selectedHour)}:${pad(selectedMinute)}:00`;
    onChange?.(formatted);
    setOpen(false);
  };

  // Display text in input box
  const formatDisplayValue = (val?: string) => {
    if (!val) return null;
    try {
      const d = new Date(val);
      if (isNaN(d.getTime())) {
        return { dateStr: val, timeStr: "" };
      }
      const dateStr = d.toLocaleDateString("de-DE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
      const timeStr = d.toLocaleTimeString("de-DE", {
        hour: "2-digit",
        minute: "2-digit",
      });
      return { dateStr, timeStr };
    } catch {
      return null;
    }
  };

  const formattedDisplay = formatDisplayValue(value);

  const today = new Date();
  const isTodayMonth = today.getFullYear() === viewYear && today.getMonth() === viewMonth;

  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <label htmlFor={id} className="text-xs font-semibold text-slate-700 block">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      {/* Trigger Button that opens responsive calendar */}
      <button
        id={id}
        type="button"
        onClick={handleOpen}
        className={cn(
          "w-full flex items-center justify-between rounded-lg border px-3 py-2 text-xs sm:text-sm transition-all bg-white cursor-pointer h-10 shadow-2xs text-left",
          error
            ? "border-destructive ring-1 ring-destructive/30"
            : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/80 focus:border-[#2b79ff] focus:ring-2 focus:ring-[#2b79ff]/20"
        )}
      >
        {formattedDisplay ? (
          <div className="flex items-center gap-2 font-mono text-slate-900 truncate">
            <span className="flex items-center gap-1.5 font-semibold text-slate-900">
              <CalendarIcon className="h-3.5 w-3.5 text-[#2b79ff] shrink-0" />
              {formattedDisplay.dateStr}
            </span>
            <span className="text-slate-300">·</span>
            <span className="flex items-center gap-1.5 font-bold text-slate-800">
              <Clock className="h-3.5 w-3.5 text-slate-500 shrink-0" />
              {formattedDisplay.timeStr}
            </span>
          </div>
        ) : (
          <span className="text-slate-400 flex items-center gap-2">
            <CalendarIcon className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            {placeholder}
          </span>
        )}

        <CalendarIcon className="h-4 w-4 text-slate-400 shrink-0 ml-2" />
      </button>

      {error && <p className="text-xs text-destructive mt-1">{error}</p>}

      {/* Responsive Modal Calendar Picker */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[calc(100vw-2rem)] max-w-sm sm:max-w-md p-4 sm:p-5 bg-white border-slate-200 shadow-2xl rounded-2xl">
          <DialogHeader className="pb-2 border-b border-slate-100">
            <DialogTitle className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
              <CalendarIcon className="h-4 w-4 text-[#2b79ff]" />
              Select Date & Operational Time
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 pt-1">
            {/* Quick Presets */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 shrink-0 mr-1">
                Quick:
              </span>
              <button
                type="button"
                onClick={() => applyPreset(0)}
                className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => applyPreset(1)}
                className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Tomorrow
              </button>
              <button
                type="button"
                onClick={() => applyPreset(2)}
                className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                +2 Days
              </button>
            </div>

            {/* Calendar Month & Navigation */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-2.5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm font-bold text-slate-900">
                  {MONTHS[viewMonth]} {viewYear}
                </span>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-slate-600 hover:bg-slate-200"
                    onClick={handlePrevMonth}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-slate-600 hover:bg-slate-200"
                    onClick={handleNextMonth}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Day of week headers */}
              <div className="grid grid-cols-7 gap-1 text-center mb-1">
                {DAYS_OF_WEEK.map((d) => (
                  <span key={d} className="text-[10px] font-bold text-slate-400 py-0.5">
                    {d}
                  </span>
                ))}
              </div>

              {/* Calendar Days Matrix */}
              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, idx) => {
                  if (day === null) {
                    return <div key={`empty-${idx}`} className="h-8 w-8" />;
                  }

                  const isSelected = day === selectedDay;
                  const isToday = isTodayMonth && day === today.getDate();

                  return (
                    <button
                      key={`day-${day}`}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      className={cn(
                        "h-8 w-full rounded-lg text-xs font-semibold transition-all flex items-center justify-center cursor-pointer",
                        isSelected
                          ? "bg-[#2b79ff] text-white shadow-sm font-bold scale-105"
                          : isToday
                          ? "border border-[#2b79ff] text-[#2b79ff] bg-blue-50/50 hover:bg-blue-100"
                          : "text-slate-700 hover:bg-slate-200/80"
                      )}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Selection */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#2b79ff]" />
                  Operational Time (HH:MM)
                </span>
                <div className="flex items-center gap-1 font-mono font-bold text-sm bg-white px-2 py-0.5 rounded border border-slate-200 text-[#2b79ff]">
                  {selectedHour.toString().padStart(2, "0")}:{selectedMinute.toString().padStart(2, "0")}
                </div>
              </div>

              {/* Quick Time Pills */}
              <div className="flex flex-wrap gap-1">
                {QUICK_TIMES.map((timeStr) => {
                  const [h, m] = timeStr.split(":").map(Number);
                  const isTimeSelected = selectedHour === h && selectedMinute === m;
                  return (
                    <button
                      key={timeStr}
                      type="button"
                      onClick={() => {
                        setSelectedHour(h);
                        setSelectedMinute(m);
                      }}
                      className={cn(
                        "rounded px-2 py-0.5 text-[11px] font-mono font-medium transition-all cursor-pointer",
                        isTimeSelected
                          ? "bg-[#0f172a] text-white font-bold"
                          : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                      )}
                    >
                      {timeStr}
                    </button>
                  );
                })}
              </div>

              {/* Hour & Minute Selectors */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200/60">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                    Hour (00-23)
                  </label>
                  <select
                    value={selectedHour}
                    onChange={(e) => setSelectedHour(Number(e.target.value))}
                    className="w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-mono font-bold text-slate-800"
                  >
                    {Array.from({ length: 24 }, (_, i) => (
                      <option key={i} value={i}>
                        {i.toString().padStart(2, "0")}:00
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                    Minute (00-59)
                  </label>
                  <select
                    value={selectedMinute}
                    onChange={(e) => setSelectedMinute(Number(e.target.value))}
                    className="w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-mono font-bold text-slate-800"
                  >
                    {[0, 5, 10, 15, 20, 25, 30, 35, 40, 41, 45, 50, 55].map((m) => (
                      <option key={m} value={m}>
                        :{m.toString().padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0 pt-2 border-t border-slate-100">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
              className="w-full sm:w-auto text-xs border-slate-300"
            >
              Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleConfirm}
              className="w-full sm:w-auto bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold text-xs"
            >
              <Check className="h-3.5 w-3.5 mr-1" />
              Apply Date & Time
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
