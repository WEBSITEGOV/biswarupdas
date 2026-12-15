ROYAL INDIAN WEDDING WEBSITE
=============================

Files
-----
index.html       Main invitation page
style.css        Royal wine, antique-gold and ivory styling
script.js        Opening animation, background music, countdown and demo RSVP
wedding-music.mp3  Add your licensed romantic cinematic instrumental MP3 here

Run locally
-----------
1. Extract this folder.
2. Add an MP3 file named exactly: wedding-music.mp3
3. Open index.html in a modern browser, or run a local server:
   python3 -m http.server 8000
   Then visit http://localhost:8000

IMPORTANT CUSTOMIZATION
-----------------------
- Replace [Bride's Name], [Groom's Name], date, event times, venue and address
  in index.html with the real wedding details.
- Change weddingConfig.date in script.js to the real date/time in ISO format,
  including timezone. Example: 2027-02-15T18:00:00+05:30
- Replace the Google Maps link with a direct map link for the venue.
- Replace the decorative stock photo URLs in style.css with photos you have
  permission to use, if desired.
- The RSVP currently shows a demo confirmation only; it does not store or send
  guest responses. Connect Formspree, a backend, or another RSVP service.
- Browsers block autoplay with sound until a visitor interacts. The invitation
  opens on click and then attempts to start the supplied music.

Music
-----
Use a cinematic instrumental MP3 that you own or are licensed to use. This
project intentionally does not bundle copyrighted commercial music.
