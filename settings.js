/* SETTINGS for the new screens, new.html and mini.html. index.html and mainFile.html do not use this file. */
window.SGS_SETTINGS = {
  /* The class report. Keep updating attendance_data.json exactly as before */
  dataUrl: "attendance_data.json",
  refreshMinutes: 5,         /* how often to look for a new report. The clock and countdowns do not wait for this */

  /* "MDY" for 12/31/2026, "DMY" for 31/12/2026. 2026-12-31 always works */
  dateOrder: "MDY",
  utcOffset: 3,              /* Riyadh time, even if the screen's own clock zone is wrong */

  /* Which venue a screen starts on. "" shows all. Per screen: mini.html?venue=Ramp Area&room=2 */
  venue: "",
  room: "",

  /* Tidy names: "as written in the data": "as shown on screen" */
  venueNames: { "HQ-Training Acadmey": "HQ Training Academy" },

  /* Photo names spelled differently in instructors.js: "as written there": "the real file name" */
  photoNames: {
    "Musthafa.jpg": "Musthafa.jpeg",
    "Tariq M.Alotaibi.jpeg": "Tariq M. Alotaibi.jpeg",
    "Abduallah.jpeg": "Abdullah.jpeg",
    "Abduallah Alshabaan.jpeg": "Abdullah Alshabaan.jpeg"
  },

  touch: true,               /* false hides "Touch to find your class" on screens without touch */
  idleSeconds: 60,           /* back to the welcome scene after this long without a touch */
  miniSeconds: 10,           /* how long a mini screen shows each class */
  motion: true,              /* false if an older screen feels slow */
  zoom: 1,                   /* 1.1 makes everything 10% larger */
  fullEmployeeIds: false,    /* false shows only the last four digits */
  partnerLine: "GDSC × SGS Partnership",
  partnerImage: "Google Developer Student Clubs and SGS Partnership (1).png"
};
