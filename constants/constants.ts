// availability object schema
export const defaultAvailability = {
  monday: { isAvailable: false, startTime: "09:00", endTime: "17:00" },
  tuesday: { isAvailable: false, startTime: "09:00", endTime: "17:00" },
  wednesday: { isAvailable: false, startTime: "09:00", endTime: "17:00" },
  thursday: { isAvailable: false, startTime: "09:00", endTime: "17:00" },
  friday: { isAvailable: false, startTime: "09:00", endTime: "17:00" },
  saturday: { isAvailable: false, startTime: "09:00", endTime: "17:00" },
  sunday: { isAvailable: false, startTime: "09:00", endTime: "17:00" },
  timeGap: 0,
};

export const DAYS_OF_WEEK_IN_ORDER = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const

// TODO: add i18n in a future update
export const locales = [
  { label: "English", value: "en" },
  { label: "中文", value: "zh" },
  { label: "Tiếng Việt", value: "vi" },
] as const

// constant strings
export const dateFormat = "yyyy-MM-dd" as const
export const tzString = "America/Toronto" as const
export const domain = "localhost:3000" as const
export const emailAddress = "kandaconsults@gmail.com" as const